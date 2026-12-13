(()=>{var H1=Object.defineProperty;var G1=(i,t)=>{for(var e in t)H1(i,e,{get:t[e],enumerable:!0})};var tp=0,su=1,ep=2;var xa=1,vc=2,oo=3,zs=0,gn=1,An=2,gr=0,Hs=1,ti=2,ru=3,ou=4,_c=5;var xr=100,np=101,ip=102,sp=103,rp=104,bc=200,op=201,Mc=202,ap=203,au=204,lu=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Ol=0,Bl=1,zl=2,$r=3,Hl=4,Gl=5,Vl=6,Wl=7,ya=0,xp=1,yp=2,qi=0,cu=1,hu=2,uu=3,va=4,fu=5,du=6,pu=7,X0="attached",vp="detached",mu=300,yr=301,vr=302,Sc=303,wc=304,Ls=1e3,In=1001,Xl=1002,wn=1003,_p=1004;var _a=1005;var Tn=1006,Tc=1007;var Mi=1008;var hn=1009,gu=1010,xu=1011,ao=1012,Ec=1013,Ui=1014,hi=1015,Si=1016,Ac=1017,Rc=1018,_r=1020,yu=35902,vu=35899,_u=1021,bu=1022,ei=1023,ls=1026,ps=1027,Cc=1028,Pc=1029,Gs=1030,Ic=1031;var Lc=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,Dc=35840,Nc=35841,kc=35842,Fc=35843,Uc=36196,Oc=37492,Bc=37496,zc=37488,Hc=37489,Ta=37490,Gc=37491,Vc=37808,Wc=37809,Xc=37810,qc=37811,$c=37812,Yc=37813,Zc=37814,Kc=37815,Jc=37816,jc=37817,Qc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,Ea=36285,lh=36286;var Vo=2300,ql=2301,Fl=2302,q0=2303,$0=2400,Y0=2401,Z0=2402;var bp=3200;var Aa=0,Mp=1,ui="",nn="srgb",Wo="srgb-linear",Xo="linear",Oe="srgb";var Ul=7680;var Sp=519,wp=512,Tp=513,Ep=514,Mu=515,Ap=516,Rp=517,Su=518,wu=519,Cp=35044;var Tu="300 es",vi=2e3,Yr=2001;function V1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function W1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=qo("canvas");return i.style.display="block",i}var md={},Zr=null;function Eu(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function Ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ip(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=Ip(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oo(...i){let t=i.join(" ");t in md||(md[t]=!0,Jt(...i))}function Lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dp={[Ol]:Ol,[zl]:Vl,[Hl]:Hl,[$r]:Gl,[Bl]:Bl,[Vl]:zl,[Wl]:Wl,[Gl]:$r},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=1234567,Bo=Math.PI/180,Kr=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function X1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function q1(i,t,e){return i!==t?(e-i)/(t-i):0}function zo(i,t,e){return(1-e)*i+e*t}function $1(i,t,e,n){return zo(i,t,1-Math.exp(-e*n))}function Y1(i,t=1){return t-Math.abs(Au(i,t*2)-t)}function Z1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function K1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function J1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function j1(i,t){return i+Math.random()*(t-i)}function Q1(i){return i*(.5-Math.random())}function tx(i){i!==void 0&&(gd=i);let t=gd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ex(i){return i*Bo}function nx(i){return i*Kr}function ix(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kp(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ch={DEG2RAD:Bo,RAD2DEG:Kr,generateUUID:Vs,clamp:ye,euclideanModulo:Au,mapLinear:X1,inverseLerp:q1,lerp:zo,damp:$1,pingpong:Y1,smoothstep:Z1,smootherstep:K1,randInt:J1,randFloat:j1,randFloatSpread:Q1,seededRandom:tx,degToRad:ex,radToDeg:nx,isPowerOfTwo:ix,ceilPowerOfTwo:sx,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:rx,normalize:kp,denormalize:Np},ku=class ku{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ku.prototype.isVector2=!0;var mt=ku,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _0.copy(this).projectOnVector(t),this.sub(_0)}reflect(t){return this.sub(_0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;var L=Fu,_0=new L,xd=new Ln,Uu=class Uu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],S=s[2],M=s[5],b=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*y+l*M,r[6]=o*m+a*v+l*b,r[1]=c*x+h*_+d*S,r[4]=c*g+h*y+d*M,r[7]=c*m+h*v+d*b,r[2]=u*x+f*_+p*S,r[5]=u*g+f*y+p*M,r[8]=u*m+f*v+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(b0.makeScale(t,e)),this}rotate(t){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(b0.makeRotation(-t)),this}translate(t,e){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(b0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var ae=Uu,b0=new ae,yd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ox(){let i={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wo]:{primaries:t,whitePoint:n,transfer:Xo,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var we=ox();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,$l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=qo("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ax=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(M0(s[o].image)):r.push(M0(s[o]))}else r=M0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function M0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var lx=0,S0=new L,Kn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Tn,o=Mi,a=ei,l=hn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Vs(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(S0).x}get height(){return this.source.getSize(S0).y}get depth(){return this.source.getSize(S0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=mu;Kn.DEFAULT_ANISOTROPY=1;var Ou=class Ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,S=(m+1)/2,M=(h+u)/4,b=(d+x)/4,w=(p+g)/4;return y>v&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=b/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;var Ne=Ou,Yl=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$o=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yc=class yc{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,hx)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Es.crossVectors(n,ri),Es.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Es.crossVectors(n,ri)),Es.normalize(),hl.crossVectors(ri,Es),s[0]=Es.x,s[4]=hl.x,s[8]=ri.x,s[1]=Es.y,s[5]=hl.y,s[9]=ri.y,s[2]=Es.z,s[6]=hl.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],S=n[15],M=s[0],b=s[4],w=s[8],R=s[12],A=s[1],N=s[5],F=s[9],O=s[13],I=s[2],V=s[6],$=s[10],W=s[14],lt=s[3],tt=s[7],ot=s[11],ct=s[15];return r[0]=o*M+a*A+l*I+c*lt,r[4]=o*b+a*N+l*V+c*tt,r[8]=o*w+a*F+l*$+c*ot,r[12]=o*R+a*O+l*W+c*ct,r[1]=h*M+d*A+u*I+f*lt,r[5]=h*b+d*N+u*V+f*tt,r[9]=h*w+d*F+u*$+f*ot,r[13]=h*R+d*O+u*W+f*ct,r[2]=p*M+x*A+g*I+m*lt,r[6]=p*b+x*N+g*V+m*tt,r[10]=p*w+x*F+g*$+m*ot,r[14]=p*R+x*O+g*W+m*ct,r[3]=_*M+y*A+v*I+S*lt,r[7]=_*b+y*N+v*V+S*tt,r[11]=_*w+y*F+v*$+S*ot,r[15]=_*R+y*O+v*W+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*f-c*u,y=a*f-c*d,v=a*u-l*d,S=o*f-c*h,M=o*u-l*h,b=o*d-a*h;return e*(x*_-g*y+m*v)-n*(p*_-g*S+m*M)+s*(p*y-x*S+m*b)-r*(p*v-x*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*a-n*o,y=e*l-s*o,v=e*c-r*o,S=n*l-s*a,M=n*c-r*a,b=s*c-r*l,w=h*x-d*p,R=h*g-u*p,A=h*m-f*p,N=d*g-u*x,F=d*m-f*x,O=u*m-f*g,I=_*O-y*F+v*N+S*A-M*R+b*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(a*O-l*F+c*N)*V,t[1]=(s*F-n*O-r*N)*V,t[2]=(x*b-g*M+m*S)*V,t[3]=(u*M-d*b-f*S)*V,t[4]=(l*A-o*O-c*R)*V,t[5]=(e*O-s*A+r*R)*V,t[6]=(g*v-p*b-m*y)*V,t[7]=(h*b-u*v+f*y)*V,t[8]=(o*F-a*A+c*w)*V,t[9]=(n*A-e*F-r*w)*V,t[10]=(p*M-x*v+m*_)*V,t[11]=(d*v-h*M-f*_)*V,t[12]=(a*R-o*N-l*w)*V,t[13]=(e*N-n*R+s*w)*V,t[14]=(x*y-p*S-g*_)*V,t[15]=(h*S-d*y+u*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,_=l*c,y=l*h,v=l*d,S=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*S,s[1]=(f+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(u+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+y)*b,s[9]=(g-_)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,h=1/a,d=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===vi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yc.prototype.isMatrix4=!0;var ee=yc,Dr=new L,Ii=new ee,cx=new L(0,0,0),hx=new L(1,1,1),Es=new L,hl=new L,ri=new L,_d=new ee,bd=new Ln,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ux=0,Md=new L,Nr=new Ln,ns=new ee,ul=new L,Po=new L,fx=new L,dx=new Ln,Sd=new L(1,0,0),wd=new L(0,1,0),Td=new L(0,0,1),Ed={type:"added"},px={type:"removed"},kr={type:"childadded",child:null},w0={type:"childremoved",child:null},Ue=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new On,n=new Ln,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ae}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ul.copy(t):ul.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Po,ul,this.up):ns.lookAt(ul,Po,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ns),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),kr.child=t,this.dispatchEvent(kr),kr.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),w0.child=t,this.dispatchEvent(w0),w0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new L(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},fl={h:0,s:0,l:0};function T0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Au(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=T0(o,r,t+1/3),this.g=T0(o,r,t),this.b=T0(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return we.workingToColorSpace(Un.copy(this),t),Math.round(ye(Un.r*255,0,255))*65536+Math.round(ye(Un.g*255,0,255))*256+Math.round(ye(Un.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=nn){we.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(fl);let n=zo(As.h,fl.h,e),s=zo(As.s,fl.s,e),r=zo(As.l,fl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Gt;Gt.NAMES=Fp;var Zo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_i=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new L,is=new L,E0=new L,ss=new L,Fr=new L,Ur=new L,Ad=new L,A0=new L,R0=new L,C0=new L,P0=new Ne,I0=new Ne,L0=new Ne,Is=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),is.subVectors(n,e),E0.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(is),l=Li.dot(E0),c=is.dot(is),h=is.dot(E0),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return P0.setScalar(0),I0.setScalar(0),L0.setScalar(0),P0.fromBufferAttribute(t,e),I0.fromBufferAttribute(t,n),L0.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(P0,r.x),o.addScaledVector(I0,r.y),o.addScaledVector(L0,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),is.subVectors(t,e),Li.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Li.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Ur.subVectors(r,n),A0.subVectors(t,n);let l=Fr.dot(A0),c=Ur.dot(A0);if(l<=0&&c<=0)return e.copy(n);R0.subVectors(t,s);let h=Fr.dot(R0),d=Ur.dot(R0);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Fr,o);C0.subVectors(t,r);let f=Fr.dot(C0),p=Ur.dot(C0);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ur,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Ad.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Ad,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Fr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),pl.subVectors(this.max,Io),Or.subVectors(t.a,Io),Br.subVectors(t.b,Io),zr.subVectors(t.c,Io),Rs.subVectors(Br,Or),Cs.subVectors(zr,Br),ir.subVectors(Or,zr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-ir.z,ir.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,ir.z,0,-ir.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-ir.y,ir.x,0];return!D0(e,Or,Br,zr,pl)||(e=[1,0,0,0,1,0,0,0,1],!D0(e,Or,Br,zr,pl))?!1:(ml.crossVectors(Rs,Cs),e=[ml.x,ml.y,ml.z],D0(e,Or,Br,zr,pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new L,new L,new L,new L,new L,new L,new L,new L],Di=new L,dl=new Bn,Or=new L,Br=new L,zr=new L,Rs=new L,Cs=new L,ir=new L,Io=new L,pl=new L,ml=new L,sr=new L;function D0(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new L,gl=new mt,gx=0,Ce=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cp,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gl.fromBufferAttribute(this,e),gl.applyMatrix3(t),this.setXY(e,gl.x,gl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}};var Ko=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},xx=new Bn,Lo=new L,N0=new L,Ni=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(N0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(N0)),this.expandByPoint(Lo.copy(t.center).sub(N0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yx=0,yi=new ee,k0=new Ue,Hr=new L,oi=new Bn,Do=new Bn,Sn=new L,$e=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V1(t)?Jo:Ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return k0.lookAt(t),k0.updateMatrix(),this.applyMatrix4(k0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(oi.min,Do.min),oi.expandByPoint(Sn),Sn.addVectors(oi.max,Do.max),oi.expandByPoint(Sn)):(oi.expandByPoint(Do.min),oi.expandByPoint(Do.max))}oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),Sn.add(Hr)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let h=new L,d=new L,u=new L,f=new mt,p=new mt,x=new mt,g=new L,m=new L;function _(R,A,N){c[R]=c[A]=c[N]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),a[R].add(g),a[A].add(g),a[N].add(g),l[R].add(m),l[A].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let N=y[R],F=N.start,O=N.count;for(let I=F,V=F+O;I<V;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new L,S=new L,M=new L,b=new L;function w(R){M.fromBufferAttribute(s,R),b.copy(M);let A=a[R];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),S.crossVectors(b,A);let F=S.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,A=n.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ce(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var F0=new L,vx=new L,_x=new ae,ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=F0.subVectors(n,e).cross(vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(F0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_x.getNormalMatrix(t),s=this.coplanarPoint(F0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bx=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Hs,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new L,U0=new L,xl=new L,yl=new L,to=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){U0.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),yl.copy(this.origin).sub(U0);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xl),a=yl.dot(this.direction),l=-yl.dot(xl),c=yl.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(U0).addScaledVector(xl,u),f}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,v=Math.abs(l),S=Math.abs(c),M=Math.abs(h),b,w,R,A,N,F,O,I,V,$,W,lt;if(v>=S&&v>=M?(R=l,F=d,V=p,lt=m,l>=0?(b=c,w=h,A=u,N=f,O=x,I=g,$=_,W=y):(b=h,w=c,A=f,N=u,O=g,I=x,$=y,W=_)):S>=M?(R=c,F=u,V=x,lt=_,c>=0?(b=h,w=l,A=f,N=d,O=g,I=p,$=y,W=m):(b=l,w=h,A=d,N=f,O=p,I=g,$=m,W=y)):(R=h,F=f,V=g,lt=y,h>=0?(b=l,w=c,A=d,N=u,O=p,I=x,$=m,W=_):(b=c,w=l,A=u,N=d,O=x,I=p,$=_,W=m)),R===0)return null;let tt=b/R,ot=w/R,ct=1/R,P=A-tt*F,Z=N-ot*F,U=O-tt*V,nt=I-ot*V,pt=$-tt*lt,dt=W-ot*lt,D=pt*nt-dt*U,X=P*dt-Z*pt,it=U*Z-nt*P;if(s){if(D<0||X<0||it<0)return null}else if((D<0||X<0||it<0)&&(D>0||X>0||it>0))return null;let st=D+X+it;if(st===0)return null;let yt=ct*(D*F+X*V+it*lt);return(st>0?yt<0:yt>0)?null:this.at(yt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rd=new ee,rr=new to,vl=new Ni,Cd=new L,_l=new L,bl=new L,Ml=new L,O0=new L,Sl=new L,Pd=new L,wl=new L,$t=class extends Ue{constructor(t=new $e,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(O0.fromBufferAttribute(d,t),o?Sl.addScaledVector(O0,h):Sl.addScaledVector(O0.sub(e),h))}e.add(Sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(vl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(vl,Cd)===null||rr.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let M=a.getX(v),b=a.getX(v+1),w=a.getX(v+2);s=Tl(this,m,t,n,c,h,d,M,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Tl(this,o,t,n,c,h,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let M=v,b=v+1,w=v+2;s=Tl(this,m,t,n,c,h,d,M,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=Tl(this,o,t,n,c,h,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mx(i,t,e,n,s,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zs,a),l===null)return null;wl.copy(a),wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wl);return c<e.near||c>e.far?null:{distance:c,point:wl.clone(),object:i}}function Tl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,_l),i.getVertexPosition(l,bl),i.getVertexPosition(c,Ml);let h=Mx(i,t,e,n,_l,bl,Ml,Pd);if(h){let d=new L;Is.getBarycoord(Pd,_l,bl,Ml,d),s&&(h.uv=Is.getInterpolatedAttribute(s,a,l,c,d,new mt)),r&&(h.uv1=Is.getInterpolatedAttribute(r,a,l,c,d,new mt)),o&&(h.normal=Is.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Is.getNormal(_l,bl,Ml,u.normal),h.face=u,h.barycoord=d}return h}var No=new Ne,Id=new Ne,Ld=new Ne,Sx=new Ne,Dd=new ee,El=new L,B0=new Ni,Nd=new ee,z0=new to,jo=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=X0,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),B0.copy(this.boundingSphere),B0.applyMatrix4(s),t.ray.intersectsSphere(B0)!==!1&&(Nd.copy(s).invert(),z0.copy(t.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&z0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,z0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===X0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Id.fromBufferAttribute(s.attributes.skinIndex,t),Ld.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(No.copy(e),e.set(0,0,0,0)):(No.set(e.x,e.y,e.z,1),e.set(0,0,0)),No.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ld.getComponent(r);if(o!==0){let a=Id.getComponent(r);Dd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Sx.copy(No).applyMatrix4(Dd),o)}}return e.isVector4&&(e.w=No.w),e.applyMatrix4(this.bindMatrixInverse)}},eo=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=wn,h=wn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new ee,wx=new ee,Qo=class i{constructor(t=[],e=[]){this.uuid=Vs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:wx;kd.multiplyMatrices(a,e[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ds(e,t,t,ei,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Jt("Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},no=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new ee,Fd=new ee,Al=[],Ud=new Bn,Tx=new ee,ko=new $t,Fo=new Ni,En=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ud.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Fo.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Fd.multiplyMatrices(n,Gr),ko.matrixWorld=Fd,ko.raycast(t,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Cc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new Ni,Ex=new mt(.5,.5),Rl=new L,Ns=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,m-p,S-_).normalize(),s[1].setComponents(c+o,f+h,m+p,S+_).normalize(),s[2].setComponents(c+a,f+d,m+x,S+y).normalize(),s[3].setComponents(c-a,f-d,m-x,S-y).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,S-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,S-v).normalize(),e===vi)s[5].setComponents(c+l,f+u,m+g,S+v).normalize();else if(e===Yr)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=Ex.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new ee,Kl=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jl=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new ee,K0=new to,Cl=new Ni,Pl=new L,ta=class extends Ue{constructor(t=new $e,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,t.ray.intersectsSphere(Cl)===!1)return;Bd.copy(s).invert(),K0.copy(t.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);Pl.fromBufferAttribute(d,g),zd(Pl,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)Pl.fromBufferAttribute(d,p),zd(Pl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zd(i,t,e,n,s,r,o){let a=K0.distanceSqToPoint(i);if(a<e){let l=new L;K0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends Kn{constructor(t=[],e=yr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends Kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Kn{constructor(t,e,n=Ui,s,r,o,a=wn,l=wn,c,h=ls,d=1){if(h!==ls&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends ki{constructor(t,e=Ui,n=yr,s,r,o=wn,a=wn,l,c=ls){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(x,g,m,_,y,v,S,M,b,w,R){let A=v/b,N=S/w,F=v/2,O=S/2,I=M/2,V=b+1,$=w+1,W=0,lt=0,tt=new L;for(let ot=0;ot<$;ot++){let ct=ot*N-O;for(let P=0;P<V;P++){let Z=P*A-F;tt[x]=Z*_,tt[g]=ct*y,tt[m]=I,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(P/b),d.push(1-ot/w),W+=1}}for(let ot=0;ot<w;ot++)for(let ct=0;ct<b;ct++){let P=u+ct+V*ot,Z=u+ct+V*(ot+1),U=u+(ct+1)+V*(ot+1),nt=u+(ct+1)+V*ot;l.push(P,Z,nt),l.push(Z,U,nt),lt+=6}a.addGroup(f,lt,R),f+=lt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lr=class i extends $e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,x=s+1,g=new L,m=new L;for(let _=0;_<=p;_++){let y=0,v=0,S=0,M=0;if(_<=n){let R=_/n,A=R*Math.PI/2;v=-h-t*Math.cos(A),S=t*Math.sin(A),M=-t*Math.cos(A),y=R*d}else if(_<=n+r){let R=(_-n)/r;v=-h+R*e,S=t,M=0,y=d+R*u}else{let R=(_-n-r)/n,A=R*Math.PI/2;v=h+t*Math.sin(A),S=t*Math.cos(A),M=t*Math.sin(A),y=d+u+R*d}let b=Math.max(0,Math.min(1,y/f)),w=0;_===0?w=.5/s:_===p&&(w=-.5/s);for(let R=0;R<=s;R++){let A=R/s,N=A*Math.PI*2,F=Math.sin(N),O=Math.cos(N);m.x=-S*O,m.y=v,m.z=S*F,a.push(m.x,m.y,m.z),g.set(-S*O,M,S*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+w,b)}if(_>0){let R=(_-1)*x;for(let A=0;A<s;A++){let N=R+A,F=R+A+1,O=_*x+A,I=_*x+A+1;o.push(N,F,O),o.push(F,I,O)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cr=class i extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function _(){let v=new L,S=new L,M=0,b=(e-t)/n;for(let w=0;w<=r;w++){let R=[],A=w/r,N=A*(e-t)+t;for(let F=0;F<=s;F++){let O=F/s,I=O*l+a,V=Math.sin(I),$=Math.cos(I);S.x=N*V,S.y=-A*n+g,S.z=N*$,d.push(S.x,S.y,S.z),v.set(V,b,$).normalize(),u.push(v.x,v.y,v.z),f.push(O,1-A),R.push(p++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let A=x[R][w],N=x[R+1][w],F=x[R+1][w+1],O=x[R][w+1];(t>0||R!==0)&&(h.push(A,N,O),M+=3),(e>0||R!==r-1)&&(h.push(N,F,O),M+=3)}c.addGroup(m,M,0),m+=M}function y(v){let S=p,M=new mt,b=new L,w=0,R=v===!0?t:e,A=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=s;F++){let I=F/s*l+a,V=Math.cos(I),$=Math.sin(I);b.x=R*$,b.y=g*A,b.z=R*V,d.push(b.x,b.y,b.z),u.push(0,A,0),M.x=V*.5+.5,M.y=$*.5*A+.5,f.push(M.x,M.y),p++}for(let F=0;F<s;F++){let O=S+F,I=N+F;v===!0?h.push(I,I+1,O):h.push(I+1,I,O),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jl=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new L,v=new L,S=new L;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],v),f(e[M+2],S),l(y,v,S,_)}function l(_,y,v,S){let M=S+1,b=[];for(let w=0;w<=M;w++){b[w]=[];let R=_.clone().lerp(v,w/M),A=y.clone().lerp(v,w/M),N=M-w;for(let F=0;F<=N;F++)F===0&&w===M?b[w][F]=R:b[w][F]=R.clone().lerp(A,F/N)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let A=Math.floor(R/2);R%2===0?(u(b[w][A+1]),u(b[w+1][A]),u(b[w][A])):(u(b[w][A+1]),u(b[w+1][A+1]),u(b[w+1][A]))}}function c(_){let y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;o.push(v,1-S)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],S=o[_+4],M=Math.max(y,v,S),b=Math.min(y,v,S);M>.9&&b<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new L,y=new L,v=new L,S=new L,M=new mt,b=new mt,w=new mt;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),M.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),S.copy(_).add(y).add(v).divideScalar(3);let N=g(S);x(M,A+0,_,N),x(b,A+2,y,N),x(w,A+4,v,N)}}function x(_,y,v,S){S<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},io=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hd=new L,Gd=new L,H0=new Pu,G0=new Pu,V0=new Pu,cs=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),H0.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),G0.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),V0.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(H0.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),G0.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),V0.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(H0.calc(l),G0.calc(l),V0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ax(i,t){let e=1-i;return e*e*t}function Rx(i,t){return 2*(1-i)*i*t}function Cx(i,t){return i*i*t}function Ho(i,t,e,n){return Ax(i,t)+Rx(i,e)+Cx(i,n)}function Px(i,t){let e=1-i;return e*e*e*t}function Ix(i,t){let e=1-i;return 3*e*e*i*t}function Lx(i,t){return 3*(1-i)*i*i*t}function Dx(i,t){return i*i*i*t}function Go(i,t,e,n,s){return Px(i,t)+Ix(i,e)+Lx(i,n)+Dx(i,s)}var sa=class extends li{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,s.x,r.x,o.x,a.x),Go(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends li{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,s.x,r.x,o.x,a.x),Go(t,s.y,r.y,o.y,a.y),Go(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends li{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends li{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends li{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends li{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y),Ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Vd(a,l.x,c.x,h.x,d.x),Vd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:cs,CubicBezierCurve:sa,CubicBezierCurve3:tc,EllipseCurve:io,LineCurve:ra,LineCurve3:ec,QuadraticBezierCurve:oa,QuadraticBezierCurve3:hr,SplineCurve:aa}),ic=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ur=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oa(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new sa(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new io(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hs=class extends ur{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ur().fromJSON(s))}return this}};function Nx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function Up(i,t,e,n,s){let r;if(s===Kx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wd(o/n|0,i[o],i[o+1],r);return r&&so(r,r.next)&&(ha(r),r=r.next),r}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||rn(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fx(i,n,s,r):kx(i)){t.push(l.i,i.i,c.i),ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ux(fr(i),t),la(i,t,e,n,s,r,2)):o===2&&Ox(i,t,e,n,s,r):la(fr(i),t,e,n,s,r,1);break}}}function kx(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Uo(s,a,r,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),g=Math.max(h,d,u),m=J0(f,p,t,e,n),_=J0(x,g,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Uo(a,h,l,d,c,u,y.x,y.y)&&rn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Uo(a,h,l,d,c,u,v.x,v.y)&&rn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Uo(a,h,l,d,c,u,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Uo(a,h,l,d,c,u,v.x,v.y)&&rn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ux(i,t){let e=i;do{let n=e.prev,s=e.next.next;!so(n,s)&&Bp(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return fr(e)}function Ox(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$x(o,a)){let l=zp(o,a);o=fr(o,o.next),l=fr(l,l.next),la(o,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Up(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qx(c))}s.sort(zx);for(let r=0;r<s.length;r++)e=Hx(s[r],e);return e}function zx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hx(i,t){let e=Gx(i,t);if(!e)return t;let n=zp(e,i);return fr(n,n.next),fr(e,e.next)}function Gx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(so(i,e))return e;do{if(so(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Op(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Vx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Vx(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function Wx(i,t,e,n){let s=i;do s.z===0&&(s.z=J0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xx(s)}function Xx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function J0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Uo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Op(i,t,e,n,s,r,o,a)}function $x(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yx(i,t)&&(ca(i,t)&&ca(t,i)&&Zx(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||so(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function Bp(i,t,e,n){let s=Ll(rn(i,t,e)),r=Ll(rn(i,t,n)),o=Ll(rn(e,n,i)),a=Ll(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&Il(i,e,t)||r===0&&Il(i,n,t)||o===0&&Il(e,i,n)||a===0&&Il(e,t,n))}function Il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ll(i){return i>0?1:i<0?-1:0}function Yx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function Zx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zp(i,t){let e=j0(i.i,i.x,i.y),n=j0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wd(i,t,e,n){let s=j0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function j0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Q0=class{static triangulate(t,e,n=2){return Nx(t,e,n)}},ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xd(t),qd(n,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qd(n,e[l]);let a=Q0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ks=class i extends $e{constructor(t=new hs([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Jx,y,v=!1,S,M,b,w;if(m){y=m.getSpacedPoints(h),v=!0,u=!1;let J=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,J),M=new L,b=new L,w=new L}u||(g=0,f=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,N=R.holes;if(!ar.isClockWise(A)){A=A.reverse();for(let J=0,vt=N.length;J<vt;J++){let gt=N[J];ar.isClockWise(gt)&&(N[J]=gt.reverse())}}function O(J){let gt=10000000000000001e-36,Dt=J[0];for(let Rt=1;Rt<=J.length;Rt++){let oe=Rt%J.length,Xt=J[oe],fe=Xt.x-Dt.x,me=Xt.y-Dt.y,Le=fe*fe+me*me,G=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Dt.x),Math.abs(Dt.y)),dn=gt*G*G;if(Le<=dn){J.splice(oe,1),Rt--;continue}Dt=Xt}}O(A),N.forEach(O);let I=N.length,V=A;for(let J=0;J<I;J++){let vt=N[J];A=A.concat(vt)}function $(J,vt,gt){return vt||ie("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(vt,gt)}let W=A.length;function lt(J,vt,gt){let Dt,Rt,oe,Xt=J.x-vt.x,fe=J.y-vt.y,me=gt.x-J.x,Le=gt.y-J.y,G=Xt*Xt+fe*fe,dn=Xt*Le-fe*me;if(Math.abs(dn)>Number.EPSILON){let ve=Math.sqrt(G),Ve=Math.sqrt(me*me+Le*Le),Ct=vt.x-fe/ve,ln=vt.y+Xt/ve,jt=gt.x-Le/Ve,re=gt.y+me/Ve,C=((jt-Ct)*Le-(re-ln)*me)/(Xt*Le-fe*me);Dt=Ct+Xt*C-J.x,Rt=ln+fe*C-J.y;let T=Dt*Dt+Rt*Rt;if(T<=2)return new mt(Dt,Rt);oe=Math.sqrt(T/2)}else{let ve=!1;Xt>Number.EPSILON?me>Number.EPSILON&&(ve=!0):Xt<-Number.EPSILON?me<-Number.EPSILON&&(ve=!0):Math.sign(fe)===Math.sign(Le)&&(ve=!0),ve?(Dt=-fe,Rt=Xt,oe=Math.sqrt(G)):(Dt=Xt,Rt=fe,oe=Math.sqrt(G/2))}return new mt(Dt/oe,Rt/oe)}let tt=[];for(let J=0,vt=V.length,gt=vt-1,Dt=J+1;J<vt;J++,gt++,Dt++)gt===vt&&(gt=0),Dt===vt&&(Dt=0),tt[J]=lt(V[J],V[gt],V[Dt]);let ot=[],ct,P=tt.concat();for(let J=0,vt=I;J<vt;J++){let gt=N[J];ct=[];for(let Dt=0,Rt=gt.length,oe=Rt-1,Xt=Dt+1;Dt<Rt;Dt++,oe++,Xt++)oe===Rt&&(oe=0),Xt===Rt&&(Xt=0),ct[Dt]=lt(gt[Dt],gt[oe],gt[Xt]);ot.push(ct),P=P.concat(ct)}let Z;if(g===0)Z=ar.triangulateShape(V,N);else{let J=[],vt=[];for(let gt=0;gt<g;gt++){let Dt=gt/g,Rt=f*Math.cos(Dt*Math.PI/2),oe=p*Math.sin(Dt*Math.PI/2)+x;for(let Xt=0,fe=V.length;Xt<fe;Xt++){let me=$(V[Xt],tt[Xt],oe);X(me.x,me.y,-Rt),Dt===0&&J.push(me)}for(let Xt=0,fe=I;Xt<fe;Xt++){let me=N[Xt];ct=ot[Xt];let Le=[];for(let G=0,dn=me.length;G<dn;G++){let ve=$(me[G],ct[G],oe);X(ve.x,ve.y,-Rt),Dt===0&&Le.push(ve)}Dt===0&&vt.push(Le)}}Z=ar.triangulateShape(J,vt)}let U=Z.length,nt=p+x;for(let J=0;J<W;J++){let vt=u?$(A[J],P[J],nt):A[J];v?(b.copy(S.normals[0]).multiplyScalar(vt.x),M.copy(S.binormals[0]).multiplyScalar(vt.y),w.copy(y[0]).add(b).add(M),X(w.x,w.y,w.z)):X(vt.x,vt.y,0)}for(let J=1;J<=h;J++)for(let vt=0;vt<W;vt++){let gt=u?$(A[vt],P[vt],nt):A[vt];v?(b.copy(S.normals[J]).multiplyScalar(gt.x),M.copy(S.binormals[J]).multiplyScalar(gt.y),w.copy(y[J]).add(b).add(M),X(w.x,w.y,w.z)):X(gt.x,gt.y,d/h*J)}for(let J=g-1;J>=0;J--){let vt=J/g,gt=f*Math.cos(vt*Math.PI/2),Dt=p*Math.sin(vt*Math.PI/2)+x;for(let Rt=0,oe=V.length;Rt<oe;Rt++){let Xt=$(V[Rt],tt[Rt],Dt);X(Xt.x,Xt.y,d+gt)}for(let Rt=0,oe=N.length;Rt<oe;Rt++){let Xt=N[Rt];ct=ot[Rt];for(let fe=0,me=Xt.length;fe<me;fe++){let Le=$(Xt[fe],ct[fe],Dt);v?X(Le.x,Le.y+y[h-1].y,y[h-1].x+gt):X(Le.x,Le.y,d+gt)}}}pt(),dt();function pt(){let J=s.length/3;if(u){let vt=0,gt=W*vt;for(let Dt=0;Dt<U;Dt++){let Rt=Z[Dt];it(Rt[2]+gt,Rt[1]+gt,Rt[0]+gt)}vt=h+g*2,gt=W*vt;for(let Dt=0;Dt<U;Dt++){let Rt=Z[Dt];it(Rt[0]+gt,Rt[1]+gt,Rt[2]+gt)}}else{for(let vt=0;vt<U;vt++){let gt=Z[vt];it(gt[2],gt[1],gt[0])}for(let vt=0;vt<U;vt++){let gt=Z[vt];it(gt[0]+W*h,gt[1]+W*h,gt[2]+W*h)}}n.addGroup(J,s.length/3-J,0)}function dt(){let J=s.length/3,vt=0;D(V,vt),vt+=V.length;for(let gt=0,Dt=N.length;gt<Dt;gt++){let Rt=N[gt];D(Rt,vt),vt+=Rt.length}n.addGroup(J,s.length/3-J,1)}function D(J,vt){let gt=J.length;for(;--gt>=0;){let Dt=gt,Rt=gt-1;Rt<0&&(Rt=J.length-1);for(let oe=0,Xt=h+g*2;oe<Xt;oe++){let fe=W*oe,me=W*(oe+1),Le=vt+Dt+fe,G=vt+Rt+fe,dn=vt+Rt+me,ve=vt+Dt+me;st(Le,G,dn,ve)}}}function X(J,vt,gt){l.push(J),l.push(vt),l.push(gt)}function it(J,vt,gt){yt(J),yt(vt),yt(gt);let Dt=s.length/3,Rt=_.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);xt(Rt[0]),xt(Rt[1]),xt(Rt[2])}function st(J,vt,gt,Dt){yt(J),yt(vt),yt(Dt),yt(vt),yt(gt),yt(Dt);let Rt=s.length/3,oe=_.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);xt(oe[0]),xt(oe[1]),xt(oe[3]),xt(oe[1]),xt(oe[2]),xt(oe[3])}function yt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function xt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nc[s.type]().fromJSON(s)),new i(n,t.options)}},Jx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-d),new mt(u,1-p),new mt(x,1-m)]:[new mt(a,1-l),new mt(h,1-d),new mt(f,1-p),new mt(g,1-m)]}};function jx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class i extends $e{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new L,u=new mt,f=new L,p=new L,x=new L,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*s,v=Math.sin(y),S=Math.cos(y);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*S,o.push(d.x,d.y,d.z),u.x=_/e,u.y=M/(t.length-1),a.push(u.x,u.y);let b=l[3*M+0]*v,w=l[3*M+1],R=l[3*M+0]*S;c.push(b,w,R)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,S=v,M=v+t.length,b=v+t.length+1,w=v+1;r.push(S,M,w),r.push(b,w,M)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Fs=class i extends jl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_e=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let y=0;y<c;y++){let v=y*d-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),M=_+1+c*m;f.push(y,v,M),f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,p=new mt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,v=_+n+1,S=_+n+2,M=_+1;a.push(y,v,M),a.push(v,S,M)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var on=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new L,u=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=o+y*a,S=t*Math.cos(v),M=Math.sqrt(t*t-S*S),b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=s+R*r;d.x=-M*Math.cos(A),d.y=S,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+b,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],S=h[m+1][_],M=h[m+1][_+1];(m!==0||o>0)&&f.push(y,v,M),(m!==n-1||l<Math.PI)&&f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,_,v),l.push(_,y,v)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ro=class i extends $e{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],d=new L,u=new L,f=new L,p=new L,x=new L,g=new L,m=new L;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;_(v,r,o,t,f),_(v+.01,r,o,t,p),g.subVectors(p,f),m.addVectors(p,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let S=0;S<=s;++S){let M=S/s*Math.PI*2,b=-e*Math.cos(M),w=e*Math.sin(M);d.x=f.x+(b*m.x+w*x.x),d.y=f.y+(b*m.y+w*x.y),d.z=f.z+(b*m.z+w*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(S/s)}}for(let y=1;y<=n;y++)for(let v=1;v<=s;v++){let S=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),b=(s+1)*y+v,w=(s+1)*(y-1)+v;a.push(S,M,w),a.push(M,b,w)}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2));function _(y,v,S,M,b){let w=Math.cos(y),R=Math.sin(y),A=S/v*y,N=Math.cos(A);b.x=M*(2+N)*.5*w,b.y=M*(2+N)*R*.5,b.z=M*Math.sin(A)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},fs=class i extends $e{constructor(t=new hr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new mt,h=new L,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){h=t.getPointAt(y/e,h);let v=o.normals[y],S=o.binormals[y];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,w=Math.sin(b),R=-Math.cos(b);l.x=R*v.x+w*S.x,l.y=R*v.y+w*S.y,l.z=R*v.z+w*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let S=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),b=(s+1)*y+v,w=(s+1)*(y-1)+v;p.push(S,M,w),p.push(M,b,w)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Hp={clone:br,merge:zn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Qx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sc=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rc=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$0,endingEnd:$0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Y0:r=t,a=2*e-n;break;case Z0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Y0:o=t,l=2*n-e;break;case Z0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+y*o[l+S]+v*o[d+S];return r}},lc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},cc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hc=class extends Us{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*u+p*2,_=d[m],y=d[m+1],v=t*u+p*2,S=h[v],M=h[v+1],b=iy(n,e,_,S,s);r[p]=Gp(b,x,y,M,g)}return r}};function Gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ny(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function iy(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Gp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ny(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Dl(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case Fl:e=this.InterpolantFactoryMethodSmooth;break;case q0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Fl;case this.InterpolantFactoryMethodBezier:return q0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Dl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Dl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&W1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ql;var Os=class extends ci{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Vo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="color";var fc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="number";var dc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ci{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Vo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="vector";var mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new mc,gc=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ds=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},W0=new ee,Kd=new L,Jd=new L,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){W0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(W0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(W0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nl=new L,kl=new Ln,Vi=new L,ma=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nl,kl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,kl,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Nl,kl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,kl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new L,jd=new mt,Qd=new mt,sn=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tu=class extends pa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fi=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends pa{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ga=class extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wr=-90,Xr=1,mr=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new sn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new sn(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new sn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new sn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new sn(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xc=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lu="\\[\\]\\.:\\/",sy=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",ry="[^"+Lu.replace("\\.","")+"]",oy=/((?:WC+[\/:])*)/.source.replace("WC",Du),ay=/(WCOD+)?/.source.replace("WCOD",ry),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),hy=new RegExp("^"+oy+ay+ly+cy+"$"),uy=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(t){let e=hy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=nu;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LS=new Float32Array(1);var Bu=class Bu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bu.prototype.isMatrix2=!0;var iu=Bu;function Nu(i,t,e,n){let s=fy(n);switch(e){case _u:return i*t;case Cc:return i*t/s.components*s.byteLength;case Pc:return i*t/s.components*s.byteLength;case Gs:return i*t*2/s.components*s.byteLength;case Ic:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Fc:return Math.max(i,16)*Math.max(t,8)/4;case Dc:case kc:return Math.max(i,8)*Math.max(t,8)/2;case Uc:case Oc:case zc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bc:case Ta:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fy(i){switch(i){case hn:case gu:return{byteLength:1,components:1};case ao:case xu:case Si:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case Ui:case Ec:case hi:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function um(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vy(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,My=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ey=`#ifdef USE_AOMAP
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
#endif`,Ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ry=`#ifdef USE_BATCHING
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
#endif`,Cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ny=`#ifdef USE_BUMPMAP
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vy=`#define PI 3.141592653589793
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
} // validated`,Wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o2=`#ifdef USE_GRADIENTMAP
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
}`,a2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g2=`PhysicalMaterial material;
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
#endif`,x2=`uniform sampler2D dfgLUT;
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
}`,y2=`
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C2=`#if defined( USE_POINTS_UV )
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
#endif`,P2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D2=`#if defined( USE_MORPHCOLORS )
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
#endif`,N2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k2=`#ifdef USE_MORPHTARGETS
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
#endif`,F2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G2=`#ifdef USE_NORMALMAP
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
#endif`,V2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Kv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,jv=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:_y,alphahash_pars_fragment:by,alphamap_fragment:My,alphamap_pars_fragment:Sy,alphatest_fragment:wy,alphatest_pars_fragment:Ty,aomap_fragment:Ey,aomap_pars_fragment:Ay,batching_pars_vertex:Ry,batching_vertex:Cy,begin_vertex:Py,beginnormal_vertex:Iy,bsdfs:Ly,iridescence_fragment:Dy,bumpmap_pars_fragment:Ny,clipping_planes_fragment:ky,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Oy,color_fragment:By,color_pars_fragment:zy,color_pars_vertex:Hy,color_vertex:Gy,common:Vy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:Xy,displacementmap_vertex:qy,emissivemap_fragment:$y,emissivemap_pars_fragment:Yy,colorspace_fragment:Zy,colorspace_pars_fragment:Ky,envmap_fragment:Jy,envmap_common_pars_fragment:jy,envmap_pars_fragment:Qy,envmap_pars_vertex:t2,envmap_physical_pars_fragment:u2,envmap_vertex:e2,fog_vertex:n2,fog_pars_vertex:i2,fog_fragment:s2,fog_pars_fragment:r2,gradientmap_pars_fragment:o2,lightmap_pars_fragment:a2,lights_lambert_fragment:l2,lights_lambert_pars_fragment:c2,lights_pars_begin:h2,lights_toon_fragment:f2,lights_toon_pars_fragment:d2,lights_phong_fragment:p2,lights_phong_pars_fragment:m2,lights_physical_fragment:g2,lights_physical_pars_fragment:x2,lights_fragment_begin:y2,lights_fragment_maps:v2,lights_fragment_end:_2,lightprobes_pars_fragment:b2,logdepthbuf_fragment:M2,logdepthbuf_pars_fragment:S2,logdepthbuf_pars_vertex:w2,logdepthbuf_vertex:T2,map_fragment:E2,map_pars_fragment:A2,map_particle_fragment:R2,map_particle_pars_fragment:C2,metalnessmap_fragment:P2,metalnessmap_pars_fragment:I2,morphinstance_vertex:L2,morphcolor_vertex:D2,morphnormal_vertex:N2,morphtarget_pars_vertex:k2,morphtarget_vertex:F2,normal_fragment_begin:U2,normal_fragment_maps:O2,normal_pars_fragment:B2,normal_pars_vertex:z2,normal_vertex:H2,normalmap_pars_fragment:G2,clearcoat_normal_fragment_begin:V2,clearcoat_normal_fragment_maps:W2,clearcoat_pars_fragment:X2,iridescence_pars_fragment:q2,opaque_fragment:$2,packing:Y2,premultiplied_alpha_fragment:Z2,project_vertex:K2,dithering_fragment:J2,dithering_pars_fragment:j2,roughnessmap_fragment:Q2,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:yv,background_vert:vv,background_frag:_v,backgroundCube_vert:bv,backgroundCube_frag:Mv,cube_vert:Sv,cube_frag:wv,depth_vert:Tv,depth_frag:Ev,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Iv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:kv,meshlambert_frag:Fv,meshmatcap_vert:Uv,meshmatcap_frag:Ov,meshnormal_vert:Bv,meshnormal_frag:zv,meshphong_vert:Hv,meshphong_frag:Gv,meshphysical_vert:Vv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:$v,points_frag:Yv,shadow_vert:Zv,shadow_frag:Kv,sprite_vert:Jv,sprite_frag:jv},kt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Yi={basic:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:zn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:zn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:zn([kt.points,kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:zn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:zn([kt.common,kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:zn([kt.sprite,kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:zn([kt.common,kt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:zn([kt.lights,kt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Yi.physical={uniforms:zn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var hh={r:0,b:0,g:0},Qv=new ee,fm=new ae;fm.set(-1,0,0,0,1,0,0,0,1);function t_(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1,v=f(_);v===null?g(o,a):v&&v.isColor&&(g(v,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let v=f(y);v&&v.isCubeTexture?(c===void 0&&(c=new $t(new Ke(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:br(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=we.getTransfer(v.colorSpace)!==Oe,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new _e(2,2),new cn({name:"BackgroundMaterial",uniforms:br(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=we.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(hh,Iu(i)),e.buffers.color.setClear(hh.r,hh.g,hh.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:x,dispose:m}}function e_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,F,O,I,V){let $=!1,W=d(N,I,O,F);r!==W&&(r=W,c(r.object)),$=f(N,I,O,V),$&&p(N,I,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(N,F,O,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,F,O,I){let V=I.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let W=N.isInstancedMesh===!0?N.id:0,lt=$[W];lt===void 0&&(lt={},$[W]=lt);let tt=lt[O.id];tt===void 0&&(tt={},lt[O.id]=tt);let ot=tt[V];return ot===void 0&&(ot=u(l()),tt[V]=ot),ot}function u(N){let F=[],O=[],I=[];for(let V=0;V<e;V++)F[V]=0,O[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,F,O,I){let V=r.attributes,$=F.attributes,W=0,lt=O.getAttributes();for(let tt in lt)if(lt[tt].location>=0){let ct=V[tt],P=$[tt];if(P===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),ct===void 0||ct.attribute!==P||P&&ct.data!==P.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function p(N,F,O,I){let V={},$=F.attributes,W=0,lt=O.getAttributes();for(let tt in lt)if(lt[tt].location>=0){let ct=$[tt];ct===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor));let P={};P.attribute=ct,ct&&ct.data&&(P.data=ct.data),V[tt]=P,W++}r.attributes=V,r.attributesNum=W,r.index=I}function x(){let N=r.newAttributes;for(let F=0,O=N.length;F<O;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){let O=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;O[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),V[N]!==F&&(i.vertexAttribDivisor(N,F),V[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let O=0,I=F.length;O<I;O++)F[O]!==N[O]&&(i.disableVertexAttribArray(O),F[O]=0)}function y(N,F,O,I,V,$,W){W===!0?i.vertexAttribIPointer(N,F,O,V,$):i.vertexAttribPointer(N,F,O,I,V,$)}function v(N,F,O,I){x();let V=I.attributes,$=O.getAttributes(),W=F.defaultAttributeValues;for(let lt in $){let tt=$[lt];if(tt.location>=0){let ot=V[lt];if(ot===void 0&&(lt==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),lt==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let ct=ot.normalized,P=ot.itemSize,Z=t.get(ot);if(Z===void 0)continue;let U=Z.buffer,nt=Z.type,pt=Z.bytesPerElement,dt=nt===i.INT||nt===i.UNSIGNED_INT||ot.gpuType===Ec;if(ot.isInterleavedBufferAttribute){let D=ot.data,X=D.isInterleavedBuffer===!0?D.stride:D.itemSize,it=ot.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let st=0;st<tt.locationSize;st++)m(tt.location+st,D.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let st=0;st<tt.locationSize;st++)g(tt.location+st);i.bindBuffer(i.ARRAY_BUFFER,U);for(let st=0;st<tt.locationSize;st++)y(tt.location+st,P/tt.locationSize,nt,ct,X*pt,(it+P/tt.locationSize*st)*pt,dt)}else{if(ot.isInstancedBufferAttribute){for(let D=0;D<tt.locationSize;D++)m(tt.location+D,ot.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let D=0;D<tt.locationSize;D++)g(tt.location+D);i.bindBuffer(i.ARRAY_BUFFER,U);for(let D=0;D<tt.locationSize;D++)y(tt.location+D,P/tt.locationSize,nt,ct,P*pt,P/tt.locationSize*D*pt,dt)}}else if(W!==void 0){let ct=W[lt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(tt.location,ct);break;case 3:i.vertexAttrib3fv(tt.location,ct);break;case 4:i.vertexAttrib4fv(tt.location,ct);break;default:i.vertexAttrib1fv(tt.location,ct)}}}}_()}function S(){R();for(let N in n){let F=n[N];for(let O in F){let I=F[O];for(let V in I){let $=I[V];for(let W in $)h($[W].object),delete $[W];delete I[V]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let O in F){let I=F[O];for(let V in I){let $=I[V];for(let W in $)h($[W].object),delete $[W];delete I[V]}}delete n[N.id]}function b(N){for(let F in n){let O=n[F];for(let I in O){let V=O[I];if(V[N.id]===void 0)continue;let $=V[N.id];for(let W in $)h($[W].object),delete $[W];delete V[N.id]}}}function w(N){for(let F in n){let O=n[F],I=N.isInstancedMesh===!0?N.id:0,V=O[I];if(V!==void 0){for(let $ in V){let W=V[$];for(let lt in W)h(W[lt].object),delete W[lt];delete V[$]}delete O[I],Object.keys(O).length===0&&delete n[F]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function n_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ei&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==hn&&b!==hi&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:M}}function s_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ai,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,y=_*4,v=m.clippingState||null;l.value=v,v=h(p,u,y,f);for(let S=0;S!==y;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var co=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:gr});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Tn),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wp=256,r_=3,o_=20,dm=256,pm=16,a_=3,l_=new L,c_=new Gt,ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new $t(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=l_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(c_));let g=new mr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wp,Ru(t))}_fromTexture(t,e){t.mapping===yr||t.mapping===vr?this._setSize(t.image.length===0?Wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xp(t,!1,!1),n=Math.log2(t)-r_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yr||t.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-a_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Xp(i,t,e){return new co(i,{minFilter:Mi,generateMipmaps:t,type:Si,colorSpace:Wo,depthBuffer:e})}function Pa(i,t,e){return new cn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:gn,blending:gr,depthTest:!1,depthWrite:!1})}function h_(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function u_(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function f_(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function qp(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sc||f===wc)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new co(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Sc||f===wc,x=f===yr||f===vr;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ho(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ho(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Sc?u.mapping=yr:f===wc&&(u.mapping=vr),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oo("WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Jo:Ko,v=new y(Math.ceil(_/3)*6,1),S=v.array;if(x!==null){let b=x.array;m=x.version;for(let w=0,R=0;w<_;w+=3){let A=b[w+0],N=b[w+1],F=b[w+2];S[R++]=A,S[R++]=N,S[R++]=N,S[R++]=F,S[R++]=F,S[R++]=A}}else{m=g.version;for(let b=0,w=0;b<_;b+=3){let R=b+0,A=b+1,N=b+2;S[w++]=R,S[w++]=A,S[w++]=A,S[w++]=N,S[w++]=N,S[w++]=R}}v.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function g_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*d),b=new $o(M,v,S,d);b.type=hi,b.needsUpdate=!0;let w=y*4;for(let A=0;A<d;A++){let N=g[A],F=m[A],O=_[A],I=v*S*4*A;for(let V=0;V<N.count;V++){let $=V*w;f===!0&&(s.fromBufferAttribute(N,V),M[I+$+0]=s.x,M[I+$+1]=s.y,M[I+$+2]=s.z,M[I+$+3]=0),p===!0&&(s.fromBufferAttribute(F,V),M[I+$+4]=s.x,M[I+$+5]=s.y,M[I+$+6]=s.z,M[I+$+7]=0),x===!0&&(s.fromBufferAttribute(O,V),M[I+$+8]=s.x,M[I+$+9]=s.y,M[I+$+10]=s.z,M[I+$+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new mt(v,S)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var __={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function b_(i,t,e,n,s,r){let o=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $e;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,d),f=new Fi(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,y=[],v=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let b=0;b<y.length;b++){let w=y[b];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let M=o.width,b=o.height;y.length>0&&a===null&&(a=new je(M,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new je(M,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ki(M,b),r===!0&&(c.format=ps,c.type=_r)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(M,b),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===qi&&y.length===0)return!1;if(_=M,M!==null){let b=M.width,w=M.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return v},this.end=function(S,M){S.toneMapping=m,g=!0;let b=o,w=a;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(S,w,b,M),A.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},we.getTransfer(p)===Oe&&(d.defines.SRGB_TRANSFER="");let R=__[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(_),S.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var mm=new Kn,gm=new ki(1,1),xm=new na(1),ym=new $o,vm=new Zl,_m=new ea,Yp=[],Zp=[],Kp=new Float32Array(16),Jp=new Float32Array(9),jp=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dh(i,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),_n(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),_n(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;Kp.set(n),i.uniformMatrix4fv(this.addr,!1,Kp),_n(e,n)}}function C_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function ph(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ph(gm):r=mm,e.setTexture2D(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ph(xm):r=_m,e.setTextureCube(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ym,s)}function H_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return w_;case 35666:return T_;case 35674:return E_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return k_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function G_(i,t){i.uniform1fv(this.addr,t)}function V_(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function X_(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function q_(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $_(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y_(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z_(i,t){i.uniform1iv(this.addr,t)}function K_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function j_(i,t){i.uniform4iv(this.addr,t)}function Q_(i,t){i.uniform1uiv(this.addr,t)}function tb(i,t){i.uniform2uiv(this.addr,t)}function eb(i,t){i.uniform3uiv(this.addr,t)}function nb(i,t){i.uniform4uiv(this.addr,t)}function ib(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ph(gm):o=mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sb(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function rb(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ph(xm):o=_m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ob(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ym,r[o])}function ab(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return K_;case 35668:case 35672:return J_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tb;case 36295:return eb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ob}}var Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ab(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Qp(i,t){i.seq.push(t),i.map[t.id]=t}function lb(i,t,e){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let r=zu.exec(n),o=zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qp(e,c===void 0?new Gu(a,i,t):new Vu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Wu(a),Qp(e,d)),e=d}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cb=37297,hb=0;function ub(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var em=new ae;function fb(i){we._getMatrix(em,we.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ub(i.getShaderSource(t),a)}else return r}function db(i,t){let e=fb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pb={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[va]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function mb(i,t){let e=pb[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new L;function gb(){we.getLuminanceCoefficients(uh);let i=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function yb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ca(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _b=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(_b,bb)}function bb(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(Mb,Sb)}function Sb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wb={[xa]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function Tb(i){return wb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Eb={[vr]:"ENVMAP_MODE_REFRACTION"};function Ab(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Eb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rb={[ya]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function Cb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rb[i.combine]||"ENVMAP_BLENDING_NONE"}function Pb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Tb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ab(e),d=Cb(e),u=xb(e),f=yb(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(x=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?xe.tonemapping_pars_fragment:"",e.toneMapping!==qi?mb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,db("linearToOutputTexel",e.outputColorSpace),gb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),o=Xu(o),o=im(o,e),o=sm(o,e),a=Xu(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,y=m+g+a,v=tm(s,s.VERTEX_SHADER,_),S=tm(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(S)||"",I=N.trim(),V=F.trim(),$=O.trim(),W=!0,lt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let tt=nm(s,v,"vertex"),ot=nm(s,S,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+tt+`
`+ot)}else I!==""?Jt("WebGLProgram: Program Info Log:",I):(V===""||$==="")&&(lt=!1);lt&&(A.diagnostics={runnable:W,programLog:I,vertexShader:{log:V,prefix:x},fragmentShader:{log:$,prefix:g}})}s.deleteShader(v),s.deleteShader(S),b=new lo(s,p),w=vb(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,cb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var Ib=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=Ib++,this.code=t,this.usedTimes=0}};function Lb(i){return i===Gs||i===Ta||i===Ea}function Db(i,t,e,n,s,r){let o=new Yo,a=new qu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,w,R,A,N,F){let O=A.fog,I=N.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=t.get(b.envMap||V,$),lt=u[b.type],tt=n.precision;b.precision!==null&&(tt=n.getMaxPrecision(b.precision),tt!==b.precision&&Jt("WebGLProgram.getParameters:",b.precision,"not supported, using",tt,"instead."));let ot=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ct=ot!==void 0?ot.length:0,P=0;I.morphAttributes.position!==void 0&&(P=1),I.morphAttributes.normal!==void 0&&(P=2),I.morphAttributes.color!==void 0&&(P=3);let Z,U,nt,pt;if(lt){let Nt=Yi[lt];Z=Nt.vertexShader,U=Nt.fragmentShader}else{Z=b.vertexShader,U=b.fragmentShader;let Nt=a.getVertexShaderStage(b),ze=a.getFragmentShaderStage(b);a.update(b,Nt,ze),nt=Nt.id,pt=ze.id}let dt=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),X=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,st=!!b.map,yt=!!b.matcap,xt=!!W,J=xt&&W.isPMREMTexture===!0,vt=!!b.aoMap,gt=!!b.lightMap,Dt=!!b.bumpMap&&b.wireframe===!1,Rt=!!b.normalMap,oe=!!b.displacementMap,Xt=!!b.emissiveMap,fe=!!b.metalnessMap,me=!!b.roughnessMap,Le=b.anisotropy>0,G=b.clearcoat>0,dn=b.diffuseRoughness>0,ve=b.dispersion>0,Ve=b.retroreflectivity>0,Ct=b.iridescence>0,ln=b.sheen>0,jt=b.transmission>0,re=Le&&!!b.anisotropyMap,C=G&&!!b.clearcoatMap,T=G&&!!b.clearcoatNormalMap,Y=G&&!!b.clearcoatRoughnessMap,_t=dn&&!!b.diffuseRoughnessMap,ft=Ct&&!!b.iridescenceMap,St=Ct&&!!b.iridescenceThicknessMap,Pt=ln&&!!b.sheenColorMap,at=ln&&!!b.sheenRoughnessMap,ht=!!b.specularMap,Tt=!!b.specularColorMap,B=!!b.specularIntensityMap,ut=jt&&!!b.transmissionMap,rt=jt&&!!b.thicknessMap,Et=!!b.gradientMap,Mt=!!b.alphaMap,wt=b.alphaTest>0,Yt=!!b.alphaHash,ge=!!b.extensions,bt=qi;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Kt=J?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,de={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:U,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:tt,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:X,instancingColor:X&&N.instanceColor!==null,instancingMorph:X&&N.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:st,matcap:yt,envMap:xt,envMapMode:xt&&W.mapping,envMapPMREM:J,envMapMaxLod:J?Kt.length-1:null,envMapSize:J?Kt[0].width:null,aoMap:vt,lightMap:gt,bumpMap:Dt,normalMap:Rt,displacementMap:oe,emissiveMap:Xt,normalMapObjectSpace:Rt&&b.normalMapType===Mp,normalMapTangentSpace:Rt&&b.normalMapType===Aa,packedNormalMap:Rt&&b.normalMapType===Aa&&Lb(b.normalMap.format),metalnessMap:fe,roughnessMap:me,anisotropy:Le,anisotropyMap:re,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:dn,diffuseRoughnessMap:_t,dispersion:ve,retroreflection:Ve,iridescence:Ct,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:ln,sheenColorMap:Pt,sheenRoughnessMap:at,specularMap:ht,specularColorMap:Tt,specularIntensityMap:B,transmission:jt,transmissionMap:ut,thicknessMap:rt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:wt,alphaHash:Yt,combine:b.combine,mapUv:st&&f(b.map.channel),aoMapUv:vt&&f(b.aoMap.channel),lightMapUv:gt&&f(b.lightMap.channel),bumpMapUv:Dt&&f(b.bumpMap.channel),normalMapUv:Rt&&f(b.normalMap.channel),displacementMapUv:oe&&f(b.displacementMap.channel),emissiveMapUv:Xt&&f(b.emissiveMap.channel),metalnessMapUv:fe&&f(b.metalnessMap.channel),roughnessMapUv:me&&f(b.roughnessMap.channel),anisotropyMapUv:re&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(b.sheenRoughnessMap.channel),specularMapUv:ht&&f(b.specularMap.channel),specularColorMapUv:Tt&&f(b.specularColorMap.channel),specularIntensityMapUv:B&&f(b.specularIntensityMap.channel),transmissionMapUv:ut&&f(b.transmissionMap.channel),thicknessMapUv:rt&&f(b.thicknessMap.channel),alphaMapUv:Mt&&f(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Rt||Le),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(st||Mt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&Rt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:P,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:st&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ge&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&b.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function _(b){let w=u[b.type],R;if(w){let A=Yi[w];R=Hp.clone(A.uniforms)}else R=b.uniforms;return R}function y(b,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Pb(i,w,b,s),c.push(R),h.set(w,R)),R}function v(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){a.remove(b)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:M}}function Nb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let y=a(u,f,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,f,p,x,g,m){let _=a(u,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||kb),n.length>1&&n.sort(f||am),s.length>1&&s.sort(f||am)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Fb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ub(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ob(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bb=0;function zb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hb(i){let t=new Ub,e=Ob(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ee,o=new ee;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,S=0,M=0,b=0,w=0,R=0,A=0;c.sort(zb);for(let F=0,O=c.length;F<O;F++){let I=c[F],V=I.color,$=I.intensity,W=I.distance,lt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gs?lt=I.shadow.map.texture:lt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*$,d+=V.g*$,u+=V.b*$;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(I.sh.coefficients[tt],$);A++}else if(I.isSunLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ot=I.shadow,ct=e.get(I);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[p]=ct,n.sunShadowMap[p]=lt;let P=ot.getViewportCount();for(let Z=0;Z<P;Z++)n.sunShadowMatrix[x+Z]=ot.getMatrix(Z),n.sunShadowCascade[x+Z]=ot._cascadeData[Z];x+=P,p++}n.sun[f]=tt,f++}else if(I.isDirectionalLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ot=I.shadow,ct=e.get(I);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.directionalShadow[g]=ct,n.directionalShadowMap[g]=lt,n.directionalShadowMatrix[g]=I.shadow.matrix,S++}n.directional[g]=tt,g++}else if(I.isSpotLight){let tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(V).multiplyScalar($),tt.distance=W,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,n.spot[_]=tt;let ot=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,ot.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=ot.matrix,I.castShadow){let ct=e.get(I);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.spotShadow[_]=ct,n.spotShadowMap[_]=lt,b++}_++}else if(I.isRectAreaLight){let tt=t.get(I);tt.color.copy(V).multiplyScalar($),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=tt,y++}else if(I.isPointLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){let ot=I.shadow,ct=e.get(I);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,ct.shadowCameraNear=ot.camera.near,ct.shadowCameraFar=ot.camera.far,n.pointShadow[m]=ct,n.pointShadowMap[m]=lt,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=tt,m++}else if(I.isHemisphereLight){let tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar($),tt.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[v]=tt,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==y||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==b||N.numSpotMaps!==w||N.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=_,N.rectAreaLength=y,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=b,N.numSpotMaps=w,N.numLightProbes=A,n.version=Bb++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let v=c[_];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function cm(i){let t=new Hb(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`,Xb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],qb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hm=new ee,Ra=new L,Hu=new L;function $b(i,t,e){let n=new Ns,s=new mt,r=new mt,o=new Ne,a=new rc,l=new oc,c={},h=e.maxTextureSize,d={[zs]:gn,[gn]:zs,[An]:An},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Vb,fragmentShader:Wb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let m=this.type;this.render=function(M,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===vc&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==this.type;O&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=M.length;I<V;I++){let $=M[I],W=$.shadow;if(W===void 0){Jt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let lt=W.getFrameExtents();s.multiply(lt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=tt,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===oo){if($.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new je(s.x,s.y,{format:Gs,type:Si,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new ki(s.x,s.y,hi),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=ls,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn}else $.isPointLight?(W.map=new co(s.x),W.map.depthTexture=new na(s.x,Ui)):(W.map=new je(s.x,s.y),W.map.depthTexture=new ki(s.x,s.y,Ui)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=ls,this.type===xa?(W.map.depthTexture.compareFunction=tt?Su:Mu,W.map.depthTexture.minFilter=Tn,W.map.depthTexture.magFilter=Tn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ot=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,w);let ct=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let P=0;P<ot;P++){let Z=W.getCamera(P);if($.isPointLight){let U=W.camera,nt=W.matrix,pt=$.distance||U.far;pt!==U.far&&(U.far=pt,U.updateProjectionMatrix()),Ra.setFromMatrixPosition($.matrixWorld),U.position.copy(Ra),Hu.copy(U.position),Hu.add(Xb[P]),U.up.copy(qb[P]),U.lookAt(Hu),U.updateMatrixWorld(),nt.makeTranslation(-Ra.x,-Ra.y,-Ra.z),hm.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W._frustum.setFromProjectionMatrix(hm,U.coordinateSystem,U.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,P),i.clear();else{P===0&&(i.setRenderTarget(W.map),i.clear());let U=W.getViewport(P);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),F.viewport(o)}n=W.getFrustum(P),v(b,w,Z,$,ct,this.type)}W.isPointLightShadow!==!0&&this.type===oo&&_(W,w),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,N)};function _(M,b){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new je(s.x,s.y,{format:Gs,type:Si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,w,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,w,f,x,null)}function y(M,b,w,R){let A=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=A.uuid,O=b.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let V=I[O];V===void 0&&(V=A.clone(),I[O]=V,b.addEventListener("dispose",S)),A=V}if(A.visible=b.visible,A.wireframe=b.wireframe,R===oo?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=w}return A}function v(M,b,w,R,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===oo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let I=t.update(M),V=M.material;if(Array.isArray(V)){let $=I.groups;for(let W=0,lt=$.length;W<lt;W++){let tt=$[W],ot=V[tt.materialIndex];if(ot&&ot.visible){let ct=y(M,ot,R,N);M.onBeforeShadow(i,M,b,w,I,ct,tt),i.renderBufferDirect(w,null,I,ct,M,tt),M.onAfterShadow(i,M,b,w,I,ct,tt)}}}else if(V.visible){let $=y(M,V,R,N);M.onBeforeShadow(i,M,b,w,I,$,null),i.renderBufferDirect(w,null,I,$,M,null),M.onAfterShadow(i,M,b,w,I,$,null)}}let O=M.children;for(let I=0,V=O.length;I<V;I++)v(O[I],b,w,R,A,N)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Yb(i,t){function e(){let B=!1,ut=new Ne,rt=null,Et=new Ne(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!B&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){B=Mt},setClear:function(Mt,wt,Yt,ge,bt){bt===!0&&(Mt*=ge,wt*=ge,Yt*=ge),ut.set(Mt,wt,Yt,ge),Et.equals(ut)===!1&&(i.clearColor(Mt,wt,Yt,ge),Et.copy(ut))},reset:function(){B=!1,rt=null,Et.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,rt=null,Et=null,Mt=null;return{setReversed:function(wt){if(ut!==wt){let Yt=t.get("EXT_clip_control");wt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ut=wt;let ge=Mt;Mt=null,this.setClear(ge)}},getReversed:function(){return ut},setTest:function(wt){wt?D(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!B&&(i.depthMask(wt),rt=wt)},setFunc:function(wt){if(ut&&(wt=Dp[wt]),Et!==wt){switch(wt){case Ol:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=wt}},setLocked:function(wt){B=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,ut&&(wt=1-wt),i.clearDepth(wt))},reset:function(){B=!1,rt=null,Et=null,Mt=null,ut=!1}}}function s(){let B=!1,ut=null,rt=null,Et=null,Mt=null,wt=null,Yt=null,ge=null,bt=null;return{setTest:function(Kt){B||(Kt?D(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(Kt){ut!==Kt&&!B&&(i.stencilMask(Kt),ut=Kt)},setFunc:function(Kt,de,Nt){(rt!==Kt||Et!==de||Mt!==Nt)&&(i.stencilFunc(Kt,de,Nt),rt=Kt,Et=de,Mt=Nt)},setOp:function(Kt,de,Nt){(wt!==Kt||Yt!==de||ge!==Nt)&&(i.stencilOp(Kt,de,Nt),wt=Kt,Yt=de,ge=Nt)},setLocked:function(Kt){B=Kt},setClear:function(Kt){bt!==Kt&&(i.clearStencil(Kt),bt=Kt)},reset:function(){B=!1,ut=null,rt=null,Et=null,Mt=null,wt=null,Yt=null,ge=null,bt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,v=null,S=null,M=null,b=null,w=new Gt(0,0,0),R=0,A=!1,N=null,F=null,O=null,I=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,lt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),W=lt>=1):tt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),W=lt>=2);let ot=null,ct={},P=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),U=new Ne().fromArray(P),nt=new Ne().fromArray(Z);function pt(B,ut,rt,Et){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(B,wt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<rt;Yt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ut+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let dt={};dt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc($r),Dt(!1),Rt(su),D(i.CULL_FACE),vt(gr);function D(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function X(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function it(B,ut){return u[B]!==ut?(i.bindFramebuffer(B,ut),u[B]=ut,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function st(B,ut){let rt=p,Et=!1;if(B){rt=f.get(ut),rt===void 0&&(rt=[],f.set(ut,rt));let Mt=B.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Yt=Mt.length;wt<Yt;wt++)rt[wt]=i.COLOR_ATTACHMENT0+wt;rt.length=Mt.length,Et=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(rt)}function yt(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let xt={[xr]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};xt[sp]=i.MIN,xt[rp]=i.MAX;let J={[bc]:i.ZERO,[op]:i.ONE,[Mc]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(B,ut,rt,Et,Mt,wt,Yt,ge,bt,Kt){if(B===gr){g===!0&&(X(i.BLEND),g=!1);return}if(g===!1&&(D(i.BLEND),g=!0),B!==_c){if(B!==m||Kt!==A){if((_!==xr||S!==xr)&&(i.blendEquation(i.FUNC_ADD),_=xr,S=xr),Kt)switch(B){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",B);break}else switch(B){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",B);break}y=null,v=null,M=null,b=null,w.set(0,0,0),R=0,m=B,A=Kt}return}Mt=Mt||ut,wt=wt||rt,Yt=Yt||Et,(ut!==_||Mt!==S)&&(i.blendEquationSeparate(xt[ut],xt[Mt]),_=ut,S=Mt),(rt!==y||Et!==v||wt!==M||Yt!==b)&&(i.blendFuncSeparate(J[rt],J[Et],J[wt],J[Yt]),y=rt,v=Et,M=wt,b=Yt),(ge.equals(w)===!1||bt!==R)&&(i.blendColor(ge.r,ge.g,ge.b,bt),w.copy(ge),R=bt),m=B,A=!1}function gt(B,ut){B.side===An?X(i.CULL_FACE):D(i.CULL_FACE);let rt=B.side===gn;ut&&(rt=!rt),Dt(rt),B.blending===Hs&&B.transparent===!1?vt(gr):vt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Et=B.stencilWrite;a.setTest(Et),Et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(B){N!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),N=B)}function Rt(B){B!==tp?(D(i.CULL_FACE),B!==F&&(B===su?i.cullFace(i.BACK):B===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),F=B}function oe(B){B!==O&&(W&&i.lineWidth(B),O=B)}function Xt(B,ut,rt){B?(D(i.POLYGON_OFFSET_FILL),(I!==ut||V!==rt)&&(I=ut,V=rt,o.getReversed()&&(ut=-ut,rt=-rt),i.polygonOffset(ut,rt))):X(i.POLYGON_OFFSET_FILL)}function fe(B){B?D(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function me(B){B===void 0&&(B=i.TEXTURE0+$-1),ot!==B&&(i.activeTexture(B),ot=B)}function Le(B,ut,rt){rt===void 0&&(ot===null?rt=i.TEXTURE0+$-1:rt=ot);let Et=ct[rt];Et===void 0&&(Et={type:void 0,texture:void 0},ct[rt]=Et),(Et.type!==B||Et.texture!==ut)&&(ot!==rt&&(i.activeTexture(rt),ot=rt),i.bindTexture(B,ut||dt[B]),Et.type=B,Et.texture=ut)}function G(){let B=ct[ot];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dn(){try{i.compressedTexImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function ln(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function re(){try{i.texStorage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Y(){try{i.texImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function _t(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function ft(B,ut){d[B]!==ut&&(i.pixelStorei(B,ut),d[B]=ut)}function St(B){U.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),U.copy(B))}function Pt(B){nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function at(B,ut){let rt=c.get(ut);rt===void 0&&(rt=new WeakMap,c.set(ut,rt));let Et=rt.get(B);Et===void 0&&(Et=i.getUniformBlockIndex(ut,B.name),i.uniformBlockBinding(ut,Et,Et),rt.set(B,Et))}function ht(B,ut,rt){let Mt=c.get(ut).get(B);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,ct={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,v=null,S=null,M=null,b=null,w=new Gt(0,0,0),R=0,A=!1,N=null,F=null,O=null,I=null,V=null,U.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:X,bindFramebuffer:it,drawBuffers:st,useProgram:yt,setBlending:vt,setMaterial:gt,setFlipSided:Dt,setCullFace:Rt,setLineWidth:oe,setPolygonOffset:Xt,setScissorTest:fe,activeTexture:me,bindTexture:Le,unbindTexture:G,compressedTexImage2D:dn,compressedTexImage3D:ve,texImage2D:T,texImage3D:Y,pixelStorei:ft,getParameter:_t,updateUBOMapping:at,uniformBlockBinding:ht,texStorage2D:re,texStorage3D:C,texSubImage2D:Ve,texSubImage3D:Ct,compressedTexSubImage2D:ln,compressedTexSubImage3D:jt,scissor:St,viewport:Pt,reset:Tt}}function Zb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):qo("canvas")}function _(C,T,Y){let _t=1,ft=re(C);if((ft.width>Y||ft.height>Y)&&(_t=Y/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let St=Math.floor(_t*ft.width),Pt=Math.floor(_t*ft.height);u===void 0&&(u=m(St,Pt));let at=T?m(St,Pt):u;return at.width=St,at.height=Pt,at.getContext("2d").drawImage(C,0,0,St,Pt),Jt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+St+"x"+Pt+")."),at}else return"data"in C&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),C;return C}function y(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,Y,_t,ft,St=!1){if(C!==null){if(i[C]!==void 0)return i[C];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Pt;_t&&(Pt=t.get("EXT_texture_norm16"),Pt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===i.RED&&(Y===i.FLOAT&&(at=i.R32F),Y===i.HALF_FLOAT&&(at=i.R16F),Y===i.UNSIGNED_BYTE&&(at=i.R8),Y===i.UNSIGNED_SHORT&&Pt&&(at=Pt.R16_EXT),Y===i.SHORT&&Pt&&(at=Pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.R8UI),Y===i.UNSIGNED_SHORT&&(at=i.R16UI),Y===i.UNSIGNED_INT&&(at=i.R32UI),Y===i.BYTE&&(at=i.R8I),Y===i.SHORT&&(at=i.R16I),Y===i.INT&&(at=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(at=i.RG32F),Y===i.HALF_FLOAT&&(at=i.RG16F),Y===i.UNSIGNED_BYTE&&(at=i.RG8),Y===i.UNSIGNED_SHORT&&Pt&&(at=Pt.RG16_EXT),Y===i.SHORT&&Pt&&(at=Pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RG8UI),Y===i.UNSIGNED_SHORT&&(at=i.RG16UI),Y===i.UNSIGNED_INT&&(at=i.RG32UI),Y===i.BYTE&&(at=i.RG8I),Y===i.SHORT&&(at=i.RG16I),Y===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Y===i.UNSIGNED_INT&&(at=i.RGB32UI),Y===i.BYTE&&(at=i.RGB8I),Y===i.SHORT&&(at=i.RGB16I),Y===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Y===i.UNSIGNED_INT&&(at=i.RGBA32UI),Y===i.BYTE&&(at=i.RGBA8I),Y===i.SHORT&&(at=i.RGBA16I),Y===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pt&&(at=Pt.RGB16_EXT),Y===i.SHORT&&Pt&&(at=Pt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){let ht=St?Xo:we.getTransfer(ft);Y===i.FLOAT&&(at=i.RGBA32F),Y===i.HALF_FLOAT&&(at=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(at=ht===Oe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pt&&(at=Pt.RGBA16_EXT),Y===i.SHORT&&Pt&&(at=Pt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(C,T){let Y;return C?T===null||T===Ui||T===_r?Y=i.DEPTH24_STENCIL8:T===hi?Y=i.DEPTH32F_STENCIL8:T===ao&&(Y=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===_r?Y=i.DEPTH_COMPONENT24:T===hi?Y=i.DEPTH_COMPONENT32F:T===ao&&(Y=i.DEPTH_COMPONENT16),Y}function w(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==wn&&C.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(C){O(C.target)}function F(C){I(C.target)}function O(C){C.removeEventListener("dispose",N),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",F),A(C),lt(C)}function V(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):O(T))}p.clear(),d.clear()}function $(C){let T=n.get(C);if(T.__webglInit===void 0)return;let Y=C.source,_t=f.get(Y);if(_t){let ft=_t[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&W(C),Object.keys(_t).length===0&&f.delete(Y)}n.remove(C)}function W(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let Y=C.source,_t=f.get(Y);delete _t[T.__cacheKey],o.memory.textures--}function lt(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&O(Y),C.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let St=0;St<T.__webglFramebuffer[ft].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ft][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=C.textures;for(let ft=0,St=_t.length;ft<St;ft++){let Pt=n.get(_t[ft]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(_t[ft])}n.remove(C)}let tt=0;function ot(){tt=0}function ct(){return tt}function P(C){tt=C}function Z(){let C=tt;return C>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,C}function U(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function nt(C,T){let Y=n.get(C);if(C.isVideoTexture&&ln(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let _t=C.image;if(_t===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Y,C,T);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function pt(C,T){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){gt(Y,C,T);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function dt(C,T){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){gt(Y,C,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function D(C,T){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Dt(Y,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let X={[Ls]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},it={[wn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Tc]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},st={[wp]:i.NEVER,[wu]:i.ALWAYS,[Tp]:i.LESS,[Mu]:i.LEQUAL,[Ep]:i.EQUAL,[Su]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function yt(C,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Tn||T.magFilter===Tc||T.magFilter===_a||T.magFilter===Mi||T.minFilter===Tn||T.minFilter===Tc||T.minFilter===_a||T.minFilter===Mi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,X[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,X[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,X[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,it[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==_a&&T.minFilter!==Mi||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),R(T));let _t=T.source,ft=f.get(_t);ft===void 0&&(ft={},f.set(_t,ft));let St=U(T);if(St!==C.__cacheKey){ft[St]===void 0&&(ft[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ft[St].usedTimes++;let Pt=ft[C.__cacheKey];Pt!==void 0&&(ft[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&W(T)),C.__cacheKey=St,C.__webglTexture=ft[St].texture}return Y}function J(C,T,Y){return Math.floor(Math.floor(C/Y)/T)}function vt(C,T,Y,_t){let St=C.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,_t,T.data);else{St.sort((B,ut)=>B.start-ut.start);let Pt=0;for(let B=1;B<St.length;B++){let ut=St[Pt],rt=St[B],Et=ut.start+ut.count,Mt=J(rt.start,T.width,4),wt=J(ut.start,T.width,4);rt.start<=Et+1&&Mt===wt&&J(rt.start+rt.count-1,T.width,4)===Mt?ut.count=Math.max(ut.count,rt.start+rt.count-ut.start):(++Pt,St[Pt]=rt)}St.length=Pt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,ut=St.length;B<ut;B++){let rt=St[B],Et=Math.floor(rt.start/4),Mt=Math.ceil(rt.count/4),wt=Et%T.width,Yt=Math.floor(Et/T.width),ge=Mt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Yt,ge,bt,Y,_t,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function gt(C,T,Y){let _t=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=xt(C,T),St=T.source;e.bindTexture(_t,C.__webglTexture,i.TEXTURE0+Y);let Pt=n.get(St);if(St.version!==Pt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let bt=we.getPrimaries(we.workingColorSpace),Kt=T.colorSpace===ui?null:we.getPrimaries(T.colorSpace),de=T.colorSpace===ui||bt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=_(T.image,!1,s.maxTextureSize);ht=jt(T,ht);let Tt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),ut=M(T.internalFormat,Tt,B,T.normalized,T.colorSpace,T.isVideoTexture);yt(_t,T);let rt,Et=T.mipmaps,Mt=T.isVideoTexture!==!0,wt=Pt.__version===void 0||ft===!0,Yt=St.dataReady,ge=w(T,ht);if(T.isDepthTexture)ut=b(T.format===ps,T.type),wt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Tt,B,null));else if(T.isDataTexture)if(Et.length>0){Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ge,ut,Et[0].width,Et[0].height);for(let bt=0,Kt=Et.length;bt<Kt;bt++)rt=Et[bt],Mt?Yt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,rt.width,rt.height,Tt,B,rt.data):e.texImage2D(i.TEXTURE_2D,bt,ut,rt.width,rt.height,0,Tt,B,rt.data);T.generateMipmaps=!1}else Mt?(wt&&e.texStorage2D(i.TEXTURE_2D,ge,ut,ht.width,ht.height),Yt&&vt(T,ht,Tt,B)):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Tt,B,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ut,Et[0].width,Et[0].height,ht.depth);for(let bt=0,Kt=Et.length;bt<Kt;bt++)if(rt=Et[bt],T.format!==ei)if(Tt!==null)if(Mt){if(Yt)if(T.layerUpdates.size>0){let de=Nu(rt.width,rt.height,T.format,T.type);for(let Nt of T.layerUpdates){let ze=rt.data.subarray(Nt*de/rt.data.BYTES_PER_ELEMENT,(Nt+1)*de/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Nt,rt.width,rt.height,1,Tt,ze)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,rt.width,rt.height,ht.depth,Tt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,ut,rt.width,rt.height,ht.depth,0,rt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,rt.width,rt.height,ht.depth,Tt,B,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,ut,rt.width,rt.height,ht.depth,0,Tt,B,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ge,ut,Et[0].width,Et[0].height);for(let bt=0,Kt=Et.length;bt<Kt;bt++)rt=Et[bt],T.format!==ei?Tt!==null?Mt?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,rt.width,rt.height,Tt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,ut,rt.width,rt.height,0,rt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Yt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,rt.width,rt.height,Tt,B,rt.data):e.texImage2D(i.TEXTURE_2D,bt,ut,rt.width,rt.height,0,Tt,B,rt.data)}else if(T.isDataArrayTexture)if(Mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ut,ht.width,ht.height,ht.depth),Yt)if(T.layerUpdates.size>0){let bt=Nu(ht.width,ht.height,T.format,T.type);for(let Kt of T.layerUpdates){let de=ht.data.subarray(Kt*bt/ht.data.BYTES_PER_ELEMENT,(Kt+1)*bt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,ht.width,ht.height,1,Tt,B,de)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,B,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,ht.width,ht.height,ht.depth,0,Tt,B,ht.data);else if(T.isData3DTexture)Mt?(wt&&e.texStorage3D(i.TEXTURE_3D,ge,ut,ht.width,ht.height,ht.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,B,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ut,ht.width,ht.height,ht.depth,0,Tt,B,ht.data);else if(T.isFramebufferTexture){if(wt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ge,ut,ht.width,ht.height);else{let bt=ht.width,Kt=ht.height;for(let de=0;de<ge;de++)e.texImage2D(i.TEXTURE_2D,de,ut,bt,Kt,0,Tt,B,null),bt>>=1,Kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ht.parentNode!==bt){bt.appendChild(ht),d.add(T),bt.onpaint=Kt=>{let de=Kt.changedElements;for(let Nt of d)de.includes(Nt.image)&&(Nt.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let de=i.RGBA,Nt=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,de,Nt,ze,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Mt&&wt){let bt=re(Et[0]);e.texStorage2D(i.TEXTURE_2D,ge,ut,bt.width,bt.height)}for(let bt=0,Kt=Et.length;bt<Kt;bt++)rt=Et[bt],Mt?Yt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Tt,B,rt):e.texImage2D(i.TEXTURE_2D,bt,ut,Tt,B,rt);T.generateMipmaps=!1}else if(Mt){if(wt){let bt=re(ht);e.texStorage2D(i.TEXTURE_2D,ge,ut,bt.width,bt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,B,ht)}else e.texImage2D(i.TEXTURE_2D,0,ut,Tt,B,ht);y(T)&&T.mipmapsAutoUpdate===!0&&v(_t),Pt.__version=St.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Dt(C,T,Y){if(T.image.length!==6)return;let _t=xt(C,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let St=n.get(ft);if(ft.version!==St.__version||_t===!0){e.activeTexture(i.TEXTURE0+Y);let Pt=we.getPrimaries(we.workingColorSpace),at=T.colorSpace===ui?null:we.getPrimaries(T.colorSpace),ht=T.colorSpace===ui||Pt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let Nt=0;Nt<6;Nt++)!Tt&&!B?ut[Nt]=_(T.image[Nt],!0,s.maxCubemapSize):ut[Nt]=B?T.image[Nt].image:T.image[Nt],ut[Nt]=jt(T,ut[Nt]);let rt=ut[0],Et=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),wt=M(T.internalFormat,Et,Mt,T.normalized,T.colorSpace),Yt=T.isVideoTexture!==!0,ge=St.__version===void 0||_t===!0,bt=ft.dataReady,Kt=w(T,rt);yt(i.TEXTURE_CUBE_MAP,T);let de;if(T.isDepthTexture){if(wt=b(T.format===ps,T.type),ge)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,wt,rt.width,rt.height,0,Et,Mt,null)}else if(Tt){Yt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,wt,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){de=ut[Nt].mipmaps;for(let ze=0;ze<de.length;ze++){let bn=de[ze];T.format!==ei?Et!==null?Yt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,bn.width,bn.height,Et,bn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,wt,bn.width,bn.height,0,bn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,bn.width,bn.height,Et,Mt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,wt,bn.width,bn.height,0,Et,Mt,bn.data)}}}else{if(de=T.mipmaps,Yt&&ge){de.length>0&&Kt++;let Nt=re(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,wt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(B){Yt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ut[Nt].width,ut[Nt].height,Et,Mt,ut[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,wt,ut[Nt].width,ut[Nt].height,0,Et,Mt,ut[Nt].data);for(let ze=0;ze<de.length;ze++){let ws=de[ze].image[Nt].image;Yt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,ws.width,ws.height,Et,Mt,ws.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,wt,ws.width,ws.height,0,Et,Mt,ws.data)}}else{Yt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Et,Mt,ut[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,wt,Et,Mt,ut[Nt]);for(let ze=0;ze<de.length;ze++){let bn=de[ze];Yt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,Et,Mt,bn.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,wt,Et,Mt,bn.image[Nt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),St.__version=ft.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Rt(C,T,Y,_t,ft,St){let Pt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),ht=M(Y.internalFormat,Pt,at,Y.normalized,Y.colorSpace),Tt=n.get(T),B=n.get(Y);if(B.__renderTarget=T,!Tt.__hasExternalTextures){let ut=Math.max(1,T.width>>St),rt=Math.max(1,T.height>>St);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,St,ht,ut,rt,T.depth,0,Pt,at,null):e.texImage2D(ft,St,ht,ut,rt,0,Pt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,B.__webglTexture,0,Ve(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,B.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(C,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let _t=T.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,St=b(T.stencilBuffer,ft),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),St,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let _t=T.textures;for(let ft=0;ft<_t.length;ft++){let St=_t[ft],Pt=r.convert(St.format,St.colorSpace),at=r.convert(St.type),ht=M(St.internalFormat,Pt,at,St.normalized,St.colorSpace);Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),ht,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(C,T,Y){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let St=_t?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),_t?D(T.depthTexture,0):nt(T.depthTexture,0);let Pt=ft.__webglTexture,at=Ve(T),ht=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=T.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ls)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,Pt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,Pt,0);else if(T.depthTexture.format===ps)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,Pt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(C){let T=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let _t=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=_t}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)Xt(T.__webglFramebuffer[_t],C,_t);else C.texture.mipmaps.length>0?Xt(T.__webglFramebuffer[0],C,0):Xt(T.__webglFramebuffer,C,0);else if(Y){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=i.createRenderbuffer(),oe(T.__webglDepthbuffer[_t],C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),oe(T.__webglDepthbuffer,C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,T,Y){let _t=n.get(C);T!==void 0&&Rt(_t.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&fe(C)}function Le(C){let T=C.texture,Y=n.get(C),_t=n.get(T);C.addEventListener("dispose",F),R(C);let ft=C.textures,St=C.isWebGLCubeRenderTarget===!0,Pt=ft.length>1;if(Pt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=T.version,o.memory.textures++),St){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let ht=0;ht<T.mipmaps.length;ht++)Y.__webglFramebuffer[at][ht]=i.createFramebuffer()}else Y.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)Y.__webglFramebuffer[at]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let at=0,ht=ft.length;at<ht;at++){let Tt=n.get(ft[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ct(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ft.length;at++){let ht=ft[at];Y.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let Tt=r.convert(ht.format,ht.colorSpace),B=r.convert(ht.type),ut=M(ht.internalFormat,Tt,B,ht.normalized,ht.colorSpace,C.isXRRenderTarget===!0),rt=Ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ut,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),yt(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Rt(Y.__webglFramebuffer[at][ht],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else Rt(Y.__webglFramebuffer[at],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);y(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let at=0,ht=ft.length;at<ht;at++){let Tt=ft[at],B=n.get(Tt),ut=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,B.__webglTexture),yt(ut,Tt),Rt(Y.__webglFramebuffer,C,Tt,i.COLOR_ATTACHMENT0+at,ut,0),y(Tt)&&v(ut)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,_t.__webglTexture),yt(at,T),T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Rt(Y.__webglFramebuffer[ht],C,T,i.COLOR_ATTACHMENT0,at,ht);else Rt(Y.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,at,0);y(T)?v(at):T.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fe(C)}function G(C){let T=C.textures;for(let Y=0,_t=T.length;Y<_t;Y++){let ft=T[Y];if(y(ft)&&ft.mipmapsAutoUpdate===!0){let St=S(C),Pt=n.get(ft).__webglTexture;e.bindTexture(St,Pt),v(St),e.unbindTexture()}}}let dn=[];function ve(C){if(C.samples>0){if(Ct(C)===!1){let T=C.textures,Y=C.width,_t=C.height,ft=i.COLOR_BUFFER_BIT,St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),at=T.length>1;if(at)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let B=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,ft,i.NEAREST),l===!0&&(dn.length=0,dn.push(i.COLOR_ATTACHMENT0+Tt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&dn.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let B=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ve(C){return Math.min(s.maxSamples,C.samples)}function Ct(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ln(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function jt(C,T){let Y=C.colorSpace,_t=C.format,ft=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Wo&&Y!==ui&&(we.getTransfer(Y)===Oe?(_t!==ei||ft!==hn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Y)),T}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=ot,this.getTextureUnits=ct,this.setTextureUnits=P,this.setTexture2D=nt,this.setTexture2DArray=pt,this.setTexture3D=dt,this.setTextureCube=D,this.rebindTextures=me,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Ct,this.dispose=V}function Kb(i,t){function e(n,s=ui){let r,o=we.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===bu)return i.RGB;if(n===ei)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===Ic)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===wa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Nc||n===kc||n===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Oc||n===Bc||n===zc||n===Hc||n===Ta||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Oc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zc)return r.COMPRESSED_R11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===Kc||n===Jc||n===jc||n===Qc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ih||n===sh||n===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ih)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===ah||n===Ea||n===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jb=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:Jb,fragmentShader:jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Yu,m={},_=e.getContextAttributes(),y=null,v=null,S=[],M=[],b=new mt,w=null,R=null,A=new sn;A.viewport=new Ne;let N=new sn;N.viewport=new Ne;let F=[A,N],O=new xc,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let nt=S[U];return nt===void 0&&(nt=new jr,S[U]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(U){let nt=S[U];return nt===void 0&&(nt=new jr,S[U]=nt),nt.getGripSpace()},this.getHand=function(U){let nt=S[U];return nt===void 0&&(nt=new jr,S[U]=nt),nt.getHandSpace()};function $(U){let nt=M.indexOf(U.inputSource);if(nt===-1)return;let pt=S[nt];pt!==void 0&&(pt.update(U.inputSource,U.frame,c||o),pt.dispatchEvent({type:U.type,data:U.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",lt);for(let U=0;U<S.length;U++){let nt=M[U];nt!==null&&(M[U]=null,S[U].disconnect(nt))}I=null,V=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),R!==null){let U=R.camera;U.fov=R.fov,U.zoom=R.zoom,U.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",lt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,dt=null,D=null;_.depth&&(D=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?ps:ls,dt=_.stencil?_r:Ui);let X={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(X),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new je(u.textureWidth,u.textureHeight,{format:ei,type:hn,depthTexture:new ki(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new je(f.framebufferWidth,f.framebufferHeight,{format:ei,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(U){for(let nt=0;nt<U.removed.length;nt++){let pt=U.removed[nt],dt=M.indexOf(pt);dt>=0&&(M[dt]=null,S[dt].disconnect(pt))}for(let nt=0;nt<U.added.length;nt++){let pt=U.added[nt],dt=M.indexOf(pt);if(dt===-1){for(let X=0;X<S.length;X++)if(X>=M.length){M.push(pt),dt=X;break}else if(M[X]===null){M[X]=pt,dt=X;break}if(dt===-1)break}let D=S[dt];D&&D.connect(pt)}}function tt(U,nt){nt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(nt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let nt=U.near,pt=U.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),O.near=N.near=A.near=nt,O.far=N.far=A.far=pt,(I!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,V=O.far),O.layers.mask=U.layers.mask|6,A.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let dt=U.parent,D=O.cameras;tt(O,dt);for(let X=0;X<D.length;X++)tt(D[X],dt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&U.isPerspectiveCamera&&(R={camera:U,fov:U.fov,zoom:U.zoom}),ot(U,O,dt)};function ot(U,nt,pt){pt===null?U.matrix.copy(nt.matrixWorld):(U.matrix.copy(pt.matrixWorld),U.matrix.invert(),U.matrix.multiply(nt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(nt.projectionMatrix),U.projectionMatrixInverse.copy(nt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Kr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(U){return m[U]};let ct=null;function P(U,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let dt=!1;pt.length!==O.cameras.length&&(O.cameras.length=0,dt=!0);for(let st=0;st<pt.length;st++){let yt=pt[st],xt=null;if(f!==null)xt=f.getViewport(yt);else{let vt=d.getViewSubImage(u,yt);xt=vt.viewport,st===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let J=F[st];J===void 0&&(J=new sn,J.layers.enable(st),J.viewport=new Ne,F[st]=J),J.matrix.fromArray(yt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(yt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(xt.x,xt.y,xt.width,xt.height),st===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),dt===!0&&O.cameras.push(J)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let st=d.getDepthInformation(pt[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(D&&D.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let st=0;st<pt.length;st++){let yt=pt[st].camera;if(yt){let xt=m[yt];xt||(xt=new ia,m[yt]=xt);let J=d.getCameraImage(yt);xt.sourceTexture=J}}}}for(let pt=0;pt<S.length;pt++){let dt=M[pt],D=S[pt];dt!==null&&D!==void 0&&D.update(dt,nt,c||o)}ct&&ct(U,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Z=new um;Z.setAnimationLoop(P),this.setAnimationLoop=function(U){ct=U},this.dispose=function(){}}},Qb=new ee,bm=new ae;bm.set(-1,0,0,0,1,0,0,0,1);function tM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Iu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eM(i,t,e,n){let s={},r={};function o(_,y){let v=y.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,y){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let S=y.program;n.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let y=i.createBuffer(),v=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],v=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,b=v.length;M<b;M++){let w=v[M];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],M,R,S);else h(w,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,v,S){if(u(_,y,v,S)===!0){let M=_.__offset,b=_.value;if(Array.isArray(b)){let w=0;for(let R=0;R<b.length;R++){let A=b[R],N=x(A,!0);d(A,_.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function u(_,y,v,S){let M=_.value,b=y+"_"+v;if(Array.isArray(M)){S[b]===void 0&&(S[b]=[]);let w=S[b],R=!1;for(let A=0;A<M.length;A++)f(M[A],w,A)===!0&&(R=!0);return R}return f(M,S,b)}function f(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let S=y[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let b=0,w=y.length;b<w;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,N=R.length;A<N;A++){let F=R[A],O=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(y[b])||Array.isArray(F.value),V=v;for(let W=0,lt=O.length;W<lt;W++){let tt=O[W],ot=x(tt,I),ct=v%S,P=ct%ot.boundary,Z=ct+P;v+=P,Z!==0&&S-Z<ot.storage&&(v+=S-Z),W===0&&(V=v),v+=ot.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((v-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function x(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function iM(){return $i===null&&($i=new Ds(nM,16,16,Gs,Si),$i.name="DFG_LUT",$i.minFilter=Tn,$i.magFilter=Tn,$i.wrapS=In,$i.wrapT=In,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var fh=class{constructor(t={}){let{canvas:e=Pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([Lc,Ic,Pc]),m=new Set([hn,Ui,ao,_r,Ac,Rc]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,M=null,b=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,F=null,O=null,I=null,V=null;this._outputColorSpace=nn;let $=0,W=0,lt=null,tt=-1,ot=null,ct=new Ne,P=new Ne,Z=null,U=new Gt(0),nt=0,pt=e.width,dt=e.height,D=1,X=null,it=null,st=new Ne(0,0,pt,dt),yt=new Ne(0,0,pt,dt),xt=!1,J=new Ns,vt=new Kl,gt=!1,Dt=!1,Rt=new ee,oe=new L,Xt=new Ne,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Le(){return lt===null?D:1}let G=n;function dn(E,H){return e.getContext(E,H)}let ve,Ve,Ct,ln,jt,re,C,T,Y,_t,ft,St,Pt,at,ht,Tt,B,ut,rt,Et,Mt,wt,Yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),G===null){let H="webgl2";if(G=dn(H,E),G===null)throw dn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(E){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ie("WebGLRenderer: "+E.message),E}function ge(){ve=new p_(G),ve.init(),Mt=new Kb(G,ve),Ve=new i_(G,ve,t,Mt),Ct=new Yb(G,ve),Ve.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),O=G.createFramebuffer(),I=G.createFramebuffer(),V=G.createFramebuffer(),ln=new x_(G),jt=new Nb,re=new Zb(G,ve,Ct,jt,Ve,Mt,ln),C=new d_(A),T=new vy(G),wt=new e_(G,T),Y=new m_(G,T,ln,wt),_t=new v_(G,Y,T,wt,ln),ut=new y_(G,Ve,re),ht=new s_(jt),ft=new Db(A,C,ve,Ve,wt,ht),St=new tM(A,jt),Pt=new Fb,at=new Gb(ve),B=new t_(A,C,Ct,_t,p,l),Tt=new $b(A,_t,Ve),Yt=new eM(G,ln,Ve,Ct),rt=new n_(G,ve,ln),Et=new g_(G,ve,ln),ln.programs=ft.programs,A.capabilities=Ve,A.extensions=ve,A.properties=jt,A.renderLists=Pt,A.shadowMap=Tt,A.state=Ct,A.info=ln}x!==hn&&(R=new b_(x,e.width,e.height,a,s,r));let bt=new Zu(A,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(pt,dt,!1))},this.getSize=function(E){return E.set(pt,dt)},this.setSize=function(E,H,et=!0){if(bt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=E,dt=H,e.width=Math.floor(E*D),e.height=Math.floor(H*D),et===!0&&(e.style.width=E+"px",e.style.height=H+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(pt*D,dt*D).floor()},this.setDrawingBufferSize=function(E,H,et){pt=E,dt=H,D=et,e.width=Math.floor(E*et),e.height=Math.floor(H*et),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(x===hn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,H,et,q){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,H,et,q),Ct.viewport(ct.copy(st).multiplyScalar(Le()).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,H,et,q){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,H,et,q),Ct.scissor(P.copy(yt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(E){Ct.setScissorTest(xt=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,et=!0){let q=0;if(E){let K=!1;if(lt!==null){let It=lt.texture.format;K=g.has(It)}if(K){let It=lt.texture.type,Ht=m.has(It),At=B.getClearColor(),Ft=B.getClearAlpha(),qt=At.r,he=At.g,Me=At.b;Ht?(_[0]=qt,_[1]=he,_[2]=Me,_[3]=Ft,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=qt,y[1]=he,y[2]=Me,y[3]=Ft,G.clearBufferiv(G.COLOR,0,y))}else q|=G.COLOR_BUFFER_BIT}H&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),B.dispose(),Pt.dispose(),at.dispose(),re.dispose(),jt.dispose(),C.dispose(),_t.dispose(),Y.dispose(),wt.dispose(),Yt.dispose(),ft.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",rd),bt.removeEventListener("sessionend",od),tr.stop()};function Kt(E){E.preventDefault(),Eu("WebGLRenderer: Context Lost."),N=!0}function de(){Eu("WebGLRenderer: Context Restored."),N=!1;let E=ln.autoReset,H=Tt.enabled,et=Tt.autoUpdate,q=Tt.needsUpdate,K=Tt.type;ge(),ln.autoReset=E,Tt.enabled=H,Tt.autoUpdate=et,Tt.needsUpdate=q,Tt.type=K}function Nt(E){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){let H=E.target;H.removeEventListener("dispose",ze),bn(H)}function bn(E){ws(E),jt.remove(E)}function ws(E){let H=jt.get(E).programs;H!==void 0&&(H.forEach(function(et){ft.releaseProgram(et)}),E.isShaderMaterial&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,et,q,K,It){H===null&&(H=fe);let Ht=K.isMesh&&K.matrixWorld.determinantAffine()<0,At=O1(E,H,et,q,K);Ct.setMaterial(q,Ht);let Ft=et.index,qt=1;if(q.wireframe===!0){if(Ft=Y.getWireframeAttribute(et),Ft===void 0)return;qt=2}let he=et.drawRange,Me=et.attributes.position,Vt=he.start*qt,Se=(he.start+he.count)*qt;It!==null&&(Vt=Math.max(Vt,It.start*qt),Se=Math.min(Se,(It.start+It.count)*qt)),Ft!==null?(Vt=Math.max(Vt,0),Se=Math.min(Se,Ft.count)):Me!=null&&(Vt=Math.max(Vt,0),Se=Math.min(Se,Me.count));let pn=Se-Vt;if(pn<0||pn===1/0)return;wt.setup(K,q,At,et,Ft);let qe,We=rt;if(Ft!==null&&(qe=T.get(Ft),We=Et,We.setIndex(qe)),K.isMesh)q.wireframe===!0?(Ct.setLineWidth(q.wireframeLinewidth*Le()),We.setMode(G.LINES)):We.setMode(G.TRIANGLES);else if(K.isLine){let Nn=q.linewidth;Nn===void 0&&(Nn=1),Ct.setLineWidth(Nn*Le()),K.isLineSegments?We.setMode(G.LINES):K.isLineLoop?We.setMode(G.LINE_LOOP):We.setMode(G.LINE_STRIP)}else K.isPoints?We.setMode(G.POINTS):K.isSprite&&We.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))We.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Nn=K._multiDrawStarts,Wt=K._multiDrawCounts,Zn=K._multiDrawCount,Fe=Ft?T.get(Ft).bytesPerElement:1,er=jt.get(q).currentProgram.getUniforms();for(let kn=0;kn<Zn;kn++)er.setValue(G,"_gl_DrawID",kn),We.render(Nn[kn]/Fe,Wt[kn])}else if(K.isInstancedMesh)We.renderInstances(Vt,pn,K.count);else if(et.isInstancedBufferGeometry){let Nn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wt=Math.min(et.instanceCount,Nn);We.renderInstances(Vt,pn,Wt)}else We.render(Vt,pn)};function sd(E,H,et,q){F!==null&&E.isNodeMaterial&&F.setObject(q,E),gt===!0&&ht.setState(E,et,!1),E.transparent===!0&&E.side===An&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,Co(E,H,q),E.side=zs,E.needsUpdate=!0,Co(E,H,q),E.side=An):Co(E,H,q)}this.compile=function(E,H,et=null){et===null&&(et=E),F!==null&&F.renderStart(E,H,et),M=at.get(et),M.init(H),w.push(M),et.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==et&&E.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Dt=this.localClippingEnabled,gt=ht.init(this.clippingPlanes,Dt),gt===!0&&ht.setGlobalState(this.clippingPlanes,H),F!==null&&Tt.render(M.state.shadowsArray,et,H);let q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let It=K.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let At=It[Ht];sd(At,et,H,K),q.add(At)}else sd(It,et,H,K),q.add(It)}),M=w.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(E,H,et=null){let q=this.compile(E,H,et);return new Promise(K=>{function It(){if(q.forEach(function(Ht){let Ft=jt.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&q.delete(Ht)}),q.size===0){K(E);return}setTimeout(It,10)}ve.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let y0=null;function F1(E){y0&&y0(E)}function rd(){tr.stop()}function od(){tr.start()}let tr=new um;tr.setAnimationLoop(F1),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(E){y0=E,bt.setAnimationLoop(E),E===null?tr.stop():tr.start()},bt.addEventListener("sessionstart",rd),bt.addEventListener("sessionend",od),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,H);let et=bt.enabled===!0&&bt.isPresenting===!0,q=R!==null&&(lt===null||et)&&R.begin(A,lt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(H),H=bt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,H,lt),M=at.get(E,w.length),M.init(H),M.state.textureUnits=re.getTextureUnits(),w.push(M),Rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?vt.setFromArrayCamera(H):J.setFromProjectionMatrix(Rt,vi,H.reversedDepth),Dt=this.localClippingEnabled,gt=ht.init(this.clippingPlanes,Dt),S=Pt.get(E,b.length),S.init(),b.push(S),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&v0(Ht,H,-1/0,A.sortObjects)}v0(E,H,0,A.sortObjects),S.finish(),F!==null&&F.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(X,it),me=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,me&&B.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ht.beginShadows();let K=M.state.shadowsArray;if(Tt.render(K,E,H),gt===!0&&ht.endShadows(),(q&&R.hasRenderPass())===!1){let Ht=S.opaque,At=S.transmissive;if(M.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(At.length>0)for(let qt=0,he=Ft.length;qt<he;qt++){let Me=Ft[qt];ld(Ht,At,E,Me)}me&&B.render(E);for(let qt=0,he=Ft.length;qt<he;qt++){let Me=Ft[qt];ad(S,E,Me,Me.viewport)}}else At.length>0&&ld(Ht,At,E,H),me&&B.render(E),ad(S,E,H)}lt!==null&&W===0&&(re.updateMultisampleRenderTarget(lt),re.updateRenderTargetMipmap(lt)),q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,H),wt.resetDefaultState(),tt=-1,ot=null,w.pop(),w.length>0?(M=w[w.length-1],re.setTextureUnits(M.state.textureUnits),gt===!0&&ht.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,F!==null&&F.renderEnd()};function v0(E,H,et,q){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ht=H.isArrayCamera?vt:J;if(!E.frustumCulled||E.intersectsFrustum(Ht)){q&&Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let At=_t.update(E),Ft=E.material;Ft.visible&&S.push(E,At,Ft,et,Xt.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let Ht=H.isArrayCamera?vt:J;if(!E.frustumCulled||E.intersectsFrustum(Ht)){let At=_t.update(E),Ft=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xt.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Xt.copy(At.boundingSphere.center)),Xt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ft)){let qt=At.groups;for(let he=0,Me=qt.length;he<Me;he++){let Vt=qt[he],Se=Ft[Vt.materialIndex];Se&&Se.visible&&S.push(E,At,Se,et,Xt.z,Vt,H)}}else Ft.visible&&S.push(E,At,Ft,et,Xt.z,null,H)}}}let It=E.children;for(let Ht=0,At=It.length;Ht<At;Ht++)v0(It[Ht],H,et,q)}function ad(E,H,et,q){let{opaque:K,transmissive:It,transparent:Ht}=E;M.setupLightsView(et),gt===!0&&ht.setGlobalState(A.clippingPlanes,et),q&&Ct.viewport(ct.copy(q)),K.length>0&&ll(K,H,et),It.length>0&&ll(It,H,et),Ht.length>0&&ll(Ht,H,et),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ld(E,H,et,q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Vt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new je(1,1,{generateMipmaps:!0,type:Vt?Si:hn,minFilter:Mi,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let It=M.state.transmissionRenderTarget[q.id],Ht=q.viewport||ct;It.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),Ft=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(U),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),me&&B.render(et);let he=A.toneMapping;A.toneMapping=qi;let Me=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),gt===!0&&ht.setGlobalState(A.clippingPlanes,q),ll(E,et,q),re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Se=0,pn=H.length;Se<pn;Se++){let qe=H[Se],{object:We,geometry:Nn,material:Wt,group:Zn}=qe;if(Wt.side===An&&We.layers.test(q.layers)){let Fe=Wt.side;Wt.side=gn,Wt.needsUpdate=!0,cd(We,et,q,Nn,Wt,Zn),Wt.side=Fe,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It))}A.setRenderTarget(At,Ft,qt),A.setClearColor(U,nt),Me!==void 0&&(q.viewport=Me),A.toneMapping=he}function ll(E,H,et){let q=H.isScene===!0?H.overrideMaterial:null;for(let K=0,It=E.length;K<It;K++){let Ht=E[K],{object:At,geometry:Ft,group:qt}=Ht,he=Ht.material;he.allowOverride===!0&&q!==null&&(he=q),At.layers.test(et.layers)&&cd(At,H,et,Ft,he,qt)}}function cd(E,H,et,q,K,It){F!==null&&K.isNodeMaterial&&F.setObject(E,K),E.onBeforeRender(A,H,et,q,K,It),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(A,H,et,q,E,It),K.transparent===!0&&K.side===An&&K.forceSinglePass===!1?(K.side=gn,K.needsUpdate=!0,A.renderBufferDirect(et,H,q,K,E,It),K.side=zs,K.needsUpdate=!0,A.renderBufferDirect(et,H,q,K,E,It),K.side=An):A.renderBufferDirect(et,H,q,K,E,It),E.onAfterRender(A,H,et,q,K,It)}function hd(E){let H=0;for(let et of E)et.texture!==null&&H++;return H}function Co(E,H,et){H.isScene!==!0&&(H=fe);let q=jt.get(E),K=M.state.lights,It=M.state.shadowsArray,Ht=K.state.version,At=ft.getParameters(E,K.state,It,H,et,M.state.lightProbeGridArray),Ft=ft.getProgramCacheKey(At),qt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let he=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,he),q.envMapRotation=q.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",ze),qt=new Map,q.programs=qt,q.programVariants=new Map);let Me=qt.get(Ft);if(Me!==void 0){if(q.currentProgram===Me&&q.lightsStateVersion===Ht)return fd(E,At),Me}else At.uniforms=ft.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,et,At),E.onBeforeCompile(At,A),Me=ft.acquireProgram(At,Ft),qt.set(Ft,Me),q.uniforms=At.uniforms;let Vt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=ht.uniform),fd(E,At),q.needsLights=z1(E),q.lightsStateVersion=Ht,q.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.lightProbe.value=K.state.probe,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=hd(M.state.lightProbeGridArray),q.currentProgram=Me,q.uniformsList=null,Me}function U1(E,H,et,q,K){let It=jt.get(E),Ht=It.currentProgram.id+","+q+","+K,At=It.programVariants.get(Ht);return At===void 0?(At=Co(E,H,et),It.programVariants.set(Ht,At)):(It.currentProgram=At,It.uniformsList=null,It.outputColorSpace=q,It.toneMapping=K),At}function ud(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=lo.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function fd(E,H){let et=jt.get(E);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function O1(E,H,et,q,K){H.isScene!==!0&&(H=fe),re.resetTextureUnits();let It=H.fog,Ht=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,At=lt===null?A.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:we.workingColorSpace,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,qt=C.get(q.envMap||Ht,Ft),he=q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Me=!!et.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!et.morphAttributes.position,Se=!!et.morphAttributes.normal,pn=!!et.morphAttributes.color,qe=qi;q.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(qe=A.toneMapping);let We=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Nn=We!==void 0?We.length:0,Wt=jt.get(q),Zn=M.state.lights;if(gt===!0&&(Dt===!0||E!==ot)){let en=E===ot&&q.id===tt;ht.setState(q,E,en)}let Fe=!1,er=!1;q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Zn.state.version||K.isBatchedMesh&&Wt.batching===!1||!K.isBatchedMesh&&Wt.batching===!0||K.isBatchedMesh&&Wt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Wt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Wt.instancing===!1||!K.isInstancedMesh&&Wt.instancing===!0||K.isSkinnedMesh&&Wt.skinning===!1||!K.isSkinnedMesh&&Wt.skinning===!0||K.isInstancedMesh&&Wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Wt.instancingMorph===!1&&K.morphTexture!==null||Wt.envMap!==qt||q.fog===!0&&Wt.fog!==It||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==he||Wt.vertexTangents!==Me||Wt.morphTargets!==Vt||Wt.morphNormals!==Se||Wt.morphColors!==pn||Wt.morphTargetsCount!==Nn||Wt.numLightProbeGrids!==hd(M.state.lightProbeGridArray)?Fe=!0:(Wt.outputColorSpace!==At||Wt.toneMapping!==qe)&&(er=!0):(Fe=!0,Wt.__version=q.version);let kn=Wt.currentProgram;(Fe===!0||er===!0)&&(kn=er===!0?U1(q,H,K,At,qe):Co(q,H,K),F&&q.isNodeMaterial&&F.onUpdateProgram(q,kn,Wt));let cl=!1,Ts=!1,nr=!1,Pe=kn.getUniforms(),Pn=Wt.uniforms;if(Ct.useProgram(kn.program)&&(cl=!0,Ts=!0,nr=!0),q.id!==tt&&(tt=q.id,Ts=!0),cl||ot!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(G,"projectionMatrix",E.projectionMatrix),Pe.setValue(G,"viewMatrix",E.matrixWorldInverse);let Mn=Pe.map.cameraPosition;Mn!==void 0&&Mn.setValue(G,oe.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&Pe.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pe.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),ot!==E&&(ot=E,Ts=!0,nr=!0)}if(Wt.needsLights&&(Zn.state.sunShadowMap.length>0&&Pe.setValue(G,"sunShadowMap",Zn.state.sunShadowMap,re),Zn.state.directionalShadowMap.length>0&&Pe.setValue(G,"directionalShadowMap",Zn.state.directionalShadowMap,re),Zn.state.spotShadowMap.length>0&&Pe.setValue(G,"spotShadowMap",Zn.state.spotShadowMap,re),Zn.state.pointShadowMap.length>0&&Pe.setValue(G,"pointShadowMap",Zn.state.pointShadowMap,re)),K.isSkinnedMesh){Pe.setOptional(G,K,"bindMatrix"),Pe.setOptional(G,K,"bindMatrixInverse");let en=K.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Pe.setValue(G,"boneTexture",en.boneTexture,re))}K.isBatchedMesh&&(Pe.setOptional(G,K,"batchingTexture"),Pe.setValue(G,"batchingTexture",K._matricesTexture,re),Pe.setOptional(G,K,"batchingIdTexture"),Pe.setValue(G,"batchingIdTexture",K._indirectTexture,re),Pe.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(G,"batchingColorTexture",K._colorsTexture,re));let Pi=et.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ut.update(K,et,kn),(Ts||Wt.receiveShadow!==K.receiveShadow)&&(Wt.receiveShadow=K.receiveShadow,Pe.setValue(G,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(Pn.envMapIntensity.value=H.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=iM()),Ts){if(Pe.setValue(G,"toneMappingExposure",A.toneMappingExposure),Wt.needsLights&&B1(Pn,nr),It&&q.fog===!0&&St.refreshFogUniforms(Pn,It),St.refreshMaterialUniforms(Pn,q,D,dt,M.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let en=v,Mn=0;for(let es of M.state.lightProbeGridArray)es.texture!==null&&(en.textures[Mn]=es.texture,en.min[Mn]=es.boundingBox.min,en.max[Mn]=es.boundingBox.max,en.resolution[Mn]=es.resolution,Mn++);for(let es in en)en[es].length=Mn;Pn.probesSH.value=en.textures,Pn.probesMin.value=en.min,Pn.probesMax.value=en.max,Pn.probesResolution.value=en.resolution}lo.upload(G,ud(Wt),Pn,re)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(lo.upload(G,ud(Wt),Pn,re),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pe.setValue(G,"center",K.center),Pe.setValue(G,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(G,"normalMatrix",K.normalMatrix),Pe.setValue(G,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let en=q.uniformsGroups;for(let Mn=0,es=en.length;Mn<es;Mn++){let pd=en[Mn];Yt.update(pd,kn),Yt.bind(pd,kn)}}return kn}function B1(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function z1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(E,H,et){let q=jt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),jt.get(E.texture).__webglTexture=H,jt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:et,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let et=jt.get(E);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,et=0){lt=E,$=H,W=et;let q=null,K=!1,It=!1;if(E){let At=jt.get(E);if(At.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),ct.copy(E.viewport),P.copy(E.scissor),Z=E.scissorTest,Ct.viewport(ct),Ct.scissor(P),Ct.setScissorTest(Z),tt=-1;return}else if(At.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(At.__hasExternalTextures)re.rebindTextures(E,jt.get(E.texture).__webglTexture,jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let he=E.depthTexture;if(At.__boundDepthTexture!==he){if(he!==null&&jt.has(he)&&(E.width!==he.image.width||E.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let qt=jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?q=qt[H][et]:q=qt[H],K=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?q=jt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[et]:q=qt,ct.copy(E.viewport),P.copy(E.scissor),Z=E.scissorTest}else ct.copy(st).multiplyScalar(D).floor(),P.copy(yt).multiplyScalar(D).floor(),Z=xt;if(et!==0&&(q=O),Ct.bindFramebuffer(G.FRAMEBUFFER,q)&&Ct.drawBuffers(E,q),Ct.viewport(ct),Ct.scissor(P),Ct.setScissorTest(Z),K){let At=jt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,et)}else if(It){let At=H;for(let Ft=0;Ft<E.textures.length;Ft++){let qt=jt.get(E.textures[Ft]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,et,At)}}else if(E!==null&&et!==0){let At=jt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,et)}tt=-1};function dd(E){let H=jt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Ve.textureFormatReadable(E.format),H.__typeReadable=Ve.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,et,q,K,It,Ht,At=0){if(!(E&&E.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){Ct.bindFramebuffer(G.FRAMEBUFFER,Ft);try{let qt=E.textures[At],he=qt.format,Me=qt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Vt=dd(qt);if(Vt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-q&&et>=0&&et<=E.height-K&&G.readPixels(H,et,q,K,Mt.convert(he),Mt.convert(Me),It)}finally{let qt=lt!==null?jt.get(lt).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,H,et,q,K,It,Ht,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(H>=0&&H<=E.width-q&&et>=0&&et<=E.height-K){Ct.bindFramebuffer(G.FRAMEBUFFER,Ft);let qt=E.textures[At],he=qt.format,Me=qt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Vt=dd(qt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Se),G.bufferData(G.PIXEL_PACK_BUFFER,It.byteLength,G.STREAM_READ),G.readPixels(H,et,q,K,Mt.convert(he),Mt.convert(Me),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let pn=lt!==null?jt.get(lt).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,pn);let qe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lp(G,qe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Se),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,It),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Se),G.deleteSync(qe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,et=0){let q=Math.pow(2,-et),K=Math.floor(E.image.width*q),It=Math.floor(E.image.height*q),Ht=H!==null?H.x:0,At=H!==null?H.y:0;re.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Ht,At,K,It),Ct.unbindTexture()},this.copyTextureToTexture=function(E,H,et=null,q=null,K=0,It=0){let Ht,At,Ft,qt,he,Me,Vt,Se,pn,qe=E.isCompressedTexture?E.mipmaps[It]:E.image;if(et!==null)Ht=et.max.x-et.min.x,At=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,qt=et.min.x,he=et.min.y,Me=et.isBox3?et.min.z:0;else{let Pe=Math.pow(2,-K);Ht=Math.floor(qe.width*Pe),At=Math.floor(qe.height*Pe),E.isDataArrayTexture?Ft=qe.depth:E.isData3DTexture?Ft=Math.floor(qe.depth*Pe):Ft=1,qt=0,he=0,Me=0}q!==null?(Vt=q.x,Se=q.y,pn=q.z):(Vt=0,Se=0,pn=0);let We=Mt.convert(H.format),Nn=Mt.convert(H.type),Wt;H.isData3DTexture?(re.setTexture3D(H,0),Wt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(re.setTexture2DArray(H,0),Wt=G.TEXTURE_2D_ARRAY):(re.setTexture2D(H,0),Wt=G.TEXTURE_2D),Ct.activeTexture(G.TEXTURE0),Ct.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Ct.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ct.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Zn=Ct.getParameter(G.UNPACK_ROW_LENGTH),Fe=Ct.getParameter(G.UNPACK_IMAGE_HEIGHT),er=Ct.getParameter(G.UNPACK_SKIP_PIXELS),kn=Ct.getParameter(G.UNPACK_SKIP_ROWS),cl=Ct.getParameter(G.UNPACK_SKIP_IMAGES);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,qe.width),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qe.height),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,qt),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,he),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,Me);let Ts=E.isDataArrayTexture||E.isData3DTexture,nr=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Pe=jt.get(E),Pn=jt.get(H),Pi=jt.get(Pe.__renderTarget),en=jt.get(Pn.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Mn=0;Mn<Ft;Mn++)Ts&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(E).__webglTexture,K,Me+Mn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(H).__webglTexture,It,pn+Mn)),G.blitFramebuffer(qt,he,qt+Ht,he+At,Vt,Se,Vt+Ht,Se+At,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||jt.has(E)){let Pe=jt.get(E),Pn=jt.get(H);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,I),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let Pi=0;Pi<Ft;Pi++)Ts?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.__webglTexture,K,Me+Pi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,K),nr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pn.__webglTexture,It,pn+Pi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pn.__webglTexture,It),K!==0?G.blitFramebuffer(qt,he,qt+Ht,he+At,Vt,Se,Vt+Ht,Se+At,G.COLOR_BUFFER_BIT,G.NEAREST):nr?G.copyTexSubImage3D(Wt,It,Vt,Se,pn+Pi,qt,he,Ht,At):G.copyTexSubImage2D(Wt,It,Vt,Se,qt,he,Ht,At);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else nr?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Wt,It,Vt,Se,pn,Ht,At,Ft,We,Nn,qe.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,It,Vt,Se,pn,Ht,At,Ft,We,qe.data):G.texSubImage3D(Wt,It,Vt,Se,pn,Ht,At,Ft,We,Nn,qe):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,It,Vt,Se,Ht,At,We,Nn,qe.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,It,Vt,Se,qe.width,qe.height,We,qe.data):G.texSubImage2D(G.TEXTURE_2D,It,Vt,Se,Ht,At,We,Nn,qe);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,Zn),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,er),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,kn),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,cl),It===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),Ct.unbindTexture()},this.initRenderTarget=function(E){jt.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){$=0,W=0,lt=null,Ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var di=new Set,Ee={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Hn=new Set,Ku=null,Mm=()=>{};function Sm(i){Mm=i}function wm(i){Ku=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),di.has(t.code)||Hn.add(t.code),di.add(t.code),Mm(t))}),addEventListener("keyup",t=>di.delete(t.code)),addEventListener("blur",()=>{di.clear(),Ee.down=Ee.right=!1}),addEventListener("mousemove",t=>{Ee.locked&&(Ee.dx+=t.movementX,Ee.dy+=t.movementY)}),addEventListener("mousedown",t=>{Ee.locked&&(t.button===0&&(Ee.down=!0,Ee.pressed=!0),t.button===2&&(Ee.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(Ee.down=!1),t.button===2&&(Ee.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{Ee.locked=document.pointerLockElement===Ku,Ee.locked||(Ee.down=Ee.right=!1)})}function Ju(){try{let i=Ku.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function ju(){document.pointerLockElement&&document.exitPointerLock()}function Tm(){Ee.dx=Ee.dy=0,Ee.pressed=!1,Hn.clear()}var ms=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Lt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u666E\u901A\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0,pen:1},a9ap:{name:"9mm \u7A7F\u7532\u5F39",short:"9AP",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:45,price:80,rarity:1,pen:3,dmgK:.9},a556:{name:"5.56 \u666E\u901A\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1,pen:3},a556ap:{name:"5.56 \u7A7F\u7532\u5F39",short:"5.56AP",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:95,price:170,rarity:3,pen:5,dmgK:.92},a12:{name:"12 \u53F7\u9E7F\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0,pen:1},a12slug:{name:"12 \u53F7\u72EC\u5934\u5F39",short:"\u72EC\u5934\u5F39",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:90,price:160,rarity:2,pen:3,slug:!0},a762:{name:"7.62 \u666E\u901A\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2,pen:4},a762ap:{name:"7.62 \u7A7F\u7532\u5F39",short:"7.62AP",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:190,price:330,rarity:3,pen:6,dmgK:.95},helm1:{name:"\u9632\u66B4\u5934\u76D4",short:"\u9632\u66B4\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:3e3,price:5500,rarity:0,armor:{cls:2,dur:25}},helm2:{name:"\u6218\u672F\u5934\u76D4",short:"\u6218\u672F\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:11e3,price:19e3,rarity:2,armor:{cls:4,dur:40}},helm3:{name:"\u91CD\u578B\u9632\u5F39\u5934\u76D4",short:"\u91CD\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:26e3,price:45e3,rarity:3,armor:{cls:5,dur:55}},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100}},vest4:{name:"\u91CD\u578B\u7A81\u51FB\u7532",short:"\u7A81\u51FB\u7532",type:"armor",slot:"armor",w:3,h:3,value:64e3,price:108e3,rarity:4,armor:{cls:6,dur:110}},rig1:{name:"\u7B80\u6613\u80F8\u6302",short:"\u7B80\u6613\u6302",type:"rig",slot:"rig",w:2,h:2,value:1200,price:2e3,rarity:0,grid:[3,1],only:["ammo","med"]},rig2:{name:"\u6218\u672F\u80F8\u6302",short:"\u6218\u672F\u6302",type:"rig",slot:"rig",w:2,h:2,value:6e3,price:1e4,rarity:1,grid:[4,2],only:["ammo","med"]},rig3:{name:"\u7A81\u51FB\u80F8\u6302",short:"\u7A81\u51FB\u6302",type:"rig",slot:"rig",w:3,h:2,value:14e3,price:24e3,rarity:2,grid:[5,2],only:["ammo","med"]},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},sup9:{name:"9mm \u6D88\u97F3\u5668",short:"9mm\u6D88\u97F3",type:"mod",w:2,h:1,value:6e3,price:11e3,rarity:2,mod:{kind:"muzzle",fits:["p9","vesper"],noise:.45,recoil:.92,ads:1.04,len:.13,r:.0135}},supR:{name:"\u6B65\u67AA\u6D88\u97F3\u5668",short:"\u6B65\u67AA\u6D88\u97F3",type:"mod",w:2,h:1,value:12e3,price:21e3,rarity:3,mod:{kind:"muzzle",fits:["halcyon","marrow"],noise:.5,recoil:.9,ads:1.06,len:.16,r:.0165}},comp:{name:"\u67AA\u53E3\u5236\u9000\u5668",short:"\u5236\u9000\u5668",type:"mod",w:1,h:1,value:3e3,price:5500,rarity:1,mod:{kind:"muzzle",fits:["vesper","halcyon","marrow","breaker"],recoil:.8,noise:1.15,len:.05,r:.0115}},vgrip:{name:"\u5782\u76F4\u63E1\u628A",short:"\u5782\u76F4\u63E1\u628A",type:"mod",w:1,h:1,value:2500,price:4500,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.86,ads:1.03}},agrip:{name:"\u659C\u89D2\u63E1\u628A",short:"\u659C\u89D2\u63E1\u628A",type:"mod",w:1,h:1,value:2800,price:5e3,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.94,ads:.9}},mag9x:{name:"9mm \u6269\u5BB9\u5F39\u5323",short:"9mm\u6269\u5BB9",type:"mod",w:1,h:2,value:4500,price:8e3,rarity:2,mod:{kind:"mag",fits:["p9","vesper"],magK:1.5,ads:1.04,reload:1.1}},drum556:{name:"5.56 60 \u53D1\u56DB\u6392\u5F39\u5323",short:"60\u53D1\u5F39\u5323",type:"mod",w:2,h:2,value:14e3,price:24e3,rarity:3,mod:{kind:"mag",fits:["halcyon"],magK:2,ads:1.12,reload:1.3}},mag762x:{name:"7.62 20 \u53D1\u5F39\u5323",short:"20\u53D1\u5F39\u5323",type:"mod",w:1,h:2,value:7e3,price:12e3,rarity:2,mod:{kind:"mag",fits:["marrow"],magK:2,ads:1.06,reload:1.1}},stockT:{name:"\u6218\u672F\u67AA\u6258",short:"\u6218\u672F\u6258",type:"mod",w:2,h:1,value:5e3,price:9e3,rarity:2,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:.84,ads:1.05}},stockL:{name:"\u8F7B\u91CF\u5316\u67AA\u6258",short:"\u8F7B\u91CF\u6258",type:"mod",w:2,h:1,value:3500,price:6500,rarity:1,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:1.04,ads:.86}},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},gs={solstice:{id:"solstice",name:"\u5965\u745E\u83B2\u9152\u5E97 \xB7 47F \u62CD\u5356\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u5E55\u7F51 \xB7 60F \u6570\u636E\u7A79\u9876",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},Gn={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},Em={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},Ia={body:.1,head:.16,pause:.08},Am=6,La={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,a9ap:6,a556ap:2.5,a12slug:5,a762ap:1.5,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,helm1:3,helm2:1,rig1:3,rig2:1.5,bag2:2,comp:2,vgrip:2,agrip:2,stockL:1.5,stockT:1,sup9:1,mag9x:1,supR:.4,drum556:.3}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},Rm={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},Cm={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,pen:1,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",helmet:"helm1",helmetChance:.5,pen:1,loot:{a9:30,a9ap:6,band:16,medkit:10,cash:10,watch:2,rig1:3,comp:1.5,vgrip:1.5},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",helmet:"helm2",helmetChance:.8,pen:3,loot:{a556:30,a556ap:8,medkit:14,ssd:8,goldbar:2,stim:6,rig2:3,stockT:1.5,supR:.8},color:5906196}},Pm=["p9","vesper","breaker","halcyon","marrow","a9","a9ap","a12","a12slug","a556","a556ap","a762","a762ap","helm1","helm2","helm3","vest1","vest2","vest3","vest4","rig1","rig2","rig3","bag1","bag2","bag3","sup9","supR","comp","vgrip","agrip","mag9x","drum556","mag762x","stockT","stockL","band","medkit","stim"],wi={passKeep:.85,blunt:.24,bluntStep:.05,bluntMin:.06,durPass:.2,durBlock:.3,worn:.55,headChance:.1,repairCost:.55,repairLoss:.12},Qu={dmgK:6.2,spreadK:.22},Da=1,Im=900,Lm=[2,2],Na=[2,1];var sM=Date.now()%1e6,rM=()=>"i"+(sM++).toString(36);function Je(i,t={}){let e=Lt[i];if(!e)throw new Error("unknown item "+i);let n={id:rM(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mods={},n.ammo=gh(Gn[e.weapon].caliber),n.mag=Gn[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur,n.max=e.armor.dur),Object.assign(n,t)}var be=i=>Lt[i.key],Zi=i=>i.rot?be(i).h:be(i).w,Ws=i=>i.rot?be(i).w:be(i).h;function Ti(i){let t=be(i),e=t.value;if(t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),t.type==="weapon"&&i.mods)for(let n of Object.values(i.mods))n&&Lt[n.key]&&(e+=Lt[n.key].value);return Math.round(e)}function Oi(i,t){return{w:i,h:t,items:[]}}var Dm={};function mh(i){return Dm[i]||(Dm[i]=Object.keys(Lt).filter(t=>Lt[t].type==="ammo"&&Lt[t].caliber===i))}function gh(i){return mh(i).reduce((t,e)=>!t||Lt[e].pen<Lt[t].pen?e:t,null)}function ka(i,t){let e=0;for(let n of i)for(let s of n.items)s.item.key===t&&(e+=s.item.qty);return e}function tf(i,t){let e=Gn[Lt[t.key].weapon].caliber;if(t.ammo&&Lt[t.ammo]&&ka(i,t.ammo)>0)return t.ammo;let n=null;for(let s of mh(e))ka(i,s)>0&&(!n||Lt[s].pen>Lt[n].pen)&&(n=s);return n}function Nm(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){if(r.item.key!==t)continue;let o=Math.min(e-n,r.item.qty);if(r.item.qty-=o,n+=o,r.item.qty<=0&&pi(s,r.item),n>=e)return n}return n}function Xs(i){let t=Lt[i.key],e=Gn[t.weapon],n={...e,noise:1,pen:1};for(let r of Object.values(i.mods||{})){if(!r||!Lt[r.key])continue;let o=Lt[r.key].mod;o.recoil&&(n.recoil*=o.recoil),o.ads&&(n.adsTime*=o.ads),o.noise&&(n.noise*=o.noise),o.reload&&(n.reload*=o.reload,n.reloadEmpty*=o.reload),o.magK&&(n.mag=Math.round(e.mag*o.magK))}let s=Lt[i.ammo]||Lt[gh(e.caliber)];return s&&(n.pen=s.pen,n.dmg=e.dmg*(s.dmgK||1),n.ammoName=s.short,s.slug&&(n.dmg=e.dmg*Qu.dmgK,n.pellets=1,n.spread=e.spread*Qu.spreadK)),n}function xh(i){let t=[],e=(n,s)=>`${s}${n<1?"-":"+"}${Math.round(Math.abs(1-n)*100)}%`;return i.recoil&&i.recoil!==1&&t.push(e(i.recoil,"\u540E\u5750")),i.ads&&i.ads!==1&&t.push(e(i.ads,"\u5F00\u955C\u65F6\u95F4")),i.magK&&t.push(`\u5F39\u5323\xD7${i.magK}`),i.noise&&i.noise!==1&&t.push(i.noise<1?"\u6D88\u97F3":"\u67AA\u58F0\u66F4\u54CD"),t.join(" \xB7 ")}function yh(i,t,e){if(!i||i.dur<=0)return t;let n=Lt[i.key].armor,s=i.max||n.dur,r=e>=n.cls||Math.random()<(1-i.dur/s)*wi.worn,o=r?t*wi.passKeep:t*Math.max(wi.bluntMin,wi.blunt-(n.cls-e-1)*wi.bluntStep);return i.dur=Math.max(0,i.dur-t*(r?wi.durPass:wi.durBlock)),o}function km(i){let t=Lt[i.key],e=i.max||t.armor.dur;if(i.dur>=e-.5)return null;let n=e-i.dur;return{cost:Math.max(100,Math.round(t.value*(n/t.armor.dur)*wi.repairCost)),newMax:Math.max(1,Math.round(e-n*wi.repairLoss))}}function Fa(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let o of i.items){if(o.item===r)continue;let a=Zi(o.item),l=Ws(o.item);if(n<o.x+a&&n+t>o.x&&s<o.y+l&&s+e>o.y)return!1}return!0}function Ua(i,t,e,n){i.items.push({item:t,x:e,y:n})}function pi(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function Fm(i,t){return i.items.find(e=>e.item===t)}function oM(i,t){for(let e of[t.rot,!t.rot]){let n=be(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let o=0;o<=i.h-r;o++)for(let a=0;a<=i.w-s;a++)if(Fa(i,s,r,a,o))return{x:a,y:o,rot:e}}return null}function pe(i,t){let e=be(t);if(i.only&&!i.only.includes(e.type))return!1;if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let o=Math.min(r,t.qty);if(s.item.qty+=o,t.qty-=o,t.qty<=0)return!0}let n=oM(i,t);return n?(t.rot=n.rot,Ua(i,t,n.x,n.y),!0):!1}function xs(i){return i.items.reduce((t,e)=>t+Ti(e.item),0)}function Um(i,t){let e=0;for(let n of i)for(let s of n.items){let r=be(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function Om(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function Bm(i,t=Math.random,e=0){let n=La[i],s=Oi(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let o=0;o<r;o++){let a=Om(n.table,t),l=Je(a);Lt[a].stack&&(l.qty=Math.max(1,Math.round(Lt[a].stack*(.25+t()*.5)))),Lt[a].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Lt[a].type==="armor"&&(l.max=l.dur),Lt[a].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),pe(s,l)}return s}function zm(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=Om(i,e),o=Je(r);Lt[r].stack&&(o.qty=Math.max(1,Math.round(Lt[r].stack*(.2+e()*.5)))),n.push(o)}return n}var Hm="gh-extract-save-v1",aM=10,ef=30;function nf(){return{primary:null,primary2:null,sidearm:null,helmet:null,armor:null,rig:null,backpack:null,pockets:Oi(...Na),secure:Oi(...Lm)}}var fo=["primary","primary2","sidearm","helmet","armor","rig","backpack"];function Rn(i){if(!i)return null;let t=Lt[i.key];return i.grid||(i.grid=Oi(...t.grid)),t.only&&(i.grid.only=t.only),i.grid}function Bi(i){return[Rn(i.rig),i.pockets,Rn(i.backpack)].filter(Boolean)}function lM(){let i={money:25e3,stash:Oi(aM,ef),loadout:nf(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=Je("p9"),i.loadout.backpack=Je("bag1"),i.loadout.rig=Je("rig1");let t=Je("a9");t.qty=45,pe(Rn(i.loadout.rig),t),pe(Rn(i.loadout.rig),Je("band")),pe(i.stash,Je("vesper"));let e=Je("a9");return pe(i.stash,e),pe(i.stash,Je("medkit")),i}var Mr=null;function Gm(){try{let i=localStorage.getItem(Hm);if(i)return Mr=JSON.parse(i),cM(Mr),Mr}catch{}return Mr||(Mr=lM()),Mr}function zi(i){Mr=i;try{localStorage.setItem(Hm,JSON.stringify(i))}catch{}}function cM(i){let t=r=>{r&&(r.items=r.items.filter(o=>Lt[o.item.key]))},e=i.loadout;t(i.stash),t(e.pockets),t(e.secure);for(let r of fo)e[r]===void 0&&(e[r]=null),e[r]&&!Lt[e[r].key]&&(e[r]=null);for(let r of["backpack","rig"])e[r]&&t(Rn(e[r]));i.stash.h<ef&&(i.stash.h=ef);let n=r=>{let o=Lt[r.key];if(o.type==="weapon"){let a=Gn[o.weapon].caliber;(!r.mods||typeof r.mods!="object")&&(r.mods={});for(let l of Object.keys(r.mods)){let c=r.mods[l];(!c||!Lt[c.key]||Lt[c.key].type!=="mod"||!Lt[c.key].mod.fits.includes(r.key))&&delete r.mods[l]}(!r.ammo||!Lt[r.ammo]||Lt[r.ammo].caliber!==a)&&(r.ammo=gh(a))}o.type==="armor"&&(r.max>0||(r.max=o.armor.dur),r.dur=Math.min(r.dur,r.max))},s=[i.stash,e.pockets,e.secure,Rn(e.backpack),Rn(e.rig)].filter(Boolean);for(let r of s)for(let o of r.items)if(n(o.item),o.item.grid)for(let a of o.item.grid.items)n(a.item);for(let r of fo)e[r]&&n(e[r]);if(e.pockets.w!==Na[0]||e.pockets.h!==Na[1]){let r=e.pockets.items.map(o=>o.item);e.pockets=Oi(...Na);for(let o of r)!pe(e.pockets,o)&&!(e.rig&&pe(Rn(e.rig),o))&&!(e.backpack&&pe(Rn(e.backpack),o))&&pe(i.stash,o)}}function Vm(i){let t=i.loadout;t.sidearm||(t.sidearm=Je("p9")),t.rig||(t.rig=Je("rig1"));let e=Je("a9");e.qty=30,pe(Rn(t.rig),e)||pe(t.pockets,e);let n=Je("band");pe(Rn(t.rig),n)||pe(t.pockets,n)}var Wm=(i,t)=>be(t).slot===(i==="primary2"?"primary":i);function hM(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var sf={lobby:{name:"\u62CD\u5356\u5927\u5385",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u6447\u7BEE\u4E2D\u5EAD",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u9759\u9ED8\u957F\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function vh(i,t="solstice"){for(let e=0;e<12;e++){let n=Xm(i+Math.imul(e,2654435769)|0,t);if(n)return n.seed=i,n}return Xm(1,t)}function Xm(i,t){let e=t==="matrix",n=hM(i),s=(P,Z)=>P+Math.floor(n()*(Z-P+1)),r=new Uint8Array(2116).fill(1),o=(P,Z)=>P<0||Z<0||P>=46||Z>=46?1:r[Z*46+P],a=(P,Z,U)=>{P>0&&Z>0&&P<45&&Z<45&&(r[Z*46+P]=U)},l=new Uint32Array(2116).fill(e?1713190:12297868),c=new Uint8Array(2116).fill(e?2:0),h=[];function d(P,Z,U,nt,pt){let dt=U>=14,D=nt>=14;if(pt>4||!dt&&!D||pt>2&&n()<.18){h.push({x:P,y:Z,w:U,h:nt});return}if(dt&&(!D||U>nt?!0:n()<.5)){let it=s(6,U-7);d(P,Z,it,nt,pt+1),d(P+it,Z,U-it,nt,pt+1)}else{let it=s(6,nt-7);d(P,Z,U,it,pt+1),d(P,Z+it,U,nt-it,pt+1)}}h.push({hall:!0}),d(1,1,15,16,1),d(29,1,16,16,1),d(1,17,44,28,0);let u=h.map((P,Z)=>{if(P.hall)return{id:Z,x:17,y:2,w:11,h:14,cx:22.5,cy:9,ceiling:e?6:9};let U=Math.max(4,P.w-s(2,3)),nt=Math.max(4,P.h-s(2,3)),pt=P.x+1+Math.floor(n()*Math.max(1,P.w-U-1)),dt=P.y+1+Math.floor(n()*Math.max(1,P.h-nt-1));return{id:Z,x:pt,y:dt,w:U,h:nt,cx:pt+U/2,cy:dt+nt/2}});for(let P of u)for(let Z=P.y;Z<P.y+P.h;Z++)for(let U=P.x;U<P.x+P.w;U++)a(U,Z,0);let f=(P,Z)=>{let U=Math.floor(P.cx),nt=Math.floor(P.cy),pt=Math.floor(Z.cx),dt=Math.floor(Z.cy),D=n()<.5,X=(it,st)=>{for(let yt=0;yt<2;yt++)for(let xt=0;xt<2;xt++)o(it+xt,st+yt)===1&&(a(it+xt,st+yt,0),l[(st+yt)*46+it+xt]=e?1713190:12297868,c[(st+yt)*46+it+xt]=2)};if(D){for(;U!==pt;)X(U,nt),U+=Math.sign(pt-U);for(;nt!==dt;)X(U,nt),nt+=Math.sign(dt-nt)}else{for(;nt!==dt;)X(U,nt),nt+=Math.sign(dt-nt);for(;U!==pt;)X(U,nt),U+=Math.sign(pt-U)}X(U,nt)};f(u[0],{cx:22,cy:20});let p=[...u].sort((P,Z)=>P.cx+P.cy*.7-(Z.cx+Z.cy*.7));for(let P=1;P<p.length;P++)f(p[P-1],p[P]);for(let P=0;P<3;P++){let Z=u[s(0,u.length-1)],U=u[s(0,u.length-1)];Z!==U&&f(Z,U)}let x=[...u];x[0].type=e?"dome":"lobby";let g=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],m=x.slice(1);m.sort((P,Z)=>P.w*P.h-Z.w*Z.h),m[0].type="vault";for(let P of m.slice(1))P.type=g.length>1&&n()<.7?g.splice(s(0,g.length-2),1)[0]:e?"bridge":"room";if(e){for(let P of["server","lab"])if(!u.some(Z=>Z.type===P)){let Z=m.slice().reverse().find(U=>!["server","lab","vault"].includes(U.type));Z&&(Z.type=P)}}let _={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let P of u){P.type||(P.type=e?"bridge":"room"),P.type==="vault"&&P!==m[0]&&(P.type=e?"server":"room"),P.name=e&&_[P.type]||sf[P.type].name;for(let Z=P.y;Z<P.y+P.h;Z++)for(let U=P.x;U<P.x+P.w;U++)l[Z*46+U]=sf[P.type].floor,c[Z*46+U]=sf[P.type].hard??(e?2:0)}let y=[],v=[],S=P=>{let Z=[];for(let U=P.y;U<P.y+P.h;U++)for(let nt=P.x;nt<P.x+P.w;nt++){if(o(nt,U)!==0)continue;let pt=o(nt,U-1)===1,dt=o(nt,U+1)===1,D=o(nt-1,U)===1,X=o(nt+1,U)===1;if(!(pt||dt||D||X))continue;let it=!1;for(let st=-1;st<=1;st++)for(let yt=-1;yt<=1;yt++){let xt=nt+yt,J=U+st;(xt<P.x||J<P.y||xt>=P.x+P.w||J>=P.y+P.h)&&o(xt,J)===0&&(it=!0)}it||Z.push({x:nt,y:U,face:pt?0:dt?2:D?3:1})}return Z},M=P=>P.length?P.splice(s(0,P.length-1),1)[0]:null,b=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},w=e?{dome:["pillar","plinth","bench","serverbank","coolpod"],server:["serverbank","coolpod","coolpod","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["robotarm","robotarm","coolpod","locker"],gallery:["plinth","plinth","bench"],office:["desk","serverbank","robotarm"],security:["desk","locker"],vault:["pillar","plinth","serverbank","coolpod"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]},R=(P,Z,U,nt=0,pt=!1)=>{o(P,Z)===0&&(a(P,Z,pt?2:3),y.push({x:P,y:Z,kind:U,face:nt,tall:pt}))};for(let P of u){let Z=S(P).filter(dt=>P.type!=="lobby"||dt.y>P.y+1&&dt.x!==P.x),U=Math.min(b[P.type].length,1+Math.floor(P.w*P.h/22));for(let dt=0;dt<U;dt++){let D=M(Z);if(!D)break;a(D.x,D.y,3),v.push({x:D.x,y:D.y,face:D.face,kind:b[P.type][dt%b[P.type].length],room:P.id})}let nt=Math.floor(P.cx);if(P.type==="dome"){R(nt,Math.floor(P.cy),"holo");for(let dt of Z)(dt.x===P.x||dt.x===P.x+P.w-1)&&dt.y%3!==0&&R(dt.x,dt.y,"serverbank",dt.face,!0);continue}if(P.type==="lobby"){R(nt,P.y+1,"rostrum");for(let dt=-2;dt<=2;dt++)R(nt+dt,P.y,"stage");for(let dt of[-1,1]){let D=nt+dt*Math.floor((P.w-2)/2);for(let X of[1,5,9,12])R(D,P.y+X,"column",0,!0);for(let X=4;X<P.h-2;X++)R(nt+dt,P.y+X,"velvet"),Math.abs(D-nt)>2&&R(nt+dt*2,P.y+X,"velvet");for(let X of[3,7,11])R(D,P.y+X,"antique",dt<0?3:1)}continue}if(["vault","office","suite"].includes(P.type)){let dt=M(Z);dt&&R(dt.x,dt.y,"strongbox",dt.face,!0)}let pt=Math.max(["lab","server"].includes(P.type)?3:0,Math.floor(P.w*P.h/16));for(let dt=0;dt<pt;dt++){let D=dt===0&&P.type==="lab"?"robotarm":P.type==="server"&&dt<3?"coolpod":w[P.type][s(0,w[P.type].length-1)],X=D==="pillar"||D==="shelf"||D==="locker"||D==="serverbank"||D==="coolpod",it;if(D==="pillar"||D==="plinth"||D==="table"||D==="sofa"||D==="stool"||D==="planter"||D==="holo"){let st=s(P.x+1,P.x+P.w-2),yt=s(P.y+1,P.y+P.h-2);if(o(st,yt)!==0)continue;it={x:st,y:yt,face:s(0,3)}}else it=M(Z);it&&(a(it.x,it.y,X?2:3),y.push({x:it.x,y:it.y,face:it.face,kind:D,tall:X}))}}if(!e){let P=[];for(let Z=2;Z<44;Z++)for(let U=2;U<44;U++){if(o(U,Z)||u.some(D=>U>=D.x&&U<D.x+D.w&&Z>=D.y&&Z<D.y+D.h))continue;let nt=o(U-1,Z)===1,pt=o(U,Z-1)===1;if(nt===pt||P.some(D=>Math.hypot(D.x-U,D.y-Z)<7))continue;[-1,0,1].every(D=>[0,1].every(X=>o(U+(nt?X:D),Z+(nt?D:X))===0))&&(R(U,Z,"barrier",nt?0:1),P.push({x:U,y:Z}))}}if(!uM(r,y,v)||(e?["holo","robotarm","coolpod"]:["rostrum","column","strongbox","barrier","antique","velvet"]).some(P=>!y.some(Z=>Z.kind===P)))return null;let N=e?["\u6545\u969C\u88C2\u9699\u4E00","\u6545\u969C\u88C2\u9699\u4E8C","\u6545\u969C\u88C2\u9699\u4E09","\u6545\u969C\u88C2\u9699\u56DB"]:["\u98DE\u8247\u6CCA\u4F4D\u4E00","\u98DE\u8247\u6CCA\u4F4D\u4E8C","\u98DE\u8247\u6CCA\u4F4D\u4E09","\u98DE\u8247\u6CCA\u4F4D\u56DB"],F=[];for(let P=1;P<45;P++)for(let Z=1;Z<45;Z++)o(Z,P)===0&&F.push({x:Z,y:P});let O=P=>Math.min(P.x,P.y,45-P.x,45-P.y),I=F.filter(P=>O(P)<7&&o(P.x+1,P.y)===0&&o(P.x,P.y+1)===0&&o(P.x+1,P.y+1)===0),V=I.filter(P=>P.x+1<x[0].x||P.y+1<x[0].y||P.x>=x[0].x+x[0].w||P.y>=x[0].y+x[0].h);V.length>=12&&(I=V);let $=e?[]:I.filter(P=>{for(let[Z,U]of[[0,1],[-1,0],[0,-1],[1,0]]){let nt=P.x+(Z>0?2:Z),pt=P.y+(U>0?2:U),dt=!0;for(let D=0;D<46&&dt;D++)for(let X=0;X<2;X++)o(nt+Z*D+X*Math.abs(U),pt+U*D+X*Math.abs(Z))!==1&&(dt=!1);if(dt)return P.dockYaw=Math.atan2(Z,U),!0}return!1});!e&&$.length>=8&&(I=$);let W=[];for(let P=0;P<4&&I.length;P++){let Z=null,U=-1;for(let nt=0;nt<60;nt++){let pt=I[s(0,I.length-1)],dt=99;for(let D of W)dt=Math.min(dt,Math.hypot(D.x-pt.x,D.y-pt.y));dt>U&&(U=dt,Z=pt)}W.push({x:Z.x+1,y:Z.y+1,name:N[P],active:!0,dockYaw:Z.dockYaw})}let lt=[...W].sort(()=>n()-.5).slice(0,Math.max(0,W.length-2));for(let P of lt)P.active=!1;if(!e){for(let P of W)if(P.active)for(let Z=P.y-2;Z<P.y+2;Z++)for(let U=P.x-2;U<P.x+2;U++)l[Z*46+U]=16772818,c[Z*46+U]=2}let tt=W.filter(P=>P.active),ot=null,ct=-1;for(let P=0;P<200;P++){let Z=F[s(0,F.length-1)],U=99;for(let nt of tt)U=Math.min(U,Math.hypot(nt.x-Z.x,nt.y-Z.y));U>ct&&o(Z.x,Z.y)===0&&(ct=U,ot=Z)}return{seed:i,theme:t,g:r,at:o,floorCol:l,floorHard:c,rooms:u,props:y,containers:v,extracts:W,spawn:ot,floorCells:F,rng:n}}function uM(i,t,e){let n=new Uint8Array(2116),s=-1;for(let o=0;o<2116;o++)if(i[o]===0){s=o;break}let r=()=>{let o=0;for(let a=0;a<2116;a++)i[a]===0&&o++;return o};for(let o=0;o<6;o++){n.fill(0);let a=[s];n[s]=1;let l=1;for(;a.length;){let h=a.pop(),d=h%46,u=h/46|0;for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=(u+p)*46+d+f;!n[x]&&i[x]===0&&(n[x]=1,l++,a.push(x))}}if(l===r())return!0;let c=!1;for(let h=t.length-1;h>=0;h--){let d=t[h],u=d.y*46+d.x,f=!1,p=!1;for(let[x,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=(d.y+g)*46+d.x+x;i[m]===0&&(n[m]?f=!0:p=!0)}f&&p&&(i[u]=0,t.splice(h,1),c=!0)}if(!c)for(let h=e.length-1;h>=0;h--){let d=e[h],u=d.y*46+d.x,f=!1,p=!1;for(let[x,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=(d.y+g)*46+d.x+x;i[m]===0&&(n[m]?f=!0:p=!0)}f&&p&&(i[u]=0,e.splice(h,1),c=!0)}if(!c)return!1}}var mi=i=>i!==0;function fM(i,t,e,n,s,r,o,a){let l=-1/0,c=1/0;for(let[h,d,u,f]of[[i,e,s,o],[t,n,r,a]]){if(Math.abs(d)<1e-9){if(h<u||h>f)return-1;continue}let p=(u-h)/d,x=(f-h)/d;if(p>x&&([p,x]=[x,p]),l=Math.max(l,p),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function rf(i,t,e,n,s,r){let o=Math.floor(t/2),a=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,h=Math.abs(2/(n||1e-9)),d=Math.abs(2/(s||1e-9)),u=(n>0?(o+1)*2-t:t-o*2)/Math.abs(n||1e-9),f=(s>0?(a+1)*2-e:e-a*2)/Math.abs(s||1e-9),p=0,x=r,g=(m,_)=>{let y=i.colGrid&&m>=0&&_>=0&&m<46&&_<46?i.colGrid[_*46+m]:null;if(y)for(let v of y){if(!v.tall)continue;let S=fM(t,e,n,s,v.x0,v.z0,v.x1,v.z1);S>=0&&S<x&&(x=S)}};for(i.at(o,a)===2&&g(o,a);p<x&&(u<f?(p=u,u+=h,o+=l):(p=f,f+=d,a+=c),!(p>=x));){let m=i.at(o,a);if(m===1)return Math.min(p,x);if(m===2){if(!i.colGrid)return Math.min(p,x);g(o,a)}}return x}function Oa(i,t,e,n,s){let r=n-t,o=s-e,a=Math.hypot(r,o);return a<.01?!0:rf(i,t,e,r/a,o/a,a)>=a-.05}function qm(i,t,e,n,s){if(mi(i.at(n,s))){let x=null,g=1e9;for(let m=-2;m<=2;m++)for(let _=-2;_<=2;_++)if(!mi(i.at(n+_,s+m))){let y=_*_+m*m;y<g&&(g=y,x=[n+_,s+m])}if(!x)return null;[n,s]=x}let r=[],o=new Float32Array(2116).fill(1e9),a=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,h=s*46+n;o[c]=0;let d=x=>{let g=x%46,m=x/46|0,_=Math.abs(g-n),y=Math.abs(m-s);return Math.max(_,y)+.41*Math.min(_,y)};r.push([d(c),c]);let u=0;for(;r.length&&u++<4e3;){let x=0;for(let y=1;y<r.length;y++)r[y][0]<r[x][0]&&(x=y);let[,g]=r.splice(x,1)[0];if(g===h)break;if(l[g])continue;l[g]=1;let m=g%46,_=g/46|0;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){if(!v&&!y)continue;let S=m+v,M=_+y;if(mi(i.at(S,M))||v&&y&&(mi(i.at(m+v,_))||mi(i.at(m,_+y))))continue;let b=M*46+S,w=o[g]+(v&&y?1.414:1);w<o[b]&&(o[b]=w,a[b]=g,r.push([w+d(b),b]))}}if(a[h]<0&&c!==h)return null;let f=[],p=h;for(;p!==c&&p>=0;)f.push([(p%46+.5)*2,((p/46|0)+.5)*2]),p=a[p];return f.reverse()}function po(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function Sr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=$m(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=$m(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function $m(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ce(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ba=new L;function Ei(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ba.copy(t),Ba[n]=0,Ba.normalize();let c=.5*o/(o+a),h=1-Ba.angleTo(i)/l;return Math.sign(Ba[e])===1?h*c:a/(o+a)+c+c*(1-h)}var qs=class i extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new L,g=.5/o;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=Ei(x,c,"z","y",r,n),f[_+1]=1-Ei(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Ei(x,c,"z","y",r,n),f[_+1]=1-Ei(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Ei(x,c,"x","z",r,t),f[_+1]=Ei(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Ei(x,c,"x","z",r,t),f[_+1]=1-Ei(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Ei(x,c,"x","y",r,t),f[_+1]=1-Ei(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Ei(x,c,"x","y",r,t),f[_+1]=1-Ei(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ni(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let u=0;for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)u+=r[(h+f+i)%i*i+(d+p+i)%i];c[h*i+d]=u/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let o=1e9,a=-1e9;for(let l of r)l<o&&(o=l),l>a&&(a=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-o)/(a-o||1);return r}function Ym(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),o=r.createImageData(i,i);for(let a=0;a<i*i;a++){let l=t(a);o.data[a*4]=l[0],o.data[a*4+1]=l[1],o.data[a*4+2]=l[2],o.data[a*4+3]=255}return r.putImageData(o,0,0),un(s,e,n)}function un(i,t=1,e=!1){let n=new Qn(i);return n.wrapS=n.wrapT=Ls,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=nn),n}function Jn(i,t,e=2,n=1){return Ym(t,s=>{let r=s%t,o=s/t|0,a=i[o*t+(r+1)%t]-i[o*t+(r-1+t)%t],l=i[(o+1)%t*t+r]-i[(o-1+t)%t*t+r],c=-a*e,h=-l*e,d=Math.hypot(c,h,1);return[(c/d*.5+.5)*255,(h/d*.5+.5)*255,(1/d*.5+.5)*255]},n)}function $s(i,t,e,n,s=1){return Ym(t,r=>{let o=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[o,o,o]},s)}function Ys(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),un(s,n,!0)}var Wn=mt,_h=null;function jm(){if(_h)return _h;let i=128,t=ni(i,{blur:1}),e=ni(i,{blur:1,dots:2600}),n=ni(i,{blur:0,fn:(m,_)=>(Math.sin(m*Math.PI/2)*.5+.5)*(Math.sin(_*Math.PI/2+(m>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Jn(t,i,.7,30),r=$s(t,i,.55,.16,30),o=Jn(e,i,3,26),a=$s(e,i,.8,.2,26),l=Jn(n,i,2.2,40),c=Ys(256,256,(m,_,y)=>{m.fillStyle="#5b3420",m.fillRect(0,0,_,y);for(let v=0;v<90;v++){let S=Math.random()*y,M=2+Math.random()*5,b=.01+Math.random()*.02,w=Math.random()*6;m.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,m.lineWidth=.6+Math.random()*1.8,m.beginPath();for(let R=0;R<=_;R+=4)m.lineTo(R,S+Math.sin(R*b+w)*M);m.stroke()}},7),h=Ys(256,256,(m,_,y)=>{m.fillStyle="#272d35",m.fillRect(0,0,_,y);let v=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let S=0;S<80;S++){m.fillStyle=v[S%v.length],m.globalAlpha=.88,m.beginPath();let M=Math.random()*_,b=Math.random()*y,w=8+Math.random()*22;for(let R=0;R<9;R++){let A=R/9*6.283,N=w*(.5+Math.random()*.6);m.lineTo(M+Math.cos(A)*N*1.4,b+Math.sin(A)*N)}m.fill()}m.globalAlpha=1},5),d=Ys(256,256,(m,_,y)=>{m.fillStyle="#4e5258",m.fillRect(0,0,_,y),m.strokeStyle="rgba(20,22,25,0.35)",m.lineWidth=2;for(let v=0;v<y;v+=64)m.beginPath(),m.moveTo(0,v),m.lineTo(_,v),m.stroke();for(let v=0;v<_;v+=64)m.beginPath(),m.moveTo(v,0),m.lineTo(v,y),m.stroke();m.strokeStyle="#c4c9cf",m.lineWidth=2,m.setLineDash([7,5]);for(let v=14;v<y;v+=64)m.beginPath(),m.moveTo(4,v),m.lineTo(_-4,v),m.stroke();for(let v=14;v<_;v+=64)m.beginPath(),m.moveTo(v,4),m.lineTo(v,y-4),m.stroke();m.setLineDash([])},6),u=Ys(128,128,(m,_,y)=>{m.fillStyle="#040a0b",m.fillRect(0,0,_,y),m.strokeStyle="#44e6d2",m.lineWidth=2.2,m.beginPath(),m.arc(64,64,54,0,7),m.stroke(),m.strokeStyle="rgba(68,230,210,0.28)",m.lineWidth=1.2,m.beginPath(),m.arc(64,64,42,0,7),m.stroke();for(let v=0;v<12;v++){let S=v*Math.PI/6;m.strokeStyle=v%3===0?"#7ef2e2":"#257a72",m.lineWidth=v%3===0?2.2:1.2,m.beginPath(),m.moveTo(64+Math.cos(S)*44,64+Math.sin(S)*44),m.lineTo(64+Math.cos(S)*51,64+Math.sin(S)*51),m.stroke()}m.strokeStyle="#8af5e6",m.lineWidth=2.5,m.lineCap="round",m.beginPath(),m.moveTo(64,64),m.lineTo(64,34),m.stroke(),m.beginPath(),m.moveTo(64,64),m.lineTo(88,76),m.stroke(),m.fillStyle="#44e6d2",m.beginPath(),m.arc(64,64,3.5,0,7),m.fill()},1);u.wrapS=u.wrapT=In,u.repeat.set(1,1);let f=Ys(128,64,(m,_,y)=>{m.fillStyle="#1e2024",m.fillRect(0,0,_,y),m.strokeStyle="#363a42",m.lineWidth=2,m.strokeRect(2,2,_-4,y-4),m.fillStyle="#e2e6ec",m.font="bold 20px sans-serif",m.textAlign="center",m.fillText("GH-HOLO",_/2,30),m.font="bold 13px monospace",m.fillStyle="#aeb6c2",m.fillText("UP \u25B8  |  R \u25B8",_/2,50)},1);f.wrapS=f.wrapT=In,f.repeat.set(1,1);let p=Ys(128,32,(m,_,y)=>{m.clearRect(0,0,_,y),m.font="bold 18px monospace",m.fillStyle="rgba(190,200,206,0.75)",m.textBaseline="middle",m.fillText("P9 \xB7 GH-0417",4,y/2)},1);p.wrapS=p.wrapT=In,p.repeat.set(1,1);let x=m=>new Be(m),g=m=>x({color:m,metalness:.05,roughness:.88,roughnessMap:a,normalMap:o,normalScale:new Wn(.45,.45)});return _h={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Wn(.25,.25)}),alum:x({color:2895926,metalness:.78,roughness:.56,roughnessMap:r,normalMap:s,normalScale:new Wn(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:An}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new Wn(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new Wn(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:o,normalScale:new Wn(1.4,1.4)}),stipTan:x({color:8153679,metalness:.05,roughness:.95,normalMap:o,normalScale:new Wn(1.6,1.6)}),stipOdg:x({color:4475445,metalness:.05,roughness:.95,normalMap:o,normalScale:new Wn(1.6,1.6)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:p,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Wn(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:d,color:11580602,roughness:.88,normalMap:l,normalScale:new Wn(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new Wn(.35,.35)}),sleeve:x({map:h,roughness:.94,normalMap:l,normalScale:new Wn(.65,.65)}),lcd:x({map:u,emissiveMap:u,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:f,roughness:.45,metalness:.5}),dot:new ke({color:16722458}),trit:new ke({color:11075440})},_h}var of=new Map;function Qm(i){let t=jm();if(!i)return t;if(of.has(i))return of.get(i);let e=i==="solstice",n={...t,old:e},s=(r,o,a)=>{let l=t[r].clone();return l.color.setHex(o),l.roughness=a,l};return n.cera=s("cera",e?3489867:2435375,e?.38:.66),e&&(n.cera.envMapIntensity=.33,n.cera.metalness=.64,n.cera.roughness=.59),n.steel=s("steel",e?3490642:2566960,e?.43:.62),n.glove=s("glove",e?8408372:5593442,e?.47:.79),n.gloveD=s("gloveD",e?4072218:1909030,.48),n.sleeve=s("sleeve",e?3485227:2633270,.89),n.sleeve.map=null,e?(n.edge=s("edge",9466186,.43),n.stip=n.stipTan=n.stipOdg=n.tan=n.odg=s("wood",13072469,.42)):(n.wood=n.tan=n.odg=n.poly,n.stipTan=n.stipOdg=n.stip),of.set(i,n),n}function He(i,t,e=.0025,n=null,s=6){let r=new hs(i.map(l=>new Wn(l[0],l[1])));if(n)for(let l of n)r.holes.push(new ur(l.map(c=>new Wn(c[0],c[1]))));let o=Math.max(5e-4,t-2*e),a=new ks(r,{depth:o,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return a.rotateY(Math.PI/2),a.translate(-o/2,0,0),a}function zt(i,t,e=16,n=i){let s=new yn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function bh(i,t=24){let e=new us(i.map(n=>new Wn(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function Zm(i,t,e=.001){let n=new ks(new hs(i.map(s=>new Wn(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var Bt=(i,t,e)=>new Ke(i,t,e),Ae=(i,t,e,n=.004)=>new qs(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),dM=(i,t)=>new lr(i,t,4,10);function jn(i,t,e,n,s,r=.0032){return z(i,zt(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function af(i,t,e,n){z(i,Ae(.024,.009,.028,.002),t.alum,0,n,e),z(i,Ae(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),z(i,Bt(.008,.004,.006),t.bore,0,n+.008,e-.006)}function z(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new $t(t,e);return c.position.set(n,s,-r),c.rotation.set(o,a,l),i.add(c),c}function Hi(i,t,e,n,s){let r=new L(t[0],t[1],-t[2]),a=new L(e[0],e[1],-e[2]).clone().sub(r),l=a.length(),c=new $t(dM(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),i.add(c),c}function za(i,t,e,n,s,r=.021){z(i,Bt(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let o=e+.004;o<n-.003;o+=.01)z(i,Bt(r,.0035,.0052),t.alum,0,s+.0062,o)}function Km(i,t,e,n,s,r=8){let o=[],a=[];for(let l=0;l<=r;l++){let c=l/r,h=s*c*c;o.push([i+h,e-n*c]),a.push([t+h*.9,e-n*c*.985])}return[...o,...a.reverse()]}function Ha(i,t,e,n,s,r,o){let a=[[n,r],[s,r],[s+.002,r-.006],[s-.004,o],[n-.004,o],[n-.006,o+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,o+.005],[n,o+.005]];z(i,He(a,.009,.0015,[l]),e),z(i,Bt(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function pM(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),o=Math.abs(e.getY(s)),a=Math.abs(e.getZ(s)),l,c;r>=o&&r>=a?(l=t.getZ(s),c=t.getY(s)):o>=a?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Ce(n,2))}function df(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);pM(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&df(e);for(let[e,n]of t){let s=Sr(n);n.forEach(r=>r.dispose()),i.add(new $t(s,e))}}var Ai=(i,t,e)=>{let n=new De;return n.name=t,i.add(n),e[t]=n,n},lf={};function mM(i){if(lf[i])return lf[i];let t=Ys(256,32,(e,n,s)=>{e.clearRect(0,0,n,s),e.font="bold 17px monospace",e.fillStyle="rgba(190,200,206,0.75)",e.textBaseline="middle",e.fillText(i,4,s/2)},1);return t.wrapS=t.wrapT=In,t.repeat.set(1,1),lf[i]=new Be({map:t,transparent:!0,roughness:.5,metalness:.4})}function Vn(i,t,e,n,s,r,o=.0011){for(let a of[-1,1])z(i,Bt(8e-4,o,r-s),t.bore,a*e,n,(s+r)/2),z(i,Bt(6e-4,5e-4,r-s),t.edge,a*e,n-o*.5-25e-5,(s+r)/2)}function cf(i,t,e,n,s,r,o=.0011){for(let a of[-1,1])z(i,Bt(8e-4,s-n,o),t.bore,a*e,(n+s)/2,r),z(i,Bt(6e-4,s-n,5e-4),t.edge,a*e,(n+s)/2,r+o*.5+25e-5)}function Mh(i,t,e,n,s,r){for(let o of[-1,1])z(i,Bt(7e-4,7e-4,r-s),t.edge,o*e,n,(s+r)/2)}function wr(i,t,e,n,s,r=.0022){for(let o of[-1,1])z(i,zt(r,.003,10),t.edge,o*e+.0015,n,s,0,Math.PI/2),z(i,Bt(8e-4,r*1.5,6e-4),t.bore,o*(e+.0016),n,s,.6)}function hf(i,t,e,n,s,r,o,a){let l=e*Math.cos(Math.PI/8),c=l*Math.SQRT1_2;for(let h=0;h<r;h++){let d=s+h*o;for(let u of[-1,1])z(i,Ae(.0016,.0062,a,.0016),t.bore,u*l,n,d),h%2===0&&z(i,Ae(.0016,.0055,a*.8,.0016),t.bore,u*c,n-c,d,0,0,-u*Math.PI/4);z(i,Ae(.0062,.0016,a,.0016),t.bore,0,n-l,d)}z(i,zt(e*1.01,.004,8),t.edge,0,n,s+(r-1)*o+a,0,0,Math.PI/8)}function Sh(i,t,e,n,s=t.stip){for(let r of[-1,1])z(i,He(e,.0016,5e-4),s,r*n,0,0)}function Ga(i,t,e,n,s,r,o,a=!1){let l=z(i,new _e(r,o),mM(t),a?-e:e,n,s,0,a?-Math.PI/2:Math.PI/2);return l.userData.keep=!0,l}function ff(i,t,e,n,s,r,o,a=16){for(let l=0;l<r;l++)z(i,zt(e,o*.4,a),t.bore,0,n,s+l*o)}function Jm(i,t,e,n,s){z(i,new Qe(.0055,.0012,6,16),t.steel,e,n,s,0,Math.PI/2)}function Va(i,t,e,n,s,r){let o=new L(t[0],t[1],-t[2]),a=new L(e[0],e[1],-e[2]),l=s.isObject3D?s:new $t(s,r);return l.position.lerpVectors(o,a,n),l.quaternion.setFromUnitVectors(new L(0,0,1),a.sub(o).normalize()),i.add(l),l}function pf(i,t,e,n,s){let r=new L(e[0],e[1],-e[2]),a=new L(n[0],n[1],-n[2]).clone().sub(r),l=a.length(),c=new yn(s*1.18,s*.88,l,18,16,!1),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getX(u),p=h.getY(u),x=h.getZ(u),g=(p+l*.5)/l;if(Math.hypot(f,x)>1e-4){let _=Math.atan2(x,f),y=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),S=1+(Math.sin(_*2+g*13)*.08+Math.sin(_*3-g*9)*.045)*y;h.setX(u,f*S),h.setZ(u,x*S)}}c.computeVertexNormals();let d=new $t(c,t.sleeve);d.position.copy(r).addScaledVector(a,.5),d.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),i.add(d),Va(i,e,n,.08,new Qe(s*.94,s*.22,6,16),t.sleeve)}function tg(i,t,e,n){if(t.old)return;let s=Va(i,e,n,.11,new De,null);s.add(new $t(new Qe(.032,.0055,6,18),t.rubber));for(let h of[-.008,.008]){let d=new $t(new Qe(.0335,.0022,5,16),t.rubber);d.position.z=h,s.add(d)}let r=new De;s.add(r);let o=new $t(new yn(.022,.023,.011,24),t.alum);o.position.y=.036,r.add(o);let a=new $t(new Qe(.0195,.0026,8,24),t.steel);a.rotation.x=Math.PI/2,a.position.y=.0415,r.add(a);for(let h of[-.022,.022]){let d=new $t(Bt(.004,.005,.007),t.steel);d.position.set(h,.036,.007),r.add(d)}let l=new $t(new cr(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new $t(new cr(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function gM(i,t,[e,n],s=.32,r=-.035){let o=new De;o.position.set(0,n,-e),o.rotation.x=-s,i.add(o),z(o,Ae(.022,.09,.07,.007),t.glove,.024,0,.004);for(let a=0;a<3;a++)Hi(o,[.026,-.008-a*.022,.03],[-.02,-.008-a*.022,.036],.0095,t.glove);Hi(o,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Hi(o,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Hi(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),z(o,Ae(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let a=0;a<3;a++)z(o,Ae(.006,.014,.012,.002),t.gloveD,.031,-.008-a*.022,-.03);pf(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Hi(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),Va(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new Qe(.031,.007,6,14),t.gloveD)}function xM(i,t,[e,n],s=.024){z(i,Ae(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Hi(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Hi(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),z(i,Ae(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),pf(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Hi(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),Va(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new Qe(.029,.0065,6,14),t.gloveD),tg(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function yM(i,t,[e,n],s=.3){let r=new De;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),z(r,Ae(.02,.082,.064,.006),t.glove,-.024,-.006,.01),z(r,Ae(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let o=0;o<4;o++)Hi(r,[-.024,.014-o*.019,.036],[.022,.01-o*.019,.044],.0085,t.glove);for(let o=0;o<3;o++)z(r,Ae(.006,.013,.011,.002),t.gloveD,-.03,.008-o*.019,.03);Hi(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Hi(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),Va(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new Qe(.029,.0065,6,14),t.gloveD),pf(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),tg(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var mf={p9(i,t,e){let n=Ai(i,"slide",e);t.old&&(z(i,new Qe(.006,.0024,6,16),t.edge,0,.005,-.079,0,Math.PI/2),z(i,Ae(.007,.017,.007,.002),t.steel,0,-.006,-.074,.44)),z(n,Zm([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),z(n,Zm([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),z(n,Ae(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let o=0;o<9;o++)z(n,Bt(.0014,.019,.0017),t.bore,r*.0124,0,-.058+o*.0042,t.old?.47:.16);for(let o=0;o<5;o++)z(n,Bt(.0014,.016,.0017),t.bore,r*.0124,.001,.088+o*.0042,-.16);z(n,Bt(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),z(n,Bt(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),z(n,Bt(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),z(n,Bt(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}z(n,Bt(.006,.0012,.17),t.edge,0,.0208,.03),z(n,Bt(.0026,.01,.036),t.bore,.0121,.009,.022),z(n,Bt(.0095,.0014,.036),t.bore,.0044,.0207,.022),z(n,Ae(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)z(n,Bt(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);z(n,Ae(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])z(n,Bt(.0052,.0028,.008),t.steel,r,.0278,-.056),z(n,new on(.0011,6,4),t.trit,r,.0276,-.0518);z(n,Ae(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),z(n,new on(.0012,6,4),t.trit,0,.0274,.1128),z(i,zt(.0066,.006),t.steel,0,.002,.123),z(i,zt(.0045,.002),t.bore,0,.002,.128),z(i,bh([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),z(i,Bt(.0098,.0075,.034),t.brassD,0,.0132,.022),z(i,He([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)z(i,Bt(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])z(i,Bt(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),z(i,Bt(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);z(i,Ae(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),z(i,Ae(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),z(i,Ae(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),z(i,Ae(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),jn(i,t,-.0125,-.019,.012,.0022),jn(i,t,.0125,-.019,.012,.0022),jn(i,t,-.0135,-.022,-.052,.0022),jn(i,t,.0135,-.022,-.052,.0022),z(i,new _e(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,z(i,He([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),z(i,He([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])z(i,He([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),z(i,He([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)z(i,Bt(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);Ha(i,t,t.poly,-.012,.036,-.028,-.054);let s=Ai(i,"mag",e);return z(s,Bt(.024,.006,.046),t.steel,0,-.1225,-.058,.12),z(s,Ae(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),z(s,Bt(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){if(t.old){z(i,zt(.031,.307,28),t.cera,0,0,-.131);for(let r of[-.132,-.104,.15])z(i,zt(.032,.006,24),t.edge,0,0,r);for(let r=0;r<7;r++)for(let o of[-1,1])z(i,Bt(.003,.019,.005),t.bore,o*.024,0,.193+r*.015)}else z(i,He([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.cera);z(i,He([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),z(i,He([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),Ha(i,t,t.poly,-.028,.03,-.044,-.07),z(i,He([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=Ai(i,"mag",e);if(z(n,He([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),z(n,Bt(.028,.01,.055),t.poly,0,-.209,.079,.07),z(i,zt(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8),z(i,zt(.008,.06),t.steel,0,0,.29),z(i,zt(.012,.036),t.steel,0,0,.35),z(i,zt(.0048,.002),t.bore,0,0,.386),t.old)z(i,new Qe(.012,.002,6,24),t.steel,0,.065,-.061),z(i,Bt(.008,.025,.009),t.edge,0,.043,-.061),z(i,Bt(.003,.04,.004),t.steel,0,.044,.276);else{za(i,t,-.11,.165,.03),z(i,Bt(.018,.016,.03),t.alum,0,.047,.025);let r=z(i,new _e(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);r.userData.keep=!0,z(i,bh([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),z(i,zt(.006,.012),t.alum,0,.087,.022,Math.PI/2),z(i,zt(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let o=z(i,zt(.0148,.001,28),t.clear,0,.065,.05);o.userData.keep=!0;let a=z(i,new on(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,af(i,t,-.088,.037),z(i,new Qe(.0036,23e-5,5,24),t.dot,0,.065,.048)}for(let r of[-.0215,.0215])jn(i,t,r,-.018,-.015),jn(i,t,r,-.018,.045);for(let r of[.012,-.02])z(i,zt(.005,.19),t.alum,0,r,-.31);z(i,He([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),z(i,zt(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),z(i,Bt(.002,.016,.036),t.bore,.0212,.008,.03);let s=Ai(i,"bolt",e);z(s,Bt(.002,.011,.03),t.steel,.0205,.008,.03),Mh(i,t,.0192,.0302,-.11,.16),Vn(i,t,.0211,.019,-.118,.158),Vn(i,t,.0211,-.024,-.118,.02),cf(i,t,.0211,-.028,.026,.125),cf(i,t,.0211,-.028,.026,-.098),wr(i,t,.0205,.012,-.108),wr(i,t,.0205,-.014,.155),Ga(i,"VESPER 9MM GH-1182",.0213,-.012,.085,.05,.0062,!0),Vn(i,t,.0181,-.039,-.075,.028),Vn(i,t,.0171,-.05,.042,.094),z(i,Ae(.003,.005,.016,.0012),t.steel,-.019,-.036,-.03,.3);for(let r=0;r<3;r++)z(i,Bt(8e-4,.0016,.0016),t.edge,-.0186,-.031,-.041+r*.008);Sh(i,t,[[-.042,-.05],[-.052,-.12],[-.088,-.116],[-.08,-.064]],.0155),t.old||hf(i,t,.024,-.004,.19,4,.027,.016),z(i,zt(.0123,.002),t.bore,0,0,.352);for(let r of[0,Math.PI/2])z(i,Bt(.0255,.0024,.018),t.bore,0,0,.377,0,0,r);for(let r=0;r<5;r++)z(n,zt(.0018,.003,8),t.bore,.0135,-.082-r*.025,.07+.0125*(.024+r*.025)/.148,0,Math.PI/2);for(let r=0;r<5;r++)z(n,zt(.0018,.003,8),t.bore,-.0105,-.082-r*.025,.07+.0125*(.024+r*.025)/.148,0,Math.PI/2);Jm(i,t,-.019,-.055,-.322);for(let r=0;r<8;r++)z(i,Bt(.035,.0012,.002),t.bore,0,-.06+r*.012,-.3392);return{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.092,-.142,-.37]}},halcyon(i,t,e){z(i,He([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),z(i,He([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),z(i,He([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),Ha(i,t,t.alum,-.025,.03,-.038,-.062);let n=Ai(i,"mag",e);z(n,He(Km(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let r=0;r<4;r++)z(n,Bt(.0245,.004,.05),t.bore,0,-.1-r*.03,.072+.05*Math.pow((.034+r*.03)/.175,2),.05+r*.08);if(z(i,zt(.015,.17),t.alum,0,.004,-.27),z(i,He([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),z(i,Bt(.042,.118,.012),t.rubber,0,-.017,-.36),t.old){z(i,zt(.027,.3,18),t.wood,0,.002,.125);for(let r of[.13,.4])z(i,zt(.028,.009,18),t.edge,0,.002,r)}else z(i,zt(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8),hf(i,t,.025,.002,.15,6,.046,.024),za(i,t,-.1,.125,.03),za(i,t,.13,.42,.024);z(i,zt(.0085,.08),t.steel,0,0,.42),z(i,zt(.0105,.05,12),t.steel,0,0,.5);for(let r=0;r<6;r++){let o=r/6*Math.PI*2;z(i,Bt(.0025,.0025,.026),t.bore,Math.cos(o)*.0098,Math.sin(o)*.0098,.535)}z(i,zt(.0062,.002),t.bore,0,0,.551),af(i,t,.405,.03),z(i,Ae(.048,.007,.016,.002),t.steel,0,.027,-.098),z(i,zt(.006,.026),t.steel,.019,.012,-.08),z(i,Bt(.002,.016,.04),t.bore,.0152,.01,.02);let s=Ai(i,"bolt",e);z(s,Bt(.002,.011,.034),t.steel,.0145,.01,.02);for(let r of[-.0145,.0145])jn(i,t,r,-.014,-.085),jn(i,t,r,-.014,.025),jn(i,t,r,-.026,-.025),jn(i,t,r,-.026,.005);if(z(i,Ae(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),z(i,Ae(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),t.old)z(i,new Qe(.011,.0023,6,24),t.steel,0,.074,-.068),z(i,Ae(.018,.035,.01,.002),t.cera,0,.046,-.068),z(i,Bt(.003,.04,.006),t.steel,0,.054,.4);else{z(i,He([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])z(i,He([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);z(i,Ae(.044,.006,.048,.0025),t.alum,0,.099,.032),z(i,zt(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),z(i,Bt(.012,.008,.018),t.alum,0,.056,-.012),z(i,Bt(.002,.005,.012),t.brass,-.0225,.068,.022);let r=z(i,new _e(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,af(i,t,-.075,.037);let o=z(i,Bt(.033,.042,.002),t.clear,0,.074,.056);o.userData.keep=!0;let a=z(i,new Qe(.0045,35e-5,6,32),t.dot,0,.074,.055);a.userData.keep=!0;let l=z(i,new on(6e-4,6,4),t.dot,0,.074,.055);l.userData.keep=!0}Mh(i,t,.0136,.0302,-.098,.122),Vn(i,t,.0152,-.0062,-.09,.108,.0011),Vn(i,t,.0152,.022,-.095,.12),Vn(i,t,.0142,-.064,.04,.095),z(i,Ae(.008,.009,.022,.003),t.alum,.0172,.013,-.055),z(i,zt(.0042,.004,12),t.edge,.0172,.013,-.07),z(i,zt(.0012,.05,8),t.steel,.0157,-.0015,-.005);for(let r=0;r<3;r++)z(i,Bt(8e-4,.0016,.0016),t.edge,-.0152,-.013,-.066+r*.011);Ga(i,"HALCYON 5.56 GH-2290",.0143,-.048,.066,.046,.0056,!0),wr(i,t,.0225,.045,.066,.0018),Sh(i,t,[[-.036,-.052],[-.047,-.118],[-.08,-.114],[-.07,-.062]],.0155,t.stipTan),z(i,zt(.0175,.006,12),t.steel,0,.004,-.118);for(let r of[Math.PI/4,-Math.PI/4])z(i,Bt(.036,.003,.0065),t.bore,0,.004,-.115,0,0,r);return Vn(i,t,.0201,.016,-.34,-.215),Vn(i,t,.0201,-.03,-.33,-.25),z(i,Bt(.041,.004,.018),t.bore,0,-.052,-.33),Jm(i,t,-.0165,-.01,-.125),z(n,Ae(.028,.008,.066,.002),t.poly,0,-.243,.117,.04),{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.552,mountU:.502,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){z(i,He([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),z(i,zt(.0115,.44),t.steel,0,.012,.12),z(i,zt(.0085,.002),t.bore,0,.012,.561),z(i,zt(.011,.37),t.steel,0,-.016,.12),z(i,zt(.0125,.016),t.steel,0,-.016,.49),z(i,Bt(.012,.03,.012),t.steel,0,-.002,.47),z(i,new on(.0028,8,6),t.brass,0,.0255,.552),z(i,Bt(.034,.004,.18),t.steel,0,.0255,.2);let n=Ai(i,"pump",e);z(n,zt(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)z(n,zt(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);z(i,He([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),z(i,Bt(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),Ha(i,t,t.steel,-.02,.035,-.028,-.054),z(i,Bt(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let o=-.02+r*.022;z(i,zt(.0105,.044,12),t.hull,-.031,-.012,o,Math.PI/2),z(i,zt(.011,.011,12),t.brass,-.031,-.023,o,Math.PI/2)}z(i,Bt(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])jn(i,t,r,-.01,-.04),jn(i,t,r,-.01,.03);Mh(i,t,.0152,.0315,-.066,.098),Vn(i,t,.0171,.02,-.08,.115),Vn(i,t,.0171,-.022,-.085,.115),cf(i,t,.0171,-.028,.03,.108),z(i,Bt(.002,.017,.05),t.bore,.0171,.006,.045),z(i,Bt(.0015,.015,.02),t.edge,.0166,.006,.03),z(i,zt(.0035,.04,10),t.steel,.02,-.026,0,0,Math.PI/2),z(i,zt(.0037,.003,10),t.hull,.0205,-.026,0,0,Math.PI/2),wr(i,t,.017,-.016,-.065),wr(i,t,.017,-.016,.098),Ga(i,"BREAKER 12GA GH-0731",.0172,-.014,.05,.06,.0065);for(let r of[.2,.346])z(n,zt(.0228,.004,20),t.steel,0,-.008,r).scale.set(1,.92,1);ff(i,t,.0128,-.016,.493,3,.005,12),wr(i,t,.006,-.002,.464,.0016),Sh(i,t,[[-.095,.012],[-.095,-.026],[-.15,-.045],[-.16,.006]],.0183),z(i,new Qe(.0055,.0012,6,16),t.steel,0,-.106,-.33,0,Math.PI/2);for(let r=0;r<8;r++)z(i,Bt(.002,.0012,.006),t.bore,0,.0275,.13+r*.024);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){z(i,He([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),z(i,He([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),z(i,He([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),Ha(i,t,t.alum,-.028,.032,-.043,-.068);let n=Ai(i,"mag",e);z(n,He(Km(.11,.046,-.07,.13,.016),.028,.003),t.steel),z(n,Bt(.032,.01,.072),t.poly,0,-.2,.094),t.old?z(i,zt(.029,.36,18),t.wood,0,.003,.14):(z(i,zt(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8),hf(i,t,.028,.003,.17,6,.05,.026),za(i,t,-.115,.14,.034),za(i,t,.145,.49,.029)),z(i,zt(.0095,.12),t.steel,0,0,.5),z(i,zt(.015,.065),t.steel,0,0,.62);for(let a=0;a<3;a++)for(let l of[-.0152,.0152])z(i,Bt(.003,.016,.009),t.bore,l,0,.634+a*.016);z(i,zt(.0055,.002),t.bore,0,0,.686),z(i,zt(.016,.19),t.alum,0,.004,-.31),z(i,He([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),z(i,Bt(.047,.138,.012),t.rubber,0,-.032,-.41),z(i,Bt(.046,.006,.016),t.alum,0,.031,-.112),z(i,Bt(.002,.017,.045),t.bore,.0167,.012,.02);let s=Ai(i,"bolt",e);z(s,Bt(.002,.012,.04),t.steel,.016,.012,.02);for(let a of[-.016,.016])jn(i,t,a,-.015,-.095),jn(i,t,a,-.015,.03),jn(i,t,a,-.028,-.028);for(let a of[-.03,.085])z(i,Bt(.03,.026,.016),t.alum,0,.05,a),z(i,bh([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,a);z(i,bh([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),z(i,zt(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),z(i,zt(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),z(i,zt(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),z(i,zt(.0225,.001,28),t.glass,0,.074,.209);let r=Ai(i,"lens",e),o=z(r,new cr(.0172,32),t.glass,0,.074,-.114);o.userData.keep=!0,Mh(i,t,.0148,.0342,-.11,.135),Vn(i,t,.0167,-.0082,-.105,.12,.0011),Vn(i,t,.0167,.025,-.112,.135),Vn(i,t,.0157,-.066,.045,.11),z(i,Ae(.008,.009,.022,.003),t.alum,.019,.016,-.062),z(i,zt(.0042,.004,12),t.edge,.019,.016,-.077),Ga(i,"MARROW 7.62 GH-3355",.0157,-.05,.078,.046,.0056,!0),wr(i,t,.0165,.02,.12),Sh(i,t,[[-.038,-.056],[-.05,-.122],[-.086,-.118],[-.076,-.066]],.016,t.stipOdg);for(let a of[-.24,-.33])z(i,zt(.0045,.006,12),t.edge,.0285,.047,a,0,Math.PI/2);Vn(i,t,.0226,.036,-.395,-.2),Vn(i,t,.0226,-.06,-.39,-.23),z(i,zt(.005,.003,12),t.bore,.0242,-.08,-.38,0,Math.PI/2),ff(i,t,.0218,.074,-.108,7,.006,24);for(let a of[.1,.104,.108])z(i,zt(.0113,.0012,20),t.bore,0,a,.035,Math.PI/2);for(let a of[.0126,.0166,.0206])z(i,zt(.0113,.0012,20),t.bore,a,.074,.035,0,Math.PI/2);for(let a=0;a<10;a++){let l=a/10*Math.PI*2;z(i,Bt(8e-4,.004,.0012),t.edge,Math.cos(l)*.0114,.106,.035+Math.sin(l)*.0114,0,-l)}return z(i,Bt(.0012,.0016,.004),t.edge,0,.0962,-.085),Ga(i,"GH 3-12x44",.0158,.074,.03,.034,.0045,!0),{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},uf={};function eg(i,t){let e=t+":"+i;if(uf[e])return uf[e];let n=Qm(t),s=new De,r=mf[i](s,n,{});s.updateMatrixWorld(!0);let o=[];s.traverse(l=>{if(!l.isMesh)return;let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(l.matrixWorld);for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);let h=l.material.color||new Gt(.2,.2,.2),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u.set([h.r,h.g,h.b],f*3);c.setAttribute("color",new Ce(u,3)),c.setAttribute("uv",new Ce(new Float32Array(d*2),2)),o.push(c),l.geometry.dispose()});let a=Sr(o);return o.forEach(l=>l.dispose()),a.rotateY(Math.PI),uf[e]={geo:a,meta:r}}var vM={vesper:[-.335,-.017,.034],halcyon:[-.355,-.017,.04],marrow:[-.405,-.032,.045],breaker:[-.375,-.048,.036]};function _M(i,t,e,n,s,r){if(!s)return;let o=u=>s[u]&&Lt[s[u].key]?Lt[s[u].key].mod:null,a=o("muzzle");if(a){let u=(e.mountU??e.muzzleU)-.004,f=a.r,p=a.len;if(a.noise<1)z(i,zt(f,p,20),t.alum,0,0,u),z(i,zt(f*1.05,.014,20),t.steel,0,0,u),z(i,zt(f*1.03,.008,20),t.steel,0,0,u+p-.008),ff(i,t,f*1.012,0,u+.03,Math.floor((p-.05)/.012),.012,20),z(i,zt(f*.42,.002),t.bore,0,0,u+p);else{z(i,zt(f,p,12),t.steel,0,0,u);for(let x=0;x<3;x++)for(let g of[-1,1])z(i,Bt(.003,f*1.1,.007),t.bore,g*f*.92,0,u+.012+x*.012);z(i,zt(f*.55,.002),t.bore,0,0,u+p)}e.muzzleU=u+p}let l=o("grip");if(l&&e.fore&&!n.pump){let u=e.fore[0]+.065,f=e.fore[1]+.008;if(l.ads<1)z(i,He([[u-.05,f],[u+.03,f],[u+.03,f-.014],[u-.035,f-.032]],.02,.003),t.poly);else{z(i,He([[u-.013,f],[u+.014,f],[u+.011,f-.085],[u-.013,f-.082]],.022,.004),t.poly);for(let p=0;p<4;p++)z(i,Bt(.0226,.0012,.027),t.bore,0,f-.022-p*.015,u);z(i,zt(.0118,.006,14),t.poly,0,f-.085,u,Math.PI/2)}}let c=o("mag");if(c&&n.mag){let u=c.magK>=2?1.5:1.3,f=e.magAt?e.magAt[1]+.01:-.118;n.mag.scale.y=u,n.mag.position.y=f*(1-u)}let h=o("stock"),d=vM[r];if(h&&d){let[u,f,p]=d;if(h.recoil<1){z(i,Ae(p*1.06,.12,.016,.004),t.rubber,0,f,u-.006),z(i,Ae(p*.85,.012,.1,.003),t.poly,0,f+.058,u+.07);for(let x of[-1,1])z(i,zt(.0035,.004,10),t.edge,x*p*.43+.002,f+.05,u+.07,0,Math.PI/2)}else z(i,Ae(p*.9,.1,.008,.003),t.alum,0,f,u-.002)}}function ng(i){let t=jm(),e=new De;return mf[i](e,t,{}),df(e),e}function ig(i,t=null,e){let n=Qm(e),s=new De,r={},o=mf[i](s,n,r);return _M(s,n,o,r,t,i),gM(s,n,o.grip,o.tilt,o.trigV),o.fore?xM(Ai(s,"lh",r),n,o.fore,o.foreR):yM(Ai(s,"lh",r),n,o.grip,o.tilt),df(s),o.ads=[0,-o.sightH,o.eyeU-o.eyeDist],{group:s,meta:o,parts:r}}function wh(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}function Zs(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d")),un(n,1,!0)}function sg(i){let t=127,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=Zs(512,896,s=>{s.fillStyle="#542e22",s.fillRect(0,0,512,896);for(let o=0;o<2600;o++){let a=e()*512,l=e()*1e3-250,c=.004+e()*.009;s.strokeStyle=e()<.52?"#efae691c":"#10060530",s.lineWidth=.4+e()*1.5,s.beginPath();for(let h=0;h<=400;h+=12)s.lineTo(a+Math.sin((h+l)*c+a*.07)*4,l+h);s.stroke()}for(let[o,a,l,c]of[[21,48,470,527],[21,621,470,213]]){let h=s.createLinearGradient(o,a,o+l,a+c);h.addColorStop(0,"#775036"),h.addColorStop(.42,"#e2af62"),h.addColorStop(1,"#926639");for(let[d,u,f]of[[0,"#240f0c",17],[4,"#814a2b",6],[16,h,5],[24,h,2]])s.strokeStyle=u,s.lineWidth=f,s.strokeRect(o+d,a+d,l-2*d,c-2*d);for(let d of[-1,1])for(let u of[-1,1])s.save(),s.translate(o+(d<0?l:0),a+(u<0?c:0)),s.scale(d,u),s.strokeStyle="#c39855",s.lineWidth=4,s.strokeRect(12,12,53,53),s.strokeRect(32,32,20,20),s.restore()}s.save(),s.translate(256,548);for(let o=-9;o<=9;o++)s.save(),s.rotate(o*.113),s.fillStyle=o%2?"#966737":"#d7ad62",s.fillRect(-2,-(o%2?124:167),4,o%2?106:149),s.restore();if(s.restore(),i){let o=s.createRadialGradient(256,360,0,256,360,245);o.addColorStop(0,"#ffdea4aa"),o.addColorStop(.46,"#ffb65c38"),o.addColorStop(1,"#ffbe7800"),s.fillStyle=o,s.fillRect(0,0,512,630)}let r=s.createLinearGradient(0,0,0,896);for(let[o,a]of[[0,.78],[.22,.06],[.55,.03],[.68,.37],[.74,.17],[1,.77]])r.addColorStop(o,"rgba(18,9,7,"+a+")");s.fillStyle=r,s.fillRect(0,0,512,896)});return n.anisotropy=4,new Be({map:n,roughness:.48,emissiveMap:n,emissive:i?12162162:9862506})}function og(i,t,e){function n(r,o,a,l,c,h,d){let u=new $t(new Ke(r,o,a),l);u.position.set(c,h,d),i.add(u)}let s=new $t(new _e(2,3.4),e?t.warmPanel:t.panel);if(s.position.set(0,1.7,.019),i.add(s),n(2,.17,.07,t.onyx,0,.085,.035),n(2,.075,.09,t.wood,0,1.11,.045),n(2,.018,.1,t.gilding,0,1.15,.05),n(2,.12,.1,t.wood,0,3.29,.05),!!e){n(.14,.46,.075,t.gilding,0,1.94,.07),n(.055,.058,.19,t.gilding,0,1.81,.16);for(let r of[-1,0,1]){let o=r?.24:.36;n(.062,o,.079,t.frost,r*.073,1.85+o/2,.222),n(.071,.034,.09,t.gilding,r*.073,1.85+o,.222)}n(.24,.055,.12,t.gilding,0,1.846,.222)}}function Th(i,t,e=0){let n=t-.31*i+.28*e,s=Math.abs(n-8*Math.round((n-4)/8)-4);return Math.min(1,Math.max(0,(2.25-s)*1.8))*(.34+.66*Math.min(1,s*3))*Math.max(0,1-i/25)}function ag(i,t){let e=i.attributes.position,n=i.attributes.normal,s=new Float32Array(e.count*3),r=t.userData.hall==="seat";for(let o=0;o<e.count;o++){let a=e.getX(o)-34,l=e.getZ(o)-4,c=e.getY(o),h=.2+.8*Math.max(0,-n.getX(o)*.83+n.getY(o)*.47+n.getZ(o)*.2),d=Th(a,l,c)*h,u=.55+.47*Math.min(1,c/.98)+.24*Math.max(0,1-a/14),f=r?2.45:1.04;s[o*3]=u+d*f,s[o*3+1]=u+d*f*.81,s[o*3+2]=u+d*f*.65}i.setAttribute("color",new Ce(s,3))}function rg(i,t){let e=new Float32Array(i*i);for(let n=4;n<=i;n*=2){let s=new Float32Array(n*n);for(let o=0;o<s.length;o++)t=Math.imul(t,1664525)+1013904223>>>0,s[o]=t/4294967296-.5;let r=i/n;for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=Math.floor(a/r),c=Math.floor(o/r),h=(l+1)%n,d=(c+1)%n,u=a%r/r,f=o%r/r;e[o*i+a]+=(1-f)*((1-u)*s[c*n+l]+u*s[c*n+h])+f*((1-u)*s[d*n+l]+u*s[d*n+h])}}return e}function bM(){let i=Zs(384,512,t=>{t.fillStyle="#e2cea0",t.fillRect(0,0,384,512),t.strokeStyle="#836238",t.lineWidth=4,t.strokeRect(17,19,350,474),t.save(),t.beginPath(),t.rect(30,34,324,440),t.clip();let e=t.createLinearGradient(0,34,0,474);for(let[n,s]of[[0,"#274950"],[.6,"#edc486"],[.62,"#cc894a"],[1,"#213d47"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,384,512),t.fillStyle="#ffe0a2",t.beginPath(),t.arc(241,201,57,0,7),t.fill();for(let n=0;n<22;n++){let s=14+n*18,r=45+Math.sin(n*19)*34+(n===5?120:0);t.fillStyle=n%2?"#253f42":"#71513d",t.fillRect(s,306-r,23,r),t.fillRect(s+4,291-r,15,16),t.fillRect(s+9,272-r,4,20),t.fillStyle="#dfb56b";for(let o=0;o<r-9;o+=11)t.fillRect(s+6,301-r+o,4,5)}for(let n=0;n<50;n++)t.fillStyle=n%2?"#e7b76b":"#9a6543",t.fillRect(218+Math.sin(n*32)*23,309+n*3,20+n*.84,2);t.fillStyle="#182a30",t.beginPath(),t.ellipse(177,129,86,18,-.17,0,7),t.fill(),t.fillRect(171,141,33,10),t.beginPath(),t.moveTo(117,131),t.lineTo(91,106),t.lineTo(91,167),t.fill(),t.restore()});return i.anisotropy=4,new Be({map:i,emissiveMap:i,emissive:9666659,roughness:.71})}function lg(i){let t=Zs(256,256,f=>{let p=f.createImageData(256,256),x=rg(256,1928);for(let g=0;g<65536;g++){let m=209+x[g]*23;p.data.set([m,m,m,255],g*4)}f.putImageData(p,0,0)});t.repeat.set(2,2),t.anisotropy=4;let e=new Be({color:6038832,map:t,roughness:.82,vertexColors:!0,normalMap:i.fabric.normalMap,normalScale:new mt(.36,.36)});e.userData={box:!0,hall:"seat"},e.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      float nap=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=diffuseColor.rgb*.24+vec3(.115,.048,.036)*nap*nap;
      #include <opaque_fragment>`)};let n=i.brass.clone();n.roughness=.42,n.metalness=.6,n.color.setHex(11896905);let s=Zs(256,256,f=>{f.fillStyle="#dedede",f.fillRect(0,0,256,256);for(let p=0;p<540;p++){let x=145+Math.floor(Math.random()*91);f.fillStyle="rgb("+x+","+x+","+x+")",f.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*54,.6)}});s.colorSpace=ui,n.roughnessMap=s,n.roughness=.57;let r=new ke({color:new Gt(.92,.63,.31)}),o=new Be({map:Zs(256,128,f=>{f.fillStyle="#ddc298",f.fillRect(0,0,256,128),f.strokeStyle="#4b2615",f.lineWidth=4,f.strokeRect(7,7,242,114),f.fillStyle="#2d1810",f.textAlign="center",f.font="bold 34px serif",f.fillText("\u5965 \u745E \u83B2",128,52),f.font="26px serif",f.fillText("\u79CB \u5B63 \u62CD \u5356 \u4F1A",128,95)}),roughness:.53}),a=e.clone();a.color.setHex(6562600),a.emissiveMap=t,a.emissive.setHex(3740690),a.roughness=.91;let l=i.bottleG.clone();l.color.setHex(3432797),l.metalness=.32,l.roughness=.21,l.envMapIntensity=1.5;let c=new Be({map:Zs(512,384,f=>{["\u7FE1\u7FE0\u957F\u9888\u74F6","\u7EA2\u4E1D\u7ED2\u9879\u94FE\u5323","\u6D77\u6E2F\u66AE\u8272\u5377"].forEach((p,x)=>{let g=x*128;f.fillStyle="#bd914c",f.fillRect(0,g,512,128),f.strokeStyle="#48301e",f.lineWidth=4,f.strokeRect(7,g+7,498,114),f.fillStyle="#30190d",f.font="bold 54px serif",f.fillText("0"+(x+1),26,g+82),f.font="bold 44px serif",f.fillText(p,143,g+78)})}),metalness:.4,roughness:.48}),h=i.onyx.clone();h.map=Zs(512,512,f=>{let p=rg(512,1932),x=f.createImageData(512,512);for(let g=0;g<p.length;g++){let m=g%512,_=g>>9,y=Math.sin((m*2+_*3)*Math.PI/256+p[g]*.32),v=Math.max(0,1-Math.abs(y)*13),S=32+p[g]*9+v*49;x.data.set([S+v*27,S-2,S-3-v*12,255],g*4)}f.putImageData(x,0,0)}),h.map.repeat.set(.36,.36),h.emissiveMap=h.map,h.emissive.setHex(12036766),h.roughness=.38,h.envMapIntensity=.46,h.map.anisotropy=4,n.envMapIntensity=.58,n.emissive.setHex(2496777);for(let f of[h,n,a])f.userData.hall="trim",f.vertexColors=!0;let d=new Be({color:14068854,roughness:.38,emissive:14068856}),u=new Be({color:14142388,map:t,roughness:.94,emissive:4602674});return u.userData.box=!0,{painting:bM(),velvet:e,gilding:n,frost:r,label:o,brocade:a,enamel:l,catalog:c,blackStone:h,opal:d,plaster:u,panel:sg(!1),warmPanel:sg(!0)}}function cg(i,t,e,n,s){let{gilding:r,blackStone:o,wood:a,velvet:l,frost:c}=t;function h(f,p,x,g,m,_=0){let y=new $t(f,p);return y.position.set(x,g,m),y.rotation.z=_,i.add(y),y}let d=(f,p,x,...g)=>h(new Ke(f,p,x),...g),u=(f,p,...x)=>h(new yn(f,f,p,12),...x);d(e*2,s-3.4,.15,a,0,(s+3.4)/2,n-.075),d(.12,s-3.4,2*n,a,-e+.064,(s+3.4)/2,0),d(2*e,.68,.3,a,0,s-.34,-n+.15);for(let f=-5;f<=4;f++)d(.085,s,.15,r,f*2+1,s/2,-n+.12);for(let f=0;f<=7;f++){let p=-n+f*4;d(.32,8,.28,a,-e+.33,4,p),d(.05,7.85,.055,r,-e+.506,4,p);for(let x of[-1,1])for(let g=0;g<3;g++)!f&&x<0||f===7&&x>0||(d(.055,.92,.05,r,-e+.39,7.52-g*.25,p+x*(.44+g*.22)),d(.055,.05,.62,r,-e+.39,7.1-g*.25,p+x*(.26+g*.22)))}for(let[f,p,x]of[[.42,3.55,a],[.09,3.34,r],[.12,3.83,r],[.022,3.42,r]])d(2.94,f,2*n,x,e-1.47,p,0);for(let f=0;f<7;f++){let p=-n+2+f*4;d(.25,4.7,3.89,t.dark,e-.33,6.2,p);for(let x=-5;x<=5;x++)d(.19,3.6,.33,l,e-.57+.077*Math.cos(x*2),5.87,p+x*.3);for(let x of[-1,1])d(.52,3.1,.22,o,e-2.45,5.17,p+x*1.83),d(.05,3.1,.05,r,e-2.73,5.17,p+x*1.81);for(let x=0;x<16;x++){let g=(x+.5)*Math.PI/16,m=d(.48,.25,.385,x===7||x===8?r:o,e-2.47,6.68+1.79*Math.sin(g),p+1.79*Math.cos(g));m.rotation.x=Math.PI/2-g}d(.12,.09,4,r,e-2.82,4.79,p);for(let x=0;x<8;x++){let g=p-1.75+x*.5;d(.05,.97,.04,r,e-2.82,4.32,g);for(let m of[-1,1])d(.04,.51,.025,r,e-2.82,4.32,g+m*.12).rotation.x=m*.51}}for(let f of[-8,0,8]){d(13.9,.13,7.95,t.plaster,0,s-.075,f);for(let[p,x]of[a,r,t.opal,t.plaster,r].entries()){let g=13.8-p*.44,m=7.98-p*.44,_=s-.66+p*.114;for(let y of[-1,1])d(g,.15,.23,x,0,_,f+y*m/2),d(.23,.15,m,x,y*g/2,_,f)}u(.64,.12,r,0,s-.19,f),u(.46,.13,a,0,s-.29,f),u(.051,2.1,r,0,s-1.34,f);for(let[p,x]of[1.32,1.04,.74,.43].entries()){let g=s-2.43-p*.29;u(x+.02,.08,r,0,g,f),u(x-.1,.28,t.opal,0,g-.16,f),u(x,.039,r,0,g-.305,f);let m=36-6*p;for(let _=0;_<m;_++){let y=_*Math.PI*2/m,v=d(x*5/m,.29+.11*(_%2),.086,_%3?c:r,x*.96*Math.sin(y),g-.19,f+x*.96*Math.cos(y));v.rotation.y=y}}u(.19,.28,r,0,s-3.7,f)}for(let f of[-11,-3,5,11])for(let p of[-1,1]){let x=p*8;for(let g of[2.78,5.08,7.56])for(let m=-4;m<=4;m++){let _=m*.146;d(.032,.42,.04,r,x+.27*Math.sin(_),g+.27*Math.cos(_),f+.608,-_)}}for(let f of[-1,1])for(let p of[-11,-3,5,11]){let x=f*8;d(.19,.62,.06,r,x,2.24,p+.64);for(let g of[-1,0,1]){let m=g?.35:.51;u(.054,m,c,x+g*.122,2.15+m*.5,p+.727),u(.062,.066,r,x+g*.122,2.12,p+.727)}}for(let f of[-1,1]){let p=(v,S)=>{let M=Math.exp(-((S-2.55)**2)/3.2),b=4.04+1.23*M+.72*(1-S/8.65),w=v*26*Math.PI+.59*Math.sin(v*19+S*.34);return new L(f*(b+(10.94-b)*v),S,-n+.63+(.156-.068*M)*Math.cos(w))},x=new _e(1,1,104,28),g=x.attributes.position,m=x.attributes.uv;for(let v=0;v<g.count;v++){let S=p(f>0?m.getX(v):1-m.getX(v),m.getY(v)*8.65);g.setXYZ(v,S.x,S.y,S.z)}x.computeVertexNormals(),h(x,t.brocade,0,0,0);let _=Array.from({length:25},(v,S)=>{let M=p(S/24,2.6-.24*Math.sin(S*Math.PI/24));return M.z=-n+.754,M});h(new fs(new cs(_),28,.039,6),r,0,0,0);let y=Array.from({length:23},(v,S)=>p(0,S*8.65/22));h(new fs(new cs(y),34,.026,6),r,0,0,0);for(let v=0;v<4;v++){let S=f*(4.64-v*.42);d(.07,1.45,.07,r,S,7.68-v*.36,-n+.46),d(.94,.07,.07,r,S,6.99-v*.36,-n+.46)}}for(let f=0;f<3;f++){let p=9-f*.42,x=1.99-f*.23;d(p,.089,x,f===2?a:o,0,.26+f*.089,-n+x/2),d(p,.016,.026,r,0,.284+f*.089,-n+x+.008)}for(let f of[-1,1]){let p=f*3.59;d(.91,1,.91,o,p,.96,-n+1.16),d(1,.084,1,r,p,1.49,-n+1.16);let x=h(new us([[.16,0],[.12,.16],[.27,.39],[.29,.57],[.11,.76],[.16,.85]].map(g=>new mt(...g)),24),t.enamel,p,1.54,-n+1.16);for(let g of[.04,.84])u(.164,.03,r,p,x.position.y+g,-n+1.16)}for(let f of[-1,1])d(.34,.008,2*n,o,f*1.34,.005,0),d(.03,.012,2*n,r,f*1.19,.007,0)}function hg(){let i=Zs(256,2048,t=>{t.fillStyle="#571f26",t.fillRect(0,0,256,2048),t.strokeStyle="#926744",t.lineWidth=2;for(let r=-128;r<2176;r+=128){t.save(),t.translate(128,r),t.scale(1,.666);for(let o of[55,64,108,116])t.beginPath(),t.moveTo(-o,0),t.lineTo(0,o),t.lineTo(o,0),t.lineTo(0,-o),t.closePath(),t.stroke();t.restore()}t.fillStyle="#875c39";for(let r of[6,10,26,30,226,230,246,250])t.fillRect(r,0,2,2048);for(let r of[18,238])for(let o=0;o<2048;o+=24)t.strokeRect(r-4,o,8,17);let s=t.getImageData(0,0,256,2048);for(let r=0;r<2048;r++)for(let o=0;o<256;o++){let l=(.64+Th(9.82+2.36*o/256,27.8-27.6*r/2048)*1.03)*(1+.11*Math.sin(o*271+r*377)),c=(r*256+o)*4;for(let h=0;h<3;h++)s.data[c+h]*=l}t.putImageData(s,0,0)});return i.anisotropy=8,new Be({map:i,emissiveMap:i,emissive:3549223,roughness:.92})}var qa=new Ds(new Uint8Array([0,0,0,255]),1,1);qa.needsUpdate=!0;var Xe={tRefl:{value:qa},uReflMat:{value:new ee},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},Wa=new L,Eh=new L,Ah=new L,gf=new ee,Xa=new ai,ug=new Ne,ys=new Ne,Ch=class{constructor(){this.rt=new je(4,4,{type:hn,generateMipmaps:!0,minFilter:Mi}),this.cam=new sn,this.hide=[],this.scale=.5,this.on=!0,Xe.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(!this.on){Xe.uReflOn.value=0,Xe.tRefl.value=qa;return}let s=this.cam;n.updateMatrixWorld(),Wa.setFromMatrixPosition(n.matrixWorld),gf.extractRotation(n.matrixWorld),Eh.set(0,0,-1).applyMatrix4(gf).add(Wa),Ah.set(0,1,0).applyMatrix4(gf),s.position.set(Wa.x,-Wa.y,Wa.z),s.up.set(Ah.x,-Ah.y,Ah.z),s.lookAt(Eh.x,-Eh.y,Eh.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,Xe.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),Xa.set(new L(0,1,0),0).applyMatrix4(s.matrixWorldInverse),ys.set(Xa.normal.x,Xa.normal.y,Xa.normal.z,Xa.constant);let o=r.elements;ug.set((Math.sign(ys.x)+o[8])/o[0],(Math.sign(ys.y)+o[9])/o[5],-1,(1+o[10])/o[14]);let a=ys.dot(ug);Math.abs(a)>1e-5&&(ys.multiplyScalar(2/a),o[2]=ys.x,o[6]=ys.y,o[10]=ys.z+1-.003,o[14]=ys.w),s.projectionMatrixInverse.copy(r).invert(),Xe.uReflOn.value=0,Xe.tRefl.value=qa;for(let c of this.hide)c.visible=!1;let l=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(l);for(let c of this.hide)c.visible=!0;Xe.tRefl.value=this.rt.texture,Xe.uReflOn.value=1}dispose(){this.rt.dispose(),Xe.tRefl.value===this.rt.texture&&(Xe.tRefl.value=qa)}},dg=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function pg(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Xe,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+dg),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = max(0.03, roughnessFactor * (1.0 - uWet));`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
  float lkAO = texture2D(tAO, vLkW.xz / uWorld).r;
  // \u77F3\u6750\u62FC\u7F1D\uFF1AuSeam \u4E3A\u7816\u5757\u8FB9\u957F\uFF08\u7C73\uFF09\uFF0C0 \u8868\u793A\u4E0D\u753B
  float lkSeam = 0.0, lkFlow = 0.0;
  if (uSeam > 0.0) { vec2 sq = vLkW.xz / uSeam, sd = abs(fract(sq + 0.5) - 0.5) * uSeam, sw = max(fwidth(vLkW.xz), vec2(1e-4));
    float sx = 1.0 - smoothstep(0.0025, 0.0025 + sw.x * 1.5, sd.x), sz = 1.0 - smoothstep(0.0025, 0.0025 + sw.y * 1.5, sd.y);
    lkSeam = max(sx, sz);
    // \u6570\u636E\u6D41\uFF1A\u90E8\u5206\u62FC\u7F1D\u91CC\u6709\u9752\u8272\u5149\u8109\u51B2\u6CBF\u7F1D\u6D41\u52A8\uFF08\u6BCF\u6761\u7F1D\u968F\u673A\u51B3\u5B9A\u6709\u6CA1\u6709\u3001\u65B9\u5411\u548C\u901F\u5EA6\uFF09
    vec2 li = floor(sq + 0.5);
    float hx = fract(sin(li.x * 91.7 + 3.1) * 43758.5), hz = fract(sin(li.y * 57.3 + 8.9) * 43758.5);
    float px = fract(vLkW.z * 0.06 * sign(hx - 0.5) - uTime * (0.08 + 0.1 * hx) + hx * 7.0);
    float pz = fract(vLkW.x * 0.06 * sign(hz - 0.5) - uTime * (0.08 + 0.1 * hz) + hz * 7.0);
    float gx = (smoothstep(0.75, 0.97, px) - step(0.97, px)) * step(0.55, hx), gz = (smoothstep(0.75, 0.97, pz) - step(0.97, pz)) * step(0.55, hz);
    float wide = 1.0 - smoothstep(0.0, 0.03, min(sd.x, sd.y));
    lkFlow = max(sx * gx, sz * gz) + wide * max(gx * (1.0 - smoothstep(0.0, 0.03, sd.x)), gz * (1.0 - smoothstep(0.0, 0.03, sd.y))) * 0.12; }
  lkAO *= 1.0 - lkSeam * 0.8;
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.6);
  reflectedLight.indirectSpecular *= lkAO * mix(1.0, 0.12, uReflOn * min(1.0, uReflK * 1.5)); // \u6709\u771F\u5B9E\u5012\u5F71\u65F6\uFF0C\u73AF\u5883\u8D34\u56FE\u7684\u5047\u53CD\u5149\u5927\u5E45\u51CF\u5F31`).replace("#include <opaque_fragment>",`
  if (uReflOn > 0.5 && vLkR.w > 0.001) {
    vec2 ruv = clamp(vLkR.xy / max(vLkR.w, 1e-4) + (normal.xy - nonPerturbedNormal.xy) * 0.035, vec2(0.002), vec2(0.998));
    float rr = roughnessFactor;
    vec3 rc = min(textureLod(tRefl, ruv, min(rr * 6.0, 2.5)).rgb, vec3(1.6)); // \u9650\u4EAE\uFF0C\u907F\u514D\u7B52\u706F\u5012\u5F71\u53D8\u6210\u523A\u773C\u65B9\u5757
    if (any(isnan(rc)) || any(isinf(rc))) rc = vec3(0.0);
    float fr = pow(clamp(1.0 - saturate(dot(normal, normalize(vViewPosition + vec3(1e-7)))), 0.0, 1.0), 4.0);
    float s = uReflK * (1.0 - rr) * (1.0 - rr) * mix(0.16, 1.0, fr) * mix(0.55, 1.0, lkAO) * (1.0 - lkSeam * 0.7);
    outgoingLight = outgoingLight * (1.0 - s * 0.5) + rc * s;
  }
  outgoingLight += vec3(0.12, 1.3, 1.15) * (lkFlow * 1.6 + lkSeam * 0.02 * step(0.001, uSeam)); // \u6BCF\u6761\u7F1D\u90FD\u6709\u6697\u9752\u8272\u706F\u5E26\uFF0C\u90E8\u5206\u7F1D\u91CC\u518D\u8DD1\u5149\u8109\u51B2
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function mg(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=Xe.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+dg),e.fragmentShader=`varying vec3 vLkW;
`+e.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
  float lkAO = mix(0.45, 1.0, smoothstep(0.0, 0.7, vLkW.y)) * mix(0.6, 1.0, smoothstep(${3.4.toFixed(2)}, ${(3.4-.6).toFixed(2)}, vLkW.y));
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.5); reflectedLight.indirectSpecular *= lkAO;`+(t?`
  // \u91D1\u5C5E\u5899\u677F\u5206\u7F1D\uFF1A\u7AD6\u7F1D\u6BCF 1 \u7C73\uFF0C\u6A2A\u7F1D\u5728\u8E22\u811A\u7EBF\u3001\u8170\u7EBF\u548C\u9876\u7EBF\uFF1B\u7F1D\u672C\u8EAB\u538B\u6697\uFF0C\u7F1D\u4E0A\u6CBF\u7559\u4E00\u6761\u7EC6\u9AD8\u5149\u6A21\u62DF\u5012\u89D2
  float pwA = vLkW.x + vLkW.z, pfw = max(fwidth(pwA), 1e-4), pfy = max(fwidth(vLkW.y), 1e-4);
  float pvx = abs(fract(pwA + 0.5) - 0.5);
  float pv = 1.0 - smoothstep(0.004, 0.004 + pfw * 1.5, pvx);
  float ph = 0.0, pe = 0.0;
  for (int i = 0; i < 3; i++) { float y = i == 0 ? 0.12 : (i == 1 ? 1.05 : 2.75); float d = vLkW.y - y;
    ph = max(ph, 1.0 - smoothstep(0.004, 0.004 + pfy * 1.5, abs(d)));
    pe = max(pe, (1.0 - smoothstep(0.0, pfy * 1.5, abs(d - 0.009)))); }
  float pseam = max(pv, ph);
  reflectedLight.directDiffuse *= 1.0 - pseam * 0.85; reflectedLight.indirectDiffuse *= 1.0 - pseam * 0.85; reflectedLight.indirectSpecular *= 1.0 - pseam * 0.9;
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function gg(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function xg(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let a=0;a<46;a++)for(let l=0;l<46;l++)i.at(l,a)===1&&s.fillRect(l*8-1.5,a*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let a of i.colliders||[])a.y1>.25&&s.fillRect(a.x0*r-1,a.z0*r-1,(a.x1-a.x0)*r+2,(a.z1-a.z0)*r+2);if(s.filter="none",i.theme==="solstice"){let a=i.rooms[0],l=a.w*8,c=a.h*8,h=s.getImageData(a.x*8,a.y*8,l,c);for(let d=0;d<c;d++)for(let u=0;u<l;u++){let f=u/r,p=d/r,x=4*(u+d*l),g=.49+.21*Math.min(1,(l-u)/12);h.data[x]*=g+.71*Th(f,p)}s.putImageData(h,a.x*8,a.y*8)}let o=new Qn(n);return o.colorSpace=ui,o.flipY=!1,o.minFilter=Tn,o.generateMipmaps=!1,Xe.tAO.value&&Xe.tAO.value.dispose(),Xe.tAO.value=o,Xe.uWorld.value=92,o}var fg={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},MM=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,SM=`
uniform vec2 docks[2];
uniform float uTime, uRain, uLit, uFogK; uniform vec3 uTop, uHor, uHaze, uBld, uWin, uWin2, uAcc, uSunC, uSun;
varying vec3 vW, vN, vT; varying vec2 vUv;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);
}
vec3 sky(vec3 d) {
  float h = d.y;
  vec3 c = h > 0.0 ? mix(uHor, uTop, smoothstep(0.0, 0.45, h)) : mix(uHor * 0.6, uHaze * 0.35, smoothstep(0.0, -0.3, h));
  float s = max(dot(d, uSun), 0.0);
  return c + uSunC * (pow(s, 90.0) * 1.6 + pow(s, 7.0) * 0.18);
}
// \u4E00\u5C42\u697C\u7FA4\uFF1A\u7A97\u5916 D \u7C73\u5904\u4E00\u6392\u697C\uFF0CW \u5BBD\uFF0C\u697C\u9876\u9AD8\u5EA6\u5728 [hmin, hmax]\uFF1B\u8FD4\u56DE\u989C\u8272\u548C\u906E\u6321
vec4 layer(vec3 ro, vec3 rd, float D, float W, float hmin, float hmax, float sd, float fogK) {
  float dn = max(dot(rd, -vN), 1e-3), t = D / dn;
  vec3 p = ro + rd * t;
  float u = dot(p, vT) + sd * 997.0, id = floor(u / W), fu = fract(u / W);
  float top = mix(hmin, hmax, pow(max(h1(id + sd), 0.0), 1.7));
  if(uRain<.5){
    float side=abs(fu-.56);
    top-=floor(side*8.)*W*.18;
    if(side<.025) top+=W*.24;
  }
  float gap = 0.06 + 0.16 * h1(id * 3.1 + sd);
  vec2 g = vec2((fu - gap) / (1.0 - gap) * W / 3.2, p.y / 3.6), gi = floor(g), gf = fract(g);
  vec2 fw = fwidth(g); float aa = clamp(1.6 - max(fw.x, fw.y) * 2.2, 0.0, 1.0);   // \u8FDC\u5904\u7A97\u683C\u5C0F\u4E8E\u50CF\u7D20\u65F6\u6539\u6210\u5E73\u5747\u4EAE\u5EA6\uFF0C\u907F\u514D\u566A\u70B9
  float lit = step(1.0 - uLit * (0.55 + 0.45 * h1(id * 5.3)), h2(gi + id * 7.31 + sd));
  float wm = smoothstep(0.12, 0.2, gf.x) * smoothstep(0.88, 0.8, gf.x) * smoothstep(0.22, 0.3, gf.y) * smoothstep(0.86, 0.78, gf.y);
  vec3 wc = mix(uWin, uWin2, step(0.7, h2(gi * 1.37 + id))) * (0.45 + 0.9 * h2(gi.yx + id));
  vec3 detail = uBld * (0.75 + 0.5 * h1(id * 1.7)) * (1.0 - wm * 0.4) + wm * lit * wc;
  vec3 avg = uBld * 0.85 + uWin * uLit * 0.22;
  vec3 c = mix(avg, detail, aa);
  // \u697C\u9876\u822A\u7A7A\u706F / \u51A0\u9876\u706F\u5E26
  float crown = smoothstep(0.9, 0.0, abs(p.y - top + 1.2)) * step(0.5, h1(id * 9.7 + sd));
  c += uAcc * crown * 0.8;
  float cov = step(gap, fu) * step(p.y, top);
  if(uRain<.5) cov*=smoothstep(.12,.28,abs(dot(rd,vT)+.32));
  c = mix(c, uHaze, 1.0 - exp(-t * fogK));
  return vec4(c, cov);
}
void main() {
  vec3 rd = normalize(vW - cameraPosition);
  vec2 uv = vUv;
  // \u96E8\uFF1A\u73BB\u7483\u4E0A\u7684\u6C34\u73E0\uFF08\u9759\u6B62 + \u4E0B\u6ED1\uFF09\u6298\u5C04\u80CC\u540E\u7684\u753B\u9762
  vec2 off = vec2(0.0); float drop = 0.0;
  if (uRain > 0.5) {
    vec2 g = uv * vec2(26.0, 34.0), gi = floor(g), gf = fract(g) - 0.5;
    float r = h2(gi); vec2 c0 = vec2(h2(gi + 3.1), h2(gi + 7.7)) - 0.5;
    float d = length((gf - c0 * 0.6) * vec2(1.0, 0.8));
    float m = smoothstep(0.16 * r, 0.05 * r, d) * step(0.45, r);
    float col = floor(uv.x * 46.0), sp = 0.15 + 0.35 * h1(col);
    float y = fract(uv.y * 1.3 + uTime * sp + h1(col * 5.3));
    float sx = abs(fract(uv.x * 46.0) - 0.5);
    float slide = smoothstep(0.22, 0.05, sx) * smoothstep(0.0, 0.03, y) * smoothstep(0.09, 0.03, y) * step(0.82, h1(col * 1.9));
    float trail = smoothstep(0.12, 0.0, sx) * smoothstep(0.03, 0.4, y) * (1.0 - y) * step(0.82, h1(col * 1.9)) * 0.5;
    drop = max(m, max(slide, trail));
    off = (gf - c0 * 0.6) * m * 0.18 + vec2(0.0, 0.05) * slide;
    rd = normalize(rd + (vT * off.x + vec3(0.0, off.y, 0.0)) * 0.8);
  }
  vec3 c = sky(rd);
  if(uRain<.5){
    float wave=sin(rd.y*740.+sin(dot(rd,vT)*62.)+uTime*.68);
    c=mix(c,vec3(.69,.31,.14)+vec3(1.,.53,.22)*(.46+.13*wave),1.-smoothstep(-.075,-.04,rd.y));
  }
  vec4 L;
  L = layer(vW, rd, 620.0, 64.0, -40.0, 210.0, 3.0, 0.0011 * uFogK); c = mix(c, L.rgb, L.a);
  L = layer(vW, rd, 240.0, 42.0, -110.0, 95.0, 1.0, 0.0022 * uFogK); c = mix(c, L.rgb, L.a);
  if (uRain > 0.5) {
    float dn = max(dot(rd, -vN), 1e-3);
    // \u5168\u606F\u5E7F\u544A\u5854\uFF1A\u8FDC\u5904\u57CE\u5E02\u91CC\u7684\u9752\u8272\u5149\u67F1 + \u697C\u4F53\u4E0A\u7684\u5DE8\u5E45\u6EDA\u52A8\u5E7F\u544A\u5C4F
    { vec3 p = vW + rd * (430.0 / dn); float u = dot(p, vT);
      float du = abs(mod(u + 300.0, 900.0) - 450.0);
      float pill = (exp(-du / 3.5) * 1.3 + exp(-du / 28.0) * 0.22) * smoothstep(520.0, 60.0, p.y) * step(-60.0, p.y);
      c += uAcc * pill * (0.85 + 0.15 * sin(uTime * 2.3 + p.y * 0.05));
      float bu = mod(u + 700.0, 1300.0) - 650.0;
      float board = step(abs(bu), 26.0) * step(abs(p.y - 120.0), 30.0);
      vec3 ad = mix(vec3(1.6, 0.35, 0.9), uAcc, step(0.5, fract(uTime * 0.08))) * (0.55 + 0.45 * sin(p.y * 0.5 - uTime * 2.5)) * (0.7 + 0.3 * step(0.5, fract(bu * 0.12)));
      c = mix(c, ad * 0.5, board * 0.9); }
    // \u98DE\u884C\u5668\uFF1A\u51E0\u6761\u822A\u9053\u4E0A\u7684\u8F66\u706F\uFF08\u524D\u767D\u540E\u7EA2\uFF09+ \u6DE1\u6DE1\u7684\u5C3E\u8FF9
    { vec3 p = vW + rd * (170.0 / dn); float u = dot(p, vT);
      for (int i = 0; i < 6; i++) {
        float fi = float(i), ly = 25.0 + fi * 16.0 + h1(fi * 4.1) * 8.0, sp = (h1(fi * 2.7) - 0.5) * 90.0, dir = sign(sp);
        float x = mod(uTime * sp + h1(fi * 9.3) * 1600.0, 1600.0) - 800.0;
        float du = mod(u - x + 800.0, 1600.0) - 800.0, dy = p.y - ly;
        float head = exp(-(du * du + dy * dy * 4.0) * 0.6), tail = exp(-((du + dir * 2.4) * (du + dir * 2.4) + dy * dy * 4.0) * 0.8);
        float trail = exp(-dy * dy * 3.0) * smoothstep(0.0, -40.0, du * dir) * smoothstep(-60.0, -40.0, du * dir) * 0.05;
        c += vec3(2.2, 2.4, 2.5) * head + vec3(2.5, 0.2, 0.15) * tail + uAcc * trail;
      } }
  }
  L = layer(vW, rd, 90.0, 30.0, -160.0, 15.0, 2.0, 0.004 * uFogK); c = mix(c, L.rgb, L.a);
  if(uRain<.5){
    vec2 p=vec2(dot(rd,vT),rd.y)/max(.15,dot(rd,-vN));
    p.x=mod(p.x-uTime*.012+1.,2.)-1.;
    p.y-=.113;
    if(vW.z<4.05&&vW.x>34.&&vW.x<56.){
      p.x=mod(dot(rd,vT)/max(.15,dot(rd,-vN))-uTime*.012+1.,2.)-1.;
      p*=1.53;
    }
    float d=length(p/vec2(.132,.033));
    float hull=1.-smoothstep(.97,1.04,d);
    float fins=step(abs(p.x+.112),.018)*step(abs(p.y),.04);
    float cabin=step(abs(p.x-.015),.042)*step(abs(p.y+.032),.008);
    c=mix(c,vec3(.57,.48,.42)*(.91+p.y*9.+.06*cos(p.x*190.)),max(hull,max(fins,cabin))*.92);
    // \u505C\u9760\u98DE\u8247\u5728\u7A97\u5916\u72EC\u7ACB\u6DF1\u5EA6\u5E73\u9762\u4E0A\u6295\u5F71\uFF0C\u8FD1\u7A97\u79FB\u52A8\u65F6\u4FDD\u6301\u8FDE\u7EED\u89C6\u5DEE
    for(int i=0;i<2;i++){
      vec2 rel=vW.xz-docks[i];
      if(dot(rel,rel)>81.)continue;
      vec3 hit=vW+rd*(14./max(.05,-dot(rd,vN)));
      vec2 q=vec2(dot(hit.xz-docks[i],vT.xz)-1.9,hit.y-4.1);
      q.y-=q.x*.065;
      float radius=length(q/vec2(8.2,1.94));
      float skin=1.-smoothstep(.988,1.,radius);
      float ribs=step(.955,fract(q.x*.74));
      float shine=pow(max(0.,1.-abs(q.y-.58)*1.3),3.);
      vec3 silver=vec3(.47,.45,.43)*(.74+q.y*.29+.08*cos(q.y*13.)-.36*ribs)+vec3(.94,.73,.46)*shine;
      if(abs(q.x+6.6)<.75&&abs(q.y)<2.06)c=vec3(.26,.22,.21);
      c=mix(c,silver,skin);
      if(abs(q.x)<2.8&&abs(q.y+1.97)<.29)c=vec3(.13,.11,.08)+vec3(.99,.52,.18)*step(.38,fract(q.x*2.7))*step(abs(q.y+1.97),.095);
    }
  }
  if (uRain > 0.5) {
    // \u8FDC\u5904\u7684\u96E8\u4E1D
    vec2 q = vec2(uv.x * 140.0 + uv.y * 4.0, uv.y * 7.0 + uTime * 5.5);
    float ln = step(0.93, h2(floor(q))) * smoothstep(0.5, 0.1, abs(fract(q.x) - 0.5)) * smoothstep(0.0, 0.4, fract(q.y)) * smoothstep(1.0, 0.6, fract(q.y));
    c += uHaze * ln * 1.4;
    c = mix(c, c * 0.65 + uHaze * 0.25, drop * 0.6);
    c += vec3(0.35, 0.5, 0.52) * drop * 0.03;
  }
  // \u73BB\u7483\u672C\u8EAB\uFF1A\u8FB9\u7F18\u7565\u6697\u3001\u5FAE\u5F31\u53CD\u5149
  float edge = smoothstep(0.0, 0.03, uv.x) * smoothstep(1.0, 0.97, uv.x) * smoothstep(0.0, 0.03, uv.y) * smoothstep(1.0, 0.97, uv.y);
  c *= mix(0.55, 1.0, edge);
  if(uRain<.5 && vW.z<32.01 && vW.x>33.99 && vW.x<56.01 && (vW.z<4.05||vW.x<34.24)){
    // \u66DD\u5149\u538B\u7F29\u4FDD\u7559\u843D\u65E5\u4E91\u5C42\u4E0E\u697C\u7FA4\u7684\u533A\u522B
    vec2 weather=rd.xz/max(rd.y+.18,.15)*vec2(3.4,6.2);
    float mist=.6*skyNoise(weather)+.28*skyNoise(weather*2.7)+.12*skyNoise(weather*6.1);
    float cloud=smoothstep(.04,.31,rd.y)*smoothstep(.41,.74,mist)*.225;
    c=vec3(.87,.75,.66)*max(c+cloud,vec3(.0))/(vec3(1.)+max(c,vec3(0.))*.61);
  }
  c += uHaze * 0.04 * pow(clamp(1.0 - abs(dot(rd, vN)), 0.0, 1.0), 3.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(8.0)), 1.0);
  #include <colorspace_fragment>
}`,Rh=[];function yg(i,t){let e=fg[i]||fg.solstice,n=r=>new L(...r),s=new cn({uniforms:{docks:{value:t.filter(r=>r.active).map(r=>new mt(r.x*2,r.y*2))},uTime:{value:0},uRain:{value:e.rain},uLit:{value:e.lit},uFogK:{value:e.fog},uTop:{value:n(e.top)},uHor:{value:n(e.hor)},uHaze:{value:n(e.haze)},uBld:{value:n(e.bld)},uWin:{value:n(e.win)},uWin2:{value:n(e.win2)},uAcc:{value:n(e.acc)},uSunC:{value:n(e.sun)},uSun:{value:new L(-40,7,-25).normalize()}},vertexShader:MM,fragmentShader:SM});return Rh.push(s),Rh.length>3&&Rh.shift(),s}function vg(i){Xe.uTime.value+=i;for(let t of Rh)t.uniforms.uTime.value+=i;for(let t of Tr)t(Xe.uTime.value)}function _g(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=Xe.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var Tr=[],xf=[],mo=i=>xf.push(i),bg=()=>xf.splice(0);function Mg(){Tr.length=0,xf.length=0}function Sg(){return new cn({uniforms:{time:Xe.uTime},transparent:!0,depthWrite:!1,side:An,blending:ti,vertexShader:`uniform float time;varying float edge,height;
    void main(){
      vec3 p=position;
      p.y+=sin(time*1.35)*.095;
      vec4 v=modelViewMatrix*vec4(p,1.);
      height=p.y;
      edge=1.-abs(dot(normalize(normalMatrix*normal),normalize(-v.xyz)));
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`uniform float time;varying float edge,height;
    void main(){
      float a=.26+1.26*edge*edge+.04*sin(height*170.-time*2.)+.035*sin(time*1.35);
      gl_FragColor=vec4(vec3(.86,.95,1.)*a,1.);
    }`})}function wg(i,t,e){let n=new En(new Ke,new cn({uniforms:{time:Xe.uTime},vertexShader:`uniform float time;varying vec3 tint;
    void main(){
      float k=float(gl_InstanceID);
      vec3 v=(instanceMatrix*vec4(position,1.)).xyz;
      float burst=step(.92,fract(sin(k*4.4+floor(time*8.))*345.2));
      v.y+=.125*sin(k+time*.8);
      v.x+=.16*burst*sin(k*31.);
      tint=mix(vec3(.025,.056,.075),vec3(.39,.62,.75),abs(normal.y));
      if(mod(k,7.)<1.)tint=vec3(.62,.95,1.);
      tint+=burst*vec3(.73,.04,.48);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),156),s=new Ue;for(let o=0;o<n.count;o++){let a=o*2.39996,l=.59+1.02*(o%23)/23;s.position.set(Math.sin(a)*l,.22+2.94*(o*17%157)/157,Math.cos(a)*l),s.scale.setScalar(.025+.12*(o%13)/13),s.rotation.set(.34*Math.sin(a),a,.33*Math.cos(a)),s.updateMatrix(),n.setMatrixAt(o,s.matrix)}n.position.set(t,0,e),i.add(n);let r=new $t(new yn(1.48,1.48,3.4,36,1,!0),new cn({uniforms:{time:Xe.uTime},transparent:!0,depthWrite:!1,side:gn,blending:ti,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform mat4 modelMatrix; varying vec3 v;uniform float time;
    void main(){
      vec2 eye=cameraPosition.xz-modelMatrix[3].xz;
      float d=(v.x*eye.y-v.z*eye.x)/max(.001,length(eye-v.xz));
      float seed=fract(sin(floor(v.y*34.)+floor(time*9.))*193.21);
      float jump=step(.84,seed);
      d+=jump*(seed-.92)*3.;
      float scan=.86+.14*sin(v.y*301.+time*7.);
      float offset=.018+jump*.21;
      vec3 bands=abs(vec3(d-offset,d+offset,d));
      vec3 rgb=exp(-bands*5.)*1.7+vec3(2.4*exp(-abs(d)*10.));
      rgb+=jump*vec3(.34,.55,.72)*(1.-smoothstep(.2,1.3,abs(d)));
      gl_FragColor=vec4(scan*rgb,1.);
    }`}));r.position.set(t,3.4/2,e),i.add(r)}function Tg(){return new cn({uniforms:{uTime:Xe.uTime},vertexShader:"varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vL, vWP, vWN;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  float ang = atan(vL.z, vL.x) / 6.2832 + 0.5;
  vec2 g = vec2(ang * 18.0, vL.y * 9.0 - uTime * (0.9 + 0.5 * h2(vec2(floor(ang * 18.0), 1.0)))), gi = floor(g), gf = fract(g) - 0.5;
  float r = h2(gi) * 0.2, b = smoothstep(r, r - 0.06, length(gf + (vec2(h2(gi + 2.3), h2(gi + 5.1)) - 0.5) * 0.4)) * step(0.55, h2(gi + 9.0));
  float y = clamp(vL.y / 1.6 + 0.5, 0.0, 1.0);
  vec3 c = mix(vec3(0.015, 0.2, 0.22), vec3(0.04, 0.5, 0.48), y) * (0.7 + 0.3 * sin(vL.y * 6.0 + uTime * 1.5));
  float fr = pow(clamp(1.0 - abs(dot(normalize(vWN), normalize(cameraPosition - vWP))), 0.0, 1.0), 2.0);
  c += vec3(0.5, 1.2, 1.1) * b * 0.9 + vec3(0.1, 0.6, 0.55) * fr * 0.4;
  gl_FragColor = vec4(c, 0.35 + b * 0.5 + fr * 0.3);
  #include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1})}function Eg(i=.9){return new cn({uniforms:{uTime:Xe.uTime,tRefl:Xe.tRefl,uReflMat:Xe.uReflMat,uReflOn:Xe.uReflOn,uDepth:{value:i}},vertexShader:"uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 V = normalize(vWP - cameraPosition);
  float wav = sin(vWP.x * 3.1 + uTime * 0.9) * sin(vWP.z * 2.7 - uTime * 0.7);
  vec3 rd = normalize(V + vec3(wav * 0.015, 0.0, wav * 0.015));
  float t = uDepth / max(-rd.y, 0.05);
  vec3 B = vWP + rd * t;
  // \u6C60\u5E95\uFF1A\u6A2A\u5411\u51B7\u5374\u7BA1 + \u7F51\u683C\u5730\u677F + \u7126\u6563\u5149\u6591
  // \u7BA1\u9053\uFF1A\u622A\u9762\u5F53\u5706\u67F1\u6253\u5149\uFF08\u9876\u90E8\u9AD8\u5149\u3001\u4E24\u4FA7\u53D8\u6697\uFF09\uFF0C\u7BA1\u9053\u4E4B\u95F4\u662F\u53D1\u5149\u7684\u51B7\u5374\u6DB2
  float pc = (fract(B.z * 0.9) - 0.5) / 0.9, pr = 0.16, pin = 1.0 - smoothstep(pr - 0.01, pr, abs(pc));
  float sh = sqrt(max(0.0, 1.0 - (pc / pr) * (pc / pr)));
  float band = step(0.93, fract(B.x * 0.8)) * pin;
  float ca = sin(B.x * 6.0 + uTime * 1.3 + sin(B.z * 5.0 - uTime)) * sin(B.z * 6.5 - uTime * 1.1 + sin(B.x * 4.0 + uTime * 0.7));
  vec3 liq = vec3(0.01, 0.06, 0.065) + vec3(0.02, 0.22, 0.2) * smoothstep(0.4, 1.0, ca) + vec3(0.03, 0.35, 0.32) * (1.0 - smoothstep(0.0, 0.06, abs(abs(pc) - pr - 0.02)));
  vec3 pipeC = vec3(0.03, 0.045, 0.05) * (0.3 + sh) + vec3(0.12, 0.2, 0.2) * pow(max(sh, 0.0), 12.0) + vec3(0.1, 0.9, 0.8) * band * 0.5;
  vec3 bot = mix(liq, pipeC, pin);
  vec3 c = bot * exp(-t * 0.5) + vec3(0.004, 0.02, 0.022) * (1.0 - exp(-t * 0.5));
  // \u73BB\u7483\u9762\u677F\u5206\u683C\uFF081 \u7C73\uFF09
  vec2 sd = abs(fract(vWP.xz + 0.5) - 0.5); float seam = 1.0 - smoothstep(0.004, 0.012, min(sd.x, sd.y));
  float fr = 0.06 + 0.9 * pow(clamp(1.0 - max(-V.y, 0.0), 0.0, 1.0), 5.0);
  if (uReflOn > 0.5 && vR.w > 0.001) c = mix(c, min(texture2D(tRefl, clamp(vR.xy / max(vR.w, 1e-4) + wav * 0.004, vec2(0.002), vec2(0.998))).rgb, vec3(1.6)), fr);
  c = mix(c, vec3(0.01, 0.015, 0.016), seam * 0.85);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`})}var Ut=Math.random,Xn=mt,Re=i=>new Be(i),Ks=(i,t,e)=>new ke({color:new Gt(i,t,e)});function Ye(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function wM(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function Ri(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let o=(Ut()-.5)*n;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}i.putImageData(s,0,0)}function Ya(i,t,e,n,s,r){let o=wM(e);return{map:un(t,r,!0),normalMap:Jn(o,i,s,r),roughnessMap:n?un(n,r):null}}function TM(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let h=-20;h<=20;h++){let d=c*128+h*32,u=-c*128+h*32;for(let f of[[d,u,128,32],[d+128,u+32-128,32,128]]){let p=(f[0]%512+512)%512,x=(f[1]%512+512)%512,g=p+","+x+","+f[2];n.has(g)||(n.add(g),s.push([p,x,f[2],f[3]]))}}let r=(c,h)=>{for(let d of s)for(let u of[0,-512])for(let f of[0,-512])h(c,d[0]+u,d[1]+f,d[2],d[3])},o=Ye(512,512,c=>{for(let h of s)h.c=`hsl(${24+Ut()*9},${38+Ut()*16}%,${25+Ut()*13}%)`;r(c,(h,d,u,f,p)=>{let x=s.find(m=>(m[0]-d)%512===0&&(m[1]-u)%512===0&&m[2]===f);h.fillStyle=x.c,h.fillRect(d,u,f,p),h.save(),h.beginPath(),h.rect(d,u,f,p),h.clip();let g=f>p;for(let m=0;m<7;m++){h.strokeStyle=`rgba(${Ut()<.5?"35,18,8":"120,72,38"},${.12+Ut()*.18})`,h.lineWidth=.6+Ut()*1.4,h.beginPath();let _=Ut()*(g?p:f),y=.02+Ut()*.05,v=1+Ut()*2,S=Ut()*6;for(let M=0;M<=(g?f:p);M+=4)g?h.lineTo(d+M,u+_+Math.sin(M*y+S)*v):h.lineTo(d+_+Math.sin(M*y+S)*v,u+M);h.stroke()}h.restore(),h.strokeStyle="rgba(18,9,4,.75)",h.lineWidth=1.5,h.strokeRect(d+.5,u+.5,f-1,p-1)}),Ri(c,512,512,10)}),a=Ye(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(h,d,u,f,p)=>{h.fillStyle=`rgb(${215+Ut()*40|0},0,0)`,h.strokeStyle="#000",h.lineWidth=2.5,h.strokeRect(d,u,f,p)})}),l=Ye(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(h,d,u,f,p)=>{h.strokeStyle="rgb(220,220,220)",h.lineWidth=2,h.strokeRect(d,u,f,p)}),Ri(c,512,512,30)});return Ya(512,o,a,l,3,1)}function vf(i="solstice"){let n=i==="matrix",s=(l,c,h)=>{let d=n?6:4;for(let u=0;u<d;u++){let f=c+Ut()*256,p=h+Ut()*256,x=Ut()*6.28,g=[];for(let _=0;_<70;_++)g.push([f,p]),x+=(Ut()-.5)*.5,f+=Math.cos(x)*6,p+=Math.sin(x)*6;let m=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[_,y]of m)l.lineWidth=_*(.5+Ut()),l.strokeStyle=y,l.beginPath(),g.forEach(v=>l.lineTo(v[0],v[1])),l.stroke()}},r=Ye(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let d=c*256,u=h*256,f=l.createLinearGradient(d,u,d+256,u+256);if(n){let p=26+Ut()*10;f.addColorStop(0,`rgb(${p},${p+5},${p+7})`),f.addColorStop(1,`rgb(${p-6},${p-1},${p+1})`)}else{let p=222+Ut()*10;f.addColorStop(0,`rgb(${p},${p-8},${p-18})`),f.addColorStop(1,`rgb(${p-12},${p-20},${p-32})`)}l.fillStyle=f,l.fillRect(d,u,256,256),l.save(),l.beginPath(),l.rect(d,u,256,256),l.clip(),l.filter="blur(3px)";for(let p=0;p<4;p++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+Ut()*35|0},${145+Ut()*30|0},${100+Ut()*25|0},0.08)`,l.beginPath(),l.ellipse(d+Ut()*256,u+Ut()*256,28+Ut()*55,16+Ut()*38,Ut()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,d,u),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ri(l,512,512,4)}),o=Ye(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),a=Ye(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let d=(n?42:32)+(Ut()*(n?16:24)|0);l.fillStyle=`rgb(${d},${d},${d})`,l.fillRect(c*256,h*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(Ut()*512,Ut()*512,30+Ut()*75,16+Ut()*40,Ut()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ri(l,512,512,n?12:10)});return Ya(512,r,o,a,n?2.6:2,1)}function EM(){let t=Ye(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,o,a)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,o),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,a*.55,a*.18,a*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,o,a*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,o,a*.14,0,7),n.fill()};s(128,128,44);for(let[r,o]of[[0,0],[256,0],[0,256],[256,256]])s(r,o,30);n.fillStyle="#ababab";for(let[r,o]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,o,6,0,7),n.fill();Ri(n,256,256,34)}),e=ni(256,{blur:0});return{map:un(t,2,!0),normalMap:Jn(e,256,2.2,2),roughnessMap:null}}function AM(){let e=Ye(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32){let l=228+Ut()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(a+1.5,o+1.5,29,29)}Ri(r,256,256,6)}),n=Ye(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)r.fillRect(a+2,o+2,28,28)}),s=Ye(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)r.fillRect(a+2,o+2,28,28)});return Ya(256,e,n,s,2,1)}var Ph={};function Ig(i="solstice"){if(Ph[i])return Ph[i];let t=i==="matrix",e=EM(),n=TM(),s=vf(i),r=AM();return Ph[i]=[Re({...e,roughness:.97,normalScale:new Xn(.7,.7)}),Re({...n,roughness:1,normalScale:new Xn(.6,.6),envMapIntensity:1.15}),Re({...s,roughness:1,normalScale:new Xn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Re({...r,color:t?new Gt(2239534):new Gt(16777215),roughness:t?.5:1,normalScale:new Xn(.6,.6),envMapIntensity:t?1.4:.8})],Ph[i]}var Ih={};function Lg(i="solstice"){if(Ih[i])return Ih[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,o=Math.round(e-1*n),a=o+12,l=e-22,c=(p,x,g)=>{p.save(),p.translate(x,g),p.scale(1,s),p.beginPath();for(let m of[1,-1])p.moveTo(0,-46),p.bezierCurveTo(m*34,-34,m*38,2,m*10,12),p.bezierCurveTo(m*34,20,m*22,44,0,50);p.fill(),p.beginPath(),p.arc(0,-56,6,0,7),p.fill(),p.lineWidth=3;for(let m of[1,-1])p.beginPath(),p.arc(m*30,-6,10,.5,5.6),p.stroke(),p.beginPath(),p.moveTo(m*8,54),p.quadraticCurveTo(m*30,64,m*44,52),p.stroke();p.restore()},h=(p,x,g,m,_,y,v,S)=>{if(p.fillStyle=x,p.fillRect(0,0,e,o),S){p.save(),p.beginPath(),p.rect(0,r,e,o-r),p.clip();for(let M=0;M<8;M++)for(let b=-1;b<5;b++)S(p,b*128+M%2*64+64,r+30+M*128*s);p.restore()}p.fillStyle=g,p.fillRect(0,0,e,r),p.fillStyle=m,p.fillRect(0,o,e,a-o),p.fillStyle=_,p.fillRect(0,a,e,l-a);for(let M of[18,e/2+10])p.fillStyle=y,p.fillRect(M,a+14,e/2-28,l-a-28);p.fillStyle=v,p.fillRect(0,l,e,e-l)},d=Ye(e,e,p=>{if(t){h(p,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),p.save(),p.beginPath(),p.rect(0,r,e,o-r),p.clip();for(let m=0;m<14;m++){let _=Ut()*e,y=r+Ut()*(o-r),v=Math.PI*.48+(Ut()-.5)*.6;p.strokeStyle=m%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",p.lineWidth=1.2+Ut()*2.8,p.beginPath();for(let S=0;S<45;S++)p.lineTo(_,y),v+=(Ut()-.5)*.4,_+=Math.cos(v)*6,y+=Math.sin(v)*6;p.stroke()}p.restore(),p.fillStyle="rgba(6,10,11,0.55)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,o-r);p.fillStyle="rgba(130,114,78,0.28)",p.fillRect(0,r,e,2),p.fillRect(0,o+2,e,2)}else{h(p,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(m,_,y)=>{m.fillStyle="rgba(155,115,62,.14)",m.strokeStyle="rgba(155,115,62,.14)",c(m,_,y)}),p.fillStyle="rgba(110,82,52,.14)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,o-r);p.fillStyle="#c89e52",p.fillRect(0,r,e,3),p.fillStyle="#2c180c",p.fillRect(0,o-3,e,3),p.fillRect(0,a-2,e,3),p.fillStyle="rgba(255,220,160,.28)",p.fillRect(0,o+2,e,2)}let x=p.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),p.fillStyle=x,p.fillRect(0,0,e,72);let g=p.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),p.fillStyle=g,p.fillRect(0,e-56,e,56),Ri(p,e,e,6)}),u=Ye(e,e,p=>h(p,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,m)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,m)})),f=Ye(e,e,p=>h(p,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Ih[i]=Re({...Ya(e,d,u,f,5,1),roughness:1,normalScale:new Xn(.8,.8),envMapIntensity:t?1.25:.9}),Ih[i]}var Lh={};function Dg(i="solstice"){if(Lh[i])return Lh[i];let t=i==="matrix",e=256,n=26,s=Ye(e,e,o=>{o.fillStyle=t?"#131a1c":"#efe5d2",o.fillRect(0,0,e,e);let a=o.createLinearGradient(0,n,0,e-n);t?(a.addColorStop(0,"#0c1113"),a.addColorStop(.2,"#182124"),a.addColorStop(1,"#131a1c")):(a.addColorStop(0,"#bfa98c"),a.addColorStop(.16,"#f2e8d4"),a.addColorStop(1,"#e6dac4")),o.fillStyle=a,o.fillRect(n,n,e-2*n,e-2*n),o.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",o.lineWidth=2.5,o.strokeRect(n,n,e-2*n,e-2*n),o.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),Ri(o,e,e,5)}),r=Ye(e,e,o=>{o.fillStyle="#fff",o.fillRect(0,0,e,e),o.fillStyle="#555",o.fillRect(n,n,e-2*n,e-2*n),o.fillStyle="#888",o.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return Lh[i]=Re({...Ya(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Xn(.7,.7)}),Lh[i]}var go=null;function _f(){if(go)return go;let i=(p,x)=>Ye(256,256,(g,m,_)=>{g.fillStyle=p,g.fillRect(0,0,m,_);for(let y=0;y<80;y++){let v=Ut()*_,S=2+Ut()*6,M=.01+Ut()*.03,b=Ut()*6;g.strokeStyle=`rgba(${Ut()<.6?x:"160,110,70"},${.12+Ut()*.25})`,g.lineWidth=.6+Ut()*2,g.beginPath();for(let w=0;w<=m;w+=4)g.lineTo(w,v+Math.sin(w*M+b)*S);g.stroke()}Ri(g,m,_,8)}),t=ni(128,{blur:1}),e=ni(128,{blur:0}),n=Jn(t,128,1.5,3),s=Jn(e,128,2.5,12),r=$s(t,128,.5,.25,3),o=p=>(p.userData.box=!0,p),a=o(Re({map:un(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Xn(.2,.2),envMapIntensity:1.1})),l=o(Re({map:un(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Xn(.2,.2)})),c=p=>o(Re({color:p,roughness:.95,normalMap:s,normalScale:new Xn(.5,.5)})),h=vf(),d=vf("matrix"),u=un(Ye(512,512,(p,x,g)=>{p.fillStyle="#0b1012",p.fillRect(0,0,x,g);for(let m=0;m<16;m++){let _=m*32+2;p.fillStyle=m%3===0?"#141c1f":"#101618",p.fillRect(8,_,x-16,28),p.strokeStyle="#222e32",p.lineWidth=1,p.strokeRect(8,_,x-16,28),p.fillStyle="#070a0b";for(let y=22;y<x-110;y+=14)p.fillRect(y,_+7,8,14);for(let y=0;y<4;y++){let v=x-92+y*18,S=Ut();p.fillStyle=S<.55?"#4ce8d8":S<.8?"#58e078":"#e8a848",p.fillRect(v,_+11,5,5)}}}),1,!0),f=un(Ye(256,192,(p,x,g)=>{p.fillStyle="#081416",p.fillRect(0,0,x,g),p.strokeStyle="#2b7a74",p.lineWidth=2,p.strokeRect(6,6,x-12,g-12),p.fillStyle="#4ce0cf",p.fillRect(14,14,x-28,18),p.fillStyle="#081416",p.font="bold 11px monospace",p.fillText("MATRIX // NODE_60F",20,27),p.fillStyle="rgba(76,224,207,0.75)";for(let m=0;m<6;m++)p.fillRect(16,44+m*16,80+m*53%110,6);p.strokeStyle="#6cf5e6",p.lineWidth=2,p.beginPath();for(let m=16;m<x-16;m+=6)p.lineTo(m,158+Math.sin(m*.08)*12);p.stroke()}),1,!0);return go={onyx:o(Re({roughness:.27,map:un(Ye(512,512,p=>{p.fillStyle="#191719",p.fillRect(0,0,512,512);for(let x=0;x<44;x++){p.strokeStyle=x%5?"#413734":"#bb9157",p.lineWidth=x%5?2:.9;let g=Ut()*900-180;p.beginPath();for(let m=0;m<=512;m+=8)p.lineTo(m,g),g+=Ut()*14-10;p.stroke()}Ri(p,512,512,9)}),1,!0)})),wood:a,oak:l,dark:o(Re({map:a.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Xn(.2,.2)})),leather:o(Re({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Xn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:o(Re({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Xn(.3,.3)})),darkMarble:o(Re({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,roughness:1,normalScale:new Xn(.4,.4),envMapIntensity:1.3})),darkMetal:Re({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Xn(.18,.18)}),rackFace:Re({map:u,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Re({map:f,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Re({color:13936212,metalness:.95,roughness:.24}),steel:Re({color:9409947,metalness:.85,roughness:.35}),black:Re({color:1908257,metalness:.6,roughness:.45}),ceramic:Re({color:1710620,roughness:.25}),white:Re({color:16052714,roughness:.3}),plant:Re({color:2905128,roughness:.7}),green:Re({color:4147770,roughness:.7}),red:Re({color:9053216,roughness:.5}),amber:Re({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Re({color:1853988,roughness:.08,emissive:666128}),bottleC:Re({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:gg(Re({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:Ks(2.2,1.45,.8),bulb:Ks(3.6,2.6,1.6),led:Ks(2.1,1.4,.85),cyanLed:Ks(.45,2.05,1.95),whiteLed:Ks(1.85,2.15,2.2),back:Ks(1.1,.62,.32),candle:Ks(3,1.6,.6),screen:Ks(.4,1.4,2.6)},Object.assign(go,lg(go)),go}var an=(i,t,e,n=.04)=>new qs(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),Q=(i,t,e)=>new Ke(i,t,e),se=(i,t,e=16,n=i,s=!1)=>new yn(n,i,t,e,1,s),$a=(i,t=20)=>new us(i.map(e=>new Xn(e[0],e[1])),t);function k(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,d=1){let u=new $t(t,e);return u.position.set(n,s,r),u.rotation.set(o,a,l),u.scale.set(c,h,d),i.add(u),u}function qn(i,t,e,n){let s=new De;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function Ag(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),o=Math.abs(e.getY(s)),a=Math.abs(e.getZ(s));n[s*2]=r>=o&&r>=a?t.getZ(s):t.getX(s),n[s*2+1]=o>r&&o>a?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Ce(n,2))}function bf(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[],r=[],o=new Set;i.traverse(a=>{a.userData.dyn&&(r.push(a),a.traverse(l=>o.add(l)))}),i.traverse(a=>{if(!a.isMesh||o.has(a))return;let l=a.geometry.clone();if(!l.index){let c=l.attributes.position.count,h=c>65535?new Uint32Array(c):new Uint16Array(c);for(let d=0;d<c;d++)h[d]=d;l.setIndex(new Ce(h,1))}l.applyMatrix4(a.matrixWorld);for(let c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);l.attributes.uv||Ag(l),n.has(a.material)||n.set(a.material,[]),n.get(a.material).push(l),s.push(a.geometry)});for(let[a,l]of n){let c=Sr(l);a.userData.box&&Ag(c),a.userData.hall&&ag(c,a),l.forEach(d=>d.dispose());let h=new $t(c,a);h.receiveShadow=!0,h.castShadow=e,t.add(h)}s.forEach(a=>a.dispose());for(let a of r)a.matrixWorld.decompose(a.position,a.quaternion,a.scale),t.add(a)}function Rg(i,t,e,n,s){let r=qn(i,e,n,s);k(r,an(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[o,a]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])k(r,se(.018,.44,8),t.wood,o,.22,a);k(r,an(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),k(r,Q(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),k(r,Q(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var RM=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],Dh=null;function Cg(){return Dh||(Dh={cradle:Sg(),liquid:Tg()},Dh)}var Fh={column(i,t){t={...t,brass:t.gilding,onyx:t.blackStone},Fh.pillar(i,t,"solstice"),k(i,Q(1.14,5.6,1.14),t.onyx,0,6.2);for(let e of[4.1,7.88,8.05,8.28,8.6]){let n=1.2+Math.max(0,e-7.9);k(i,Q(n,.12,n),t.brass,0,e)}for(let e=0;e<4;e++){let n=qn(i,0,0,e*Math.PI/2);for(let s of[-1,1]){for(let r of[.46,.53])k(n,Q(.027,4.7,.04),t.brass,r*s,5.61,.58);for(let r of[4.7,4.84,7.2,7.34])k(n,Q(.74,.055,.04),t.brass,s*.24,r,.58,0,0,s*.86)}}},velvet(i,t,e,n){for(let s of[-.61,0,.61]){let r=qn(i,s,0,Math.sin(n.y*8+s)*.052);k(r,Q(.53,.12,.48),t.velvet,0,.46);let o=new hs;o.moveTo(-.235,.46),o.lineTo(-.27,.984),o.bezierCurveTo(-.27,1.14,.27,1.14,.27,.984),o.lineTo(.235,.46),o.closePath(),k(r,new ks(o,{depth:.062,bevelEnabled:!0,bevelSegments:1,bevelThickness:.017,bevelSize:.014,curveSegments:7}),t.velvet,0,0,.18,.093);for(let a of[-1,1])for(let l of[-1,1])k(r,Q(.038,.43,.042),t.wood,a*.204,.217,l*.19,-l*.07),k(r,Q(.041,.045,.045),t.gilding,a*.204,.031,l*.203);k(r,Q(.54,.043,.5),t.wood,0,.392);for(let a of[-1,1])k(r,Q(.021,.53,.031),t.wood,a*.253,.727,.316,.093,0,-a*.06);for(let a of[-1,0,1])k(r,se(.009,.014,6),t.gilding,a*.13,.946,.348,Math.PI/2);(n.x+n.y)%5===0&&s===0&&(k(r,Q(.2,.013,.26),t.cream,0,.53,0,0,.36),k(r,new _e(.17,.085),t.label,0,.54,0,-Math.PI/2,0,.36))}},stage(i,t){k(i,Q(1.999,.22,1.98),t.wood,0,.11)},rostrum(i,t){t={...t,onyx:t.blackStone};for(let[e,n,s,r]of[[1.98,.16,1.94,t.onyx],[1.84,.32,1.62,t.wood],[1.65,.47,1.31,t.onyx]])k(i,Q(e,n,s),r,0,n/2),k(i,Q(e,.018,s+.012),t.gilding,0,n-.024);for(let[e,n,s]of[[.98,.54,.15],[.71,1,.9],[1.25,1.52,.14]])k(i,Q(e,s,e*.66),t.gilding,0,n);k(i,Q(.6,.81,.51),t.wood,0,1.03);for(let e=-6;e<=6;e++)k(i,Q(.016,.32,.022),t.gilding,.23*Math.sin(e*.22),.84+.23*Math.cos(e*.22),.268,0,0,-e*.22);k(i,Q(.54,.038,.34),t.cream,-.17,1.61),k(i,se(.056,.18,12),t.wood,.39,1.656,0,0,0,Math.PI/2),k(i,se(.016,.31,8),t.wood,.39,1.655,.14,Math.PI/2),k(i,se(.017,.38,8),t.black,-.44,1.765,0,-.32),k(i,se(.047,.14,10),t.gilding,-.44,1.945,-.06,Math.PI/2)},antique(i,t,e,n){k(i,Q(1.25,.78,.72),t.blackStone,0,.39);let s=(n.x+n.y)%3,r=new _e(.41,.102),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setY(a,(2-s+o.getY(a))/3);k(i,r,t.catalog,0,.63,.368),k(i,Q(1.2,.95,.68),t.glass,0,1.28);for(let a of[.08,.8,1.76])k(i,Q(1.27,.045,.73),t.gilding,0,a);k(i,Q(.95,.025,.45),t.shade,0,1.72);for(let a of[-.6,.6])for(let l of[-.34,.34])k(i,Q(.018,.96,.018),t.gilding,a,1.28,l);if(k(i,Q(1.12,.042,.65),t.brocade,0,.844),s===0){k(i,$a([[.12,0],[.09,.06],[.195,.24],[.18,.36],[.053,.52],[.081,.65]],24),t.enamel,0,.866);for(let[a,l]of[[.123,.88],[.194,1.21],[.081,1.52]])k(i,se(a,.024,24),t.gilding,0,l)}else if(s===1)k(i,Q(.52,.14,.4),t.wood,0,.943),k(i,Q(.52,.38,.07),t.velvet,0,1.175,-.21,-.23),k(i,new Qe(.144,.018,6,24),t.gilding,0,1.185,-.16,-.23),k(i,new Fs(.073),t.bottleG,0,1.06,-.063);else{k(i,Q(.52,.64,.035),t.cream,0,1.17,0,-.41);for(let a of[-1,1])k(i,se(.042,.68,10),t.wood,0,1.17+a*.296,-a*.13,0,0,Math.PI/2);k(i,new _e(.46,.571),t.painting,0,1.18,.024,-.41)}},barrier(i,t){for(let e of[-.59,.59])for(let n of[-1,1])k(i,Q(.09,1.07,.08),t.oak,e,.5,n*.16,n*-.34);k(i,Q(1.88,.24,.1),t.oak,0,.87);for(let e of[-1,1])for(let n=-4;n<=4;n++)k(i,Q(.093,.235,.011),n%2?t.cream:t.dark,n*.2,.87,e*.054,0,0,-.37);k(i,Q(1.42,.09,.06),t.wood,0,.39)},strongbox(i,t){k(i,Q(1.34,1.64,.85),t.dark,0,.82,-.4),k(i,Q(1.22,1.52,.09),t.brass,0,.82,.055),k(i,Q(1.13,1.43,.06),t.onyx,0,.82,.12),k(i,new Qe(.24,.025,6,20),t.brass,0,.82,.24);for(let e=0;e<3;e++)k(i,Q(.5,.025,.03),t.brass,0,.82,.24,0,0,e*Math.PI/3);k(i,se(.025,.3),t.brass,.36,1.79,-.4),k(i,se(.2,.2,8,.12),t.shade,.36,1.96,-.4)},bed:(i,t)=>{k(i,an(1.85,.3,2,.03),t.wood,0,.15,.02),k(i,an(1.74,.24,1.9,.07),t.cloth,0,.42,.02),k(i,an(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])k(i,an(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);k(i,an(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)k(i,new on(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{k(i,an(1.9,.3,.86,.05),t.leather,0,.25,0),k(i,an(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])k(i,an(.18,.56,.86,.07),t.leather,e*.86,.38,0),k(i,an(.8,.14,.64,.06),t.leather,e*.41,.46,.06),k(i,an(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])k(i,se(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{k(i,se(.3,.03,24),t.black,0,.015,0),k(i,se(.06,.72,12),t.black,0,.37,0),k(i,se(.55,.04,32),t.oak,0,.74,0),k(i,se(.585,.02,32),t.cloth,0,.77,0),k(i,se(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])k(i,se(.11,.012,20),t.white,e,.787,0),k(i,se(.025,.1,10,.03),t.glass,e*.6,.83,.25);k(i,se(.035,.07,10),t.candle,0,.82,0),k(i,$a([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),Rg(i,t,-.74,0,Math.PI/2),Rg(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{k(i,se(.2,.02,20),t.brass,0,.01,0),k(i,se(.025,.68,10),t.brass,0,.35,0),k(i,new Qe(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),k(i,an(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{k(i,$a([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),k(i,se(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;k(i,new on(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+Ut()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){k(i,an(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),k(i,Q(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),k(i,an(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])k(i,Q(.045,3.4-.44,.045),t.black,n,3.4/2,s),k(i,Q(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}k(i,Q(1.14,3.4,1.14),t.onyx,0,3.4/2);for(let n of[.06,.17,.27,1.38,3.12,3.23,3.34]){let s=1.21+Math.max(0,.29-Math.min(n,3.4-n));k(i,Q(s,.085,s),t.brass,0,n)}for(let n=0;n<4;n++){let s=qn(i,0,0,n*Math.PI/2);for(let r of[-1,1]){k(s,Q(.027,3,.03),t.brass,r*.51,1.7,.58);for(let o of[.75,.84,2.52,2.61])k(s,Q(.69,.045,.04),t.brass,r*.245,o,.58,0,0,-r*.77)}}},shelf:(i,t)=>{for(let s of[-1,1])k(i,Q(.06,2.3,.46),t.wood,s*.9,1.15,-.74);k(i,Q(1.76,2.3,.03),t.back,0,1.15,-.96),k(i,Q(1.84,.5,.46),t.wood,0,.25,-.74),k(i,Q(1.9,.08,.5),t.wood,0,2.34,-.74);let e=$a(RM,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){k(i,Q(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+Ut()*.08)if(Ut()<.8){let o=.8+Ut()*.45;k(i,e,n[Ut()*3|0],r,s+.013,-.74+(Ut()-.5)*.12,0,0,0,o,o,o)}}k(i,Q(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{k(i,Q(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])k(i,Q(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)k(i,Q(.3,.012,.012),t.black,e,1.78+n*.05,-.345);k(i,Q(.02,.14,.03),t.black,e+.18,1.1,-.34)}k(i,Q(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{k(i,Q(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])k(i,an(.54,.62,.04,.015),t.wood,e,.52,-.06);k(i,an(2,.06,.86,.02),t.marble,0,1.01,-.4),k(i,Q(1.9,.015,.02),t.led,0,.975,.01),k(i,se(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])k(i,Q(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])k(i,$a([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{k(i,an(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){k(i,Q(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)k(i,Q(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}k(i,se(.08,.02,14),t.brass,.55,.785,-.62),k(i,se(.01,.36,6),t.brass,.55,.96,-.62),k(i,se(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),k(i,Q(.34,.015,.24),t.black,-.15,.785,-.36),k(i,Q(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){k(i,Q(.9,.92,.9),t.darkMarble,0,.46,0),k(i,Q(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])k(i,Q(.025,.88,.025),t.darkMetal,n,1.38,s);k(i,Q(.84,.88,.84),t.glass,0,1.38,0),k(i,Q(.9,.06,.9),t.darkMetal,0,1.82,0),k(i,Q(.72,.02,.72),t.whiteLed,0,1.78,0),k(i,new ro(.14,.04,80,10),t.steel,0,1.26,0,.4,Ut()*3,0),k(i,new Fs(.09),t.cyanLed,0,1.26,0);return}k(i,Q(.9,1.1,.9),t.marble,0,.55,0),k(i,Q(.96,.03,.96),t.brass,0,1.115,0),k(i,new ro(.15,.045,80,10),t.brass,0,1.42,0,.4,Ut()*3,0)},bench:(i,t)=>{k(i,an(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])k(i,Q(.08,.3,.56),t.darkMetal,e,.15,0);k(i,Q(1.6,.03,.06),t.steel,0,.28,0)},holo(i,t){for(let[n,s,r]of[[.98,.08,t.darkMetal],[.94,.18,t.cyanLed],[.89,.26,t.black],[.72,.38,t.steel]])k(i,se(n,.13,32),r,0,s);let e=Cg().cradle;k(i,new on(1,40,16,0,Math.PI*2,Math.PI/2,Math.PI/2),e,0,3.06,0,0,0,0,1.9,1.21,.97),k(i,new on(1,32,14,Math.PI*1.5,Math.PI,0,Math.PI/2),e,-.78,3.06,0,0,0,0,1.14,1.14,.97),k(i,new Qe(1,.018,6,56),e,0,3.06,0,Math.PI/2,0,0,1.89,.96,1);for(let n of[-.47,.47]){let s=new hr(new L(-1.78,1.61,n),new L(0,.65,n),new L(1.78,1.61,n));k(i,new fs(s,28,.051,7),e);for(let r of[-1,1])k(i,se(.048,.93,8),e,r*.91,1.7,n,0,0,r*.31)}for(let n of[-1,1]){k(i,Q(.04,.87,3.9),t.glass,n*1.67,.54);for(let s of[.12,1])k(i,Q(.095,.064,4),t.steel,n*1.67,s);for(let s of[-1.95,0,1.95])k(i,Q(.072,1,.072),t.darkMetal,n*1.67,.5,s)}},coolpod:(i,t)=>{let e=Cg(),n=-.45,s=2.35;k(i,se(.64,.24,8),t.darkMetal,0,.12,n,0,Math.PI/8),k(i,se(.64,.26,8),t.darkMetal,0,s+.13,n,0,Math.PI/8);for(let o of[.27,s-.02])k(i,se(.62,.05,8),t.steel,0,o,n,0,Math.PI/8);k(i,Q(.62,s-.3,.5),t.darkMetal,0,s/2+.12,n),k(i,Q(.56,s-.45,.012),t.rackFace,0,s/2+.12,n+.252);for(let o=0;o<9;o++)k(i,Q(.5,.012,.012),t.cyanLed,0,.45+o*.2,n+.26);let r=new De;r.userData.dyn=!0,i.add(r),k(r,se(.55,s-.3,8,.55,!0),e.liquid,0,s/2+.12,n,0,Math.PI/8),k(i,se(.6,s-.28,8,.6,!0),t.glass,0,s/2+.12,n,0,Math.PI/8);for(let o=0;o<8;o++){let a=o/8*Math.PI*2;k(i,Q(.035,s-.28,.035),t.darkMetal,Math.cos(a)*.6,s/2+.12,n+Math.sin(a)*.6,0,-a)}for(let o of[-.25,.25])k(i,se(.05,3.4-s-.26,12),t.steel,o,(3.4+s+.26)/2,n-.2);k(i,Q(.2,.05,.02),t.screen,.3,.14,n+.6)},robotarm:(i,t)=>{k(i,an(1.7,.08,.8,.015),t.darkMetal,0,.88,-.55);for(let c of[-1,1])k(i,Q(.08,.84,.7),t.darkMetal,c*.78,.42,-.55);k(i,Q(1.6,.02,.02),t.cyanLed,0,.85,-.16),k(i,an(.3,.12,.22,.02),t.steel,-.35,.98,-.5),k(i,Q(.2,.02,.14),t.screen,-.35,1.045,-.5),k(i,se(.16,.08,20),t.darkMetal,.42,.96,-.6);let e=new De;e.position.set(.42,1,-.6),e.scale.setScalar(1.45),e.userData.dyn=!0,i.add(e),k(e,se(.11,.16,18),t.steel,0,.08,0);let n=new De;n.position.y=.18,e.add(n),k(n,new on(.075,14,10),t.darkMetal,0,0,0),k(n,an(.09,.5,.09,.02),t.steel,0,.25,0),k(n,Q(.012,.4,.012),t.cyanLed,.047,.25,0);let s=new De;s.position.y=.5,n.add(s),k(s,new on(.06,12,8),t.darkMetal,0,0,0),k(s,an(.07,.42,.07,.015),t.steel,0,.21,0);let r=new De;r.position.y=.42,s.add(r),k(r,se(.045,.08,14),t.darkMetal,0,.02,0),k(r,new Qe(.046,.008,6,18),t.cyanLed,0,.05,0,Math.PI/2);for(let c of[-1,1])k(r,Q(.015,.09,.03),t.steel,c*.025,.1,0);let o=[],a=new ke({color:new Gt(3.2,2.2,1.1),fog:!1});for(let c=0;c<7;c++){let h=k(r,Q(.004,.004,.05),a,0,.16,0);o.push(h)}let l=Ut()*6;Tr.push(c=>{let h=Math.sin(c*3.1+l)>.2;for(let d=0;d<o.length;d++){let u=o[d],f=(c*7+d*.37)%1;if(u.visible=h,h){let p=d*2.4+Math.floor(c*7+d*.37)*1.7;u.position.set(Math.cos(p)*f*.14,.16+f*.08-f*f*.2,Math.sin(p)*f*.14),u.rotation.set(p,p*1.3,0),u.scale.setScalar(1-f)}}e.rotation.y=-.5+Math.sin(c*.45+l)*.9,n.rotation.x=.55+Math.sin(c*.6+l)*.3,s.rotation.x=1.45+Math.sin(c*.8+l*1.3)*.35,r.rotation.y=c*1.2})},serverbank:(i,t)=>{k(i,Q(1.3,2.3,.72),t.darkMetal,0,1.15,-.46);for(let e of[-1,1])k(i,Q(.024,2.1,.58),t.rackFace,e*.652,1.15,-.46),k(i,Q(.02,2.12,.62),t.glass,e*.675,1.15,-.46),k(i,Q(1.32,.024,.76),t.cyanLed,0,1.16+e*1.11,-.46);k(i,Q(1.12,2.08,.03),t.rackFace,0,1.16,-.095),k(i,Q(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])k(i,Q(.025,.45,.03),t.black,e,1.16,-.055)}};function CM(i,t,e){let n=qn(i,e.cx*2,e.cy*2,0),s=e.w*2/2,r=e.h*2/2,o=e.ceiling,a=e.type==="dome",l=a?t.darkMetal:t.brass,c=a?t.black:t.wood,h=a?t.cyanLed:t.led;if(!a){cg(n,t,s,r,o);return}let d=o-3.4;k(n,Q(s*2,d,.14),c,0,o-d/2,r-.07);for(let u of[-1,1]){k(n,Q(.15,d,r*2),c,u*(s-.075),o-d/2);for(let f=-r+1;f<r;f+=2)k(n,Q(.12,d-.36,1.86),a?t.darkMetal:t.onyx,u*(s-.18),o-d/2,f),k(n,Q(.13,d-.55,.036),l,u*(s-.25),o-d/2,f+.86);for(let f of[3.47,3.68,o-.78])k(n,Q(.62,.16,r*2),l,u*(s-.31),f),k(n,Q(.05,.035,r*2),h,u*(s-.63),f)}k(n,Q(2*s,.62,.34),c,0,o-.3,-r+.17);for(let u=-s;u<=s;u+=2)k(n,Q(.11,o,.16),l,u,o/2,-r+.1);for(let u=0;u<3;u++)for(let f of[-1,1]){let p=.52+u*.38,x=o-.72+u*.24;k(n,Q(.42,.27,2*(r-p)),c,f*(s-p),x),k(n,Q(2*(s-p),.27,.42),c,0,x,f*(r-p)),k(n,Q(.07,.08,2*(r-p)),h,f*(s-p),x-.15),k(n,Q(2*(s-p),.08,.07),h,0,x-.15,f*(r-p))}if(a){for(let u of[-1,1]){for(let f of[-10,-5,0,5,10])k(n,Q(.24,.25,5.1),t.darkMetal,u*4.4,o-.7,f),k(n,Q(.065,.035,5.1),h,u*4.4,o-.84,f),k(n,Q(1.92,.17,.19),l,u*5.25,o-.42,f,0,0,u*.35);for(let f of[-12.5,12.5])k(n,Q(2.1,.04,.06),h,u*3.55,o-.84,f,0,u*f*.05)}return}}var yf=new Map;function Pg(i,t,e,n,s=!1){let r=s?8:+t+2*e+4*n;if(yf.has(r))return yf.get(r);let o=(t?i.onyx:i.wood).map.image,a=un(Ye(256,s?32:256,c=>{let d=s?64:512;c.scale(.5,.5),c.drawImage(o,0,0,512,d);let u=c.createLinearGradient(0,0,512,d);if(u.addColorStop(0,"#a26a34"),u.addColorStop(.52,"#d7a862"),u.addColorStop(1,"#a27442"),s){c.fillStyle=u,c.fillRect(0,0,512,9);return}if(c.lineWidth=5,c.strokeStyle=u,c.strokeRect(36,28,440,456),e){c.save(),c.translate(256,476),c.lineWidth=4;for(let f=-5;f<=5;f++)c.save(),c.rotate(f*.24),c.beginPath(),c.moveTo(0,-18),c.lineTo(0,-165),c.stroke(),c.restore();c.restore()}if(n){let f=c.createRadialGradient(256,286,0,256,286,166);f.addColorStop(0,"#ffd397aa"),f.addColorStop(.46,"#ffb3553c"),f.addColorStop(1,"#ffb35500"),c.fillStyle=f,c.fillRect(0,0,512,d)}}),1,!0);a.wrapT=In,a.anisotropy=2;let l=new Be({map:a,roughness:.6,color:new Gt().setScalar(n?1.52:1.24),emissive:1050885});return yf.set(r,l),l}function Ng(i,t,e,n){let s=_f(),r=new De,o=t.theme==="matrix",a=o?s.cyanLed:s.led,l=Re({color:o?1449761:15260872,roughness:.85,emissive:o?198664:1840142}),c=[],h=.32,d=.55,u=3.4-h;for(let y of t.rooms){let v=y.x*2,S=(y.x+y.w)*2,M=y.y*2,b=(y.y+y.h)*2,w=(v+S)/2,R=(M+b)/2,A=S-v,N=b-M;if(!(A<5||N<5)){if(y.ceiling){CM(r,s,y);continue}if(!o)for(let F of[.65,.78])for(let O of[-1,1]){let I=F===.65?s.brass:s.led,V=u+(F-.55)*1.25;k(r,Q(A-2*F,.065,.09),I,w,V,R+O*(N/2-F)),k(r,Q(.09,.065,N-2*F),I,w+O*(A/2-F),V,R)}for(let[F,O,I,V]of[[w,M+d/2,A,d],[w,b-d/2,A,d],[v+d/2,R,d,N-2*d],[S-d/2,R,d,N-2*d]])k(r,Q(I,h,V),l,F,3.4-h/2,O);for(let[F,O,I,V]of[[w,M+d,A-2*d,.03],[w,b-d,A-2*d,.03],[v+d,R,.03,N-2*d],[S-d,R,.03,N-2*d]])k(r,Q(I,.03,V),a,F,u+.02,O);if(A>=10)for(let F=v+6;F<S-4;F+=6){k(r,Q(.36,h,N-2*d),l,F,3.4-h/2,R);for(let O of[-.19,.19])k(r,Q(.025,.025,N-2*d),a,F+O,u+.02,R)}if(N>=10)for(let F=M+6;F<b-4;F+=6){k(r,Q(A-2*d,h,.36),l,w,3.4-h/2,F);for(let O of[-.19,.19])k(r,Q(A-2*d,.025,.025),a,w,u+.02,F+O)}for(let F=v+1.2;F<S-.6;F+=2.4)c.push([F,u,M+d/2],[F,u,b-d/2]);if(!o&&(y.type==="bar"||y.type==="lobby"||y.type==="suite"||y.type==="gallery")){let F=Math.max(1,Math.floor(A/5));for(let O=0;O<F;O++){let I=v+A*(O+.5)/F,V=2.35;k(r,se(.006,3.4-V,4),s.black,I,(3.4+V)/2,R);for(let[$,W]of[[.35,0],[.255,-.12],[.15,-.24]]){k(r,se($,.12,8),s.shade,I,V+W,R),k(r,se($+.012,.035,8),s.brass,I,V+W+.055,R);for(let lt=0;lt<8;lt++)k(r,Q(.018,.13,.018),s.brass,I+$*Math.sin(lt*Math.PI/4),V+W,R+$*Math.cos(lt*Math.PI/4))}}}else for(let F=v+2;F<S-1;F+=3)for(let O=M+2;O<b-1;O+=3)c.push([F,3.4,O])}}for(let y=0;y<46;y+=2)for(let v=0;v<46;v+=2)t.at(v,y)===0&&!t.rooms.some(S=>v>=S.x&&y>=S.y&&v<S.x+S.w&&y<S.y+S.h)&&c.push([(v+.5)*2,3.4,(y+.5)*2]);let f=se(.075,.02,14),p=new En(f,o?s.whiteLed:s.bulb,c.length),x=new ee;c.forEach((y,v)=>{x.makeTranslation(y[0],y[1]-.008,y[2]),p.setMatrixAt(v,x)}),i.add(p);let g=un(Ye(128,96,(y,v,S)=>{let M=y.createLinearGradient(0,0,v,S);o?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),y.fillStyle=M,y.fillRect(0,0,v,S),y.fillStyle=o?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",y.beginPath(),y.arc(v*.65,S*.42,22,0,7),y.fill(),y.fillStyle="rgba(12,14,16,0.65)",y.fillRect(0,S*.66,v,S*.34)}),1,!0),m=Re({map:g,roughness:.45}),_=[];for(let[y,v]of e)for(let[S,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(y+S,v+M))continue;let b=y-S,w=v-M,R=!0;for(;b>=0&&w>=0&&b<46&&w<46;){if(t.at(b,w)!==1){R=!1;break}b-=S,w-=M}let A=(y+.5+S*.5)*2,N=(v+.5+M*.5)*2,F=Math.atan2(S,M);if(o&&!R&&!t.rooms.some(O=>O.type!=="bridge"&&y+S>=O.x&&y+S<O.x+O.w&&v+M>=O.y&&v+M<O.y+O.h)){let O=qn(r,A,N,F);k(O,Q(2,.014,.025),s.cyanLed,0,.12,.02);continue}if(!(!o&&S===1&&y===t.rooms[0].x-1&&v>=t.rooms[0].y&&v<t.rooms[0].y+t.rooms[0].h)){if(!o&&!R){let O=t.rooms[0],I=y+S-O.x,V=v+M-O.y;if(I>=0&&I<O.w&&V>=0&&V<O.h){og(qn(r,A,N,F),s,(y*7+v*3)%4===0);continue}}if(o&&(y*3+v*5)%3===0){let O=qn(r,A,N,F),I=2/2-.02;k(O,Q(.14,3.4-.1,R?.1:.05),s.darkMetal,I,3.4/2,R?.04:.02),k(O,Q(.028,3.4-.5,.03),s.cyanLed,I,3.4/2,R?.1:.05)}if(!o){let O=qn(r,A,N,F);if(R)for(let I of[-1,1])for(let V=0;V<3;V++){let $=.96-V*.15,W=2.55+V*.15;k(O,Q(.025,.18,.035),s.brass,I*$,W,.048),k(O,Q(.18,.025,.035),s.brass,I*($-.075),W+.075,.048)}else{let I=t.rooms.find(W=>y+S>=W.x&&y+S<W.x+W.w&&v+M>=W.y&&v+M<W.y+W.h),V=["vault","office","suite"].includes(I?.type),$=(y*7+v*3)%4===0;k(O,new _e(2,2.02),Pg(s,V,(y+v)%3===0,$),0,2.04,.014)}}if(!R){{let O=qn(r,A,N,F);if(o){for(let[I,V]of[[.26,.028],[.36,.02]])k(O,se(V,2,8),s.darkMetal,0,I,.05,0,0,Math.PI/2);k(O,Q(.05,.2,.09),s.black,-2/2+.3,.31,.045),k(O,Q(2,.012,.012),s.cyanLed,0,.06,.012)}else{let I=Pg(s,!1,!1,!1,!0);for(let[V,$]of[[.15,.075],[.07,.997]])k(O,Q(2,V,.03),s.wood,0,$,.015),k(O,new _e(2,V),I,0,$,.033)}}if((y*7+v*3)%4===0){let O=qn(r,A,N,F);if(o?(k(O,Q(.08,.65,.03),s.darkMetal,0,1.85,.015),k(O,Q(.022,.54,.02),s.cyanLed,0,1.85,.03)):(k(O,Q(.1,.22,.03),s.brass,0,1.85,.015),k(O,se(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),k(O,se(.09,.16,14,.06,!0),s.shade,0,1.95,.14)),!o)continue;let I=new Ue;I.position.set(A+S*.025,1.88,N+M*.025),I.rotation.y=F,I.updateMatrix(),_.push(I.matrix)}else if((y*5+v*11)%6===0&&t.at(y+S,v+M)===0){let O=qn(r,A,N,F);k(O,Q(1.15,.85,.04),o?s.ceramic:s.wood,0,1.88,.02),k(O,Q(1.06,.76,.045),o?s.steel:s.brass,0,1.88,.022),k(O,Q(1,.7,.05),m,0,1.88,.025)}else if((y*3+v*7)%5===0){let O=qn(r,A,N,F);if(o)k(O,Q(1.14,.7,.05),s.darkMetal,0,1.75,.025),k(O,Q(1.04,.6,.052),PM(),0,1.75,.027),k(O,Q(.9,.014,.02),s.cyanLed,0,1.38,.05);else{k(O,Q(.36,3.4-.5,.07),s.wood,0,(3.4-.5)/2,.035);for(let I of[-.09,0,.09])k(O,Q(.025,3.4-1.3,.074),s.dark,I,(3.4-.5)/2+.1,.036);k(O,Q(.44,.1,.1),s.brass,0,3.4-.5,.05),k(O,Q(.4,.05,.09),s.brass,0,3.4-.43,.045),k(O,Q(.42,.2,.09),s.wood,0,.1,.045),k(O,Q(.43,.015,.095),s.brass,0,.205,.047)}}}}}if(_.length){let y=un(Ye(64,128,(S,M,b)=>{let w=S.createRadialGradient(M/2,b/2,2,M/2,b/2,b*.5);o?(w.addColorStop(0,"rgba(110,190,192,0.55)"),w.addColorStop(.4,"rgba(65,135,140,0.22)"),w.addColorStop(1,"rgba(20,80,85,0)")):(w.addColorStop(0,"rgba(255,205,135,0.9)"),w.addColorStop(.4,"rgba(255,175,95,0.38)"),w.addColorStop(1,"rgba(255,150,70,0)")),S.fillStyle=w,S.fillRect(0,0,M,b)}),1,!0),v=new En(new _e(1.1,2.1),new ke({map:y,transparent:!0,opacity:o?.22:.36,blending:ti,depthWrite:!1,fog:!1}),_.length);_.forEach((S,M)=>v.setMatrixAt(M,S)),i.add(v)}o?DM(i,r,t,s):IM(i,t,s,r),o&&LM(i,t,s),bf(r,i)}var Nh=null,kh=null;function PM(){if(Nh)return Tr.includes(kh)||Tr.push(kh),Nh;let i=un(Ye(256,256,(t,e,n)=>{t.fillStyle="#061214",t.fillRect(0,0,e,n),t.font="bold 10px monospace";for(let s=8;s<n;s+=12){let r=Ut();t.fillStyle=r<.15?"rgba(232,168,72,0.85)":r<.6?"rgba(76,232,216,0.75)":"rgba(76,232,216,0.35)";let o="";for(let a=0;a<30;a++)o+=Ut()<.2?" ":"0123456789ABCDEF"[Ut()*16|0];t.fillText(o,8,s)}t.strokeStyle="rgba(108,245,230,0.9)",t.lineWidth=2,t.beginPath();for(let s=140;s<e-8;s+=4)t.lineTo(s,200+Math.sin(s*.11)*14+(Ut()-.5)*8);t.stroke()}),1,!0);return Nh=Re({map:i,emissiveMap:i,emissive:8059114,emissiveIntensity:.9,roughness:.2,metalness:.2}),kh=t=>{i.offset.y=t*.035%1},Tr.push(kh),Nh}function IM(i,t,e,n){for(let u of t.extracts)if(u.active){let f=[46-u.y,u.x,u.y,46-u.x],p=qn(n,u.x*2,u.y*2,u.dockYaw??-f.indexOf(Math.min(...f))*Math.PI/2);for(let g of[-1,1]){let m=g*1.72;for(let[_,y,v,S]of[[.45,.32,.16,e.onyx],[.34,.1,.36,e.brass],[.18,.85,.82,e.darkMetal],[.16,.35,1.42,e.candle],[.23,.06,1.62,e.brass]])k(p,se(_/2,y,8),S,m,v,1.72);for(let _ of[.22,.88])k(p,Q(.8,.035,.04),e.brass,g*1.3,_,1.72);for(let _=0;_<4;_++)k(p,Q(.026,.69,.035),e.brass,g*(.99+.19*_),.55,1.72,0,0,(_%2?1:-1)*.28)}let x=qn(p,-1.69,1.7,0);for(let[g,m,_]of[[.52,.42,.21],[.34,1.64,1.22],[.72,.14,2.1],[.21,.84,2.58]]){k(x,Q(g,m,g),e.darkMetal,0,_),k(x,Q(g+.04,.05,g+.04),e.brass,0,_+m/2);for(let y of[-1,1])for(let v=0;v<4;v++)k(x,se(.022,.035,6),e.brass,y*g*.37,_+m*(v-1.5)/4,-g/2,Math.PI/2)}for(let g=0;g<9;g++)k(p,Q(.17,.05,.4),e.steel,-1.39+g*.16,2.13+g*.057,1.66);for(let g of[2.28,2.52])k(p,Q(1.53,.022,.021),e.brass,-.7,g,1.43,0,0,.34);for(let g=0;g<5;g++)k(p,Q(.022,.36,.022),e.brass,-1.34+g*.31,2.22+g*.107,1.43)}let s=(u,f)=>t.rooms.find(p=>u>=p.x&&f>=p.y&&u<p.x+p.w&&f<p.y+p.h),r=un(Ye(512,512,(u,f,p)=>{u.fillStyle="#5a1418",u.fillRect(0,0,f,p);let x=(g,m,_)=>{u.strokeStyle=_,u.lineWidth=m,u.strokeRect(g,g,f-2*g,p-2*g)};x(10,10,"#9a7440"),x(24,6,"#2a0b0c"),x(42,22,"#6a2219"),x(58,3,"#b8915a"),u.fillStyle="rgba(190,150,90,0.7)";for(let g=0;g<16;g++){let m=(g+.5)/16*(f-88)+44;for(let[_,y]of[[m,44],[m,p-44],[44,m],[f-44,m]])u.beginPath(),u.moveTo(_,y-7),u.lineTo(_+7,y),u.lineTo(_,y+7),u.lineTo(_-7,y),u.fill()}u.save(),u.translate(f/2,p/2);for(let g=0;g<3;g++){u.strokeStyle=g===1?"#2a0b0c":"#c9a05a",u.lineWidth=6-g*1.5,u.beginPath();for(let m=0;m<=64;m++){let _=m/64*Math.PI*2,y=(110-g*28)*(1+.12*Math.cos(_*8));u.lineTo(Math.cos(_)*y,Math.sin(_)*y*.7)}u.stroke()}u.fillStyle="#d9b46a",u.beginPath(),u.arc(0,0,16,0,7),u.fill(),u.restore(),u.fillStyle="rgba(217,180,106,0.35)";for(let g=0;g<60;g++){let m=90+Ut()*(f-180),_=90+Ut()*(p-180);Math.hypot(m-f/2,(_-p/2)/.7)<130||(u.beginPath(),u.arc(m,_,3,0,7),u.fill())}Ri(u,f,p,18)}),1,!0),o=un(Ye(128,256,(u,f,p)=>{u.fillStyle="#4a1216",u.fillRect(0,0,f,p),u.fillStyle="#93703f",u.fillRect(6,0,6,p),u.fillRect(f-12,0,6,p),u.fillStyle="#2a0b0c",u.fillRect(18,0,4,p),u.fillRect(f-22,0,4,p),u.strokeStyle="rgba(160,122,70,0.7)",u.lineWidth=2;for(let x=32;x<p;x+=64)u.beginPath(),u.moveTo(f/2,x-13),u.lineTo(f/2+11,x),u.lineTo(f/2,x+13),u.lineTo(f/2-11,x),u.closePath(),u.stroke();u.fillStyle="rgba(160,122,70,0.6)";for(let x=32;x<p;x+=64)u.beginPath(),u.arc(f/2,x,3,0,7),u.fill(),u.fillRect(30,x-1,12,2),u.fillRect(f-42,x-1,12,2);Ri(u,f,p,16)}),1,!0),a=u=>{let f=Re({map:u,roughness:.96,normalMap:e.fabric.normalMap,normalScale:new Xn(.5,.5)});return f.polygonOffset=!0,f.polygonOffsetFactor=-2,f},l=a(r),c=a(o);for(let u of t.rooms){if(!["lobby","gallery","bar","vault"].includes(u.type)||u.w<3||u.h<3)continue;if(u.type==="lobby"){let y=new $t(new _e(2.36,u.h*2-.4),hg());y.rotation.x=-Math.PI/2,y.position.set(Math.floor(u.cx)*2+1,.007,u.cy*2),i.add(y),mo(y);continue}let f=u.w*2,p=u.h*2,x=Math.max(1,Math.round(f/11)),g=Math.max(1,Math.round(p/11)),m=Math.min(f/x-2.4,7.5),_=Math.min(p/g-2.4,6);if(!(m<2||_<2))for(let y=0;y<x;y++)for(let v=0;v<g;v++){let S=new $t(new _e(m,_),l);S.rotation.x=-Math.PI/2,S.position.set(u.x*2+f*(y+.5)/x,.006,u.y*2+p*(v+.5)/g),i.add(S),mo(S)}}let h=[],d=new Ue;for(let u=1;u<45;u++)for(let f=1;f<45;f++){if(t.at(f,u)===1||s(f,u))continue;let p=(m,_)=>t.at(m,_)===1,x=p(f-1,u)&&p(f+2,u)&&!p(f+1,u),g=p(f,u-1)&&p(f,u+2)&&!p(f,u+1);x!==g&&(d.position.set((f+(x?1:.5))*2,.005,(u+(g?1:.5))*2),d.rotation.set(-Math.PI/2,0,g?Math.PI/2:0),d.updateMatrix(),h.push(d.matrix.clone()))}if(h.length){let u=new En(new _e(1.84,2),c,h.length);h.forEach((f,p)=>u.setMatrixAt(p,f)),i.add(u),mo(u)}}function LM(i,t,e){let n=un(Ye(128,64,(a,l,c)=>{a.fillStyle="#0d1214",a.fillRect(0,0,l,c);for(let h=8;h<l-8;h+=8){let d=a.createLinearGradient(0,8,0,c-8);d.addColorStop(0,"#0a3a38"),d.addColorStop(.5,"#38d8c8"),d.addColorStop(1,"#0a3a38"),a.fillStyle=d,a.fillRect(h,8,4,c-16)}a.strokeStyle="#2a3236",a.lineWidth=3,a.strokeRect(2,2,l-4,c-4)}),1,!0),s=Re({map:n,emissiveMap:n,emissive:10485744,emissiveIntensity:.6,roughness:.4,metalness:.6});s.polygonOffset=!0,s.polygonOffsetFactor=-2;let r=[],o=new Ue;for(let a of t.rooms)for(let l=a.y+1;l<a.y+a.h-1;l++)for(let c=a.x+1;c<a.x+a.w-1;c++)t.at(c,l)!==0||(c*13+l*7)%9!==0||(o.position.set((c+.5)*2,.005,(l+.5)*2),o.rotation.set(-Math.PI/2,0,(c+l)%2?Math.PI/2:0),o.updateMatrix(),r.push(o.matrix.clone()));if(r.length){let a=new En(new _e(1.2,.6),s,r.length);r.forEach((l,c)=>a.setMatrixAt(c,l)),i.add(a),mo(a)}}function DM(i,t,e,n){let s=(l,c)=>e.rooms.find(h=>l>=h.x&&c>=h.y&&l<h.x+h.w&&c<h.y+h.h),r=Re({color:790032,roughness:.7}),o=(l,c,h,d,u)=>{let f=qn(t,l,c,d==="x"?0:Math.PI/2);k(f,Q(h,.012,.34),n.darkMetal,0,u,0);for(let p of[-.17,.17])k(f,Q(h,.07,.012),n.darkMetal,0,u+.035,p);for(let p=-h/2+.06;p<h/2;p+=.12)k(f,Q(.012,.014,.34),n.black,p,u+.008,0);for(let p of[-h/2+.2,h/2-.2])for(let x of[-.16,.16])k(f,se(.007,3.4-u,5),n.steel,p,(3.4+u)/2,x);for(let[p,x]of[[-.09,.032],[0,.026],[.08,.036]])k(f,se(x,h,8),r,0,u+.012+x,p,0,0,Math.PI/2)};for(let l of e.extracts)l.active&&wg(i,l.x*2,l.y*2);for(let l=1;l<45;l++)for(let c=1;c<45;c++)if(!(e.at(c,l)===1||s(c,l)))for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]])e.at(c+h,l+d)===1&&k(t,Q(h?.035:2,.02,d?.035:2),n.cyanLed,(c+.5+h*.38)*2,3.4-.03,(l+.5+d*.38)*2);let a=(l,c,h,d,u,f)=>{let p=[];for(let x=0;x<=12;x++){let g=x/12;p.push(new L(l+(h-l)*g,u-Math.sin(g*Math.PI)*f,c+(d-c)*g))}k(t,new fs(new cs(p),16,.022,6),r)};for(let l of e.rooms){if(!["server","lab"].includes(l.type))continue;let c=l.w>=l.h,h=l.x*2,d=l.y*2,u=l.w*2,f=l.h*2,p=3.4-.34,x=(c?u:f)-1.6,g=Math.max(1,Math.floor((c?f:u)/4));for(let m=0;m<g;m++){let _=(c?f:u)*(m+.5)/g,y=c?h+u/2:h+_,v=c?d+_:d+f/2;if(o(y,v,x,c?"x":"z",p),Ut()<.7){let S=(Ut()-.5)*x*.6,M=1.4+Ut()*1.2;c?a(y+S,v+.12,y+S+M,v+.12,p,.35+Ut()*.5):a(y+.12,v+S,y+.12,v+S+M,p,.35+Ut()*.5)}}}for(let l of e.rooms){if(l.type!=="lab"&&l.type!=="server")continue;let c=null;for(let x=0;x<40&&!c;x++){let g=l.x+1+Math.floor(Ut()*Math.max(1,l.w-4)),m=l.y+1+Math.floor(Ut()*Math.max(1,l.h-3)),_=g+3<=l.x+l.w-1&&m+2<=l.y+l.h-1;for(let y=m-1;_&&y<m+3;y++)for(let v=g-1;v<g+4;v++)e.at(v,y)!==0&&(_=!1);_&&(c={x:g,y:m})}if(!c)continue;let h=c.x*2+.15,d=c.y*2+.15,u=6-.3,f=4-.3,p=new $t(new _e(u,f),Eg());p.rotation.x=-Math.PI/2,p.position.set(h+u/2,.004,d+f/2),p.material.polygonOffset=!0,p.material.polygonOffsetFactor=-2,i.add(p),mo(p);for(let[x,g,m,_]of[[h+u/2,d,u+.12,.08],[h+u/2,d+f,u+.12,.08],[h,d+f/2,.08,f],[h+u,d+f/2,.08,f]])k(t,Q(m,.022,_),n.darkMetal,x,.011,g),k(t,Q(m>_?m:.012,.006,m>_?.012:_),n.cyanLed,x+(m>_?0:x<h+u/2?.03:-.03),.024,g+(m>_?g<d+f/2?.03:-.03:0));if(l.type!=="dome")break}}var NM=-.62,Uh={};function xo(i,t="solstice"){if(Uh[t])return Uh[t];let e=t==="matrix",n=new _i,s=(l,c=1)=>new ke({color:new Gt(l).multiplyScalar(c),side:gn}),r=new $t(new Ke(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let o=(l,c,h,d,u,f,p,x=0,g=0)=>{let m=new $t(new _e(l,c),new ke({color:new Gt(h).multiplyScalar(d),side:An}));m.position.set(u,f,p),m.rotation.set(g,x,0),n.add(m)};if(e){for(let l of[-6,-2,2,6])o(3.4,4.4,6191744,1.2,l,3.2,-9.9);o(18,.25,10273992,1.6,0,1.2,-9.85),o(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])o(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])o(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);o(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{o(18,4,16761976,4.2,0,3,-9.9),o(18,1.2,16770744,6,0,1.2,-9.85),o(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])o(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);o(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let a=new ho(i);return Uh[t]=a.fromScene(n,.03).texture,a.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),Uh[t]}var Oh=null;function kM(){if(Oh)return Oh;let i=128,t=ni(i,{blur:2}),e=ni(i,{blur:0});return Oh={nFine:Jn(t,i,1.2,2),rHard:$s(t,i,.38,.3,2),nFib:Jn(e,i,2.5,3),rWall:$s(t,i,.82,.2,2)},Oh}function kg(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Qn(s);return r.wrapS=r.wrapT=Ls,r.repeat.set(n,n),r.colorSpace=nn,r.anisotropy=4,r}function Bh(i,t){Mg();let e=i.theme||"solstice",n=e==="matrix",s=new _i;s.background=new Gt(n?857367:2628114),s.fog=n?new Zo(3953238,.03):new Qr(3810584,18,74);let r=92;s.environment=xo(t,e),s.environmentIntensity=n?1.1:.9;let o=new ds(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(o);let a=new bi(n?11718354:16756312,n?1.55:1.75);a.position.set(r/2-58,12,r/2-34),a.target.position.set(r/2,0,r/2),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-5e-4,a.shadow.normalBias=.04,Object.assign(a.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(a,a.target),s.add(new ga(n?2900036:4862500,n?.65:.16));let l=kM(),c=[],h=new Ch,d={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:o,hemiBase:o.intensity,refl:h};i.colliders=[],i.barriers=[],i.colGrid=Array.from({length:2116},()=>null);let u=[],f=(D,X,it,st,yt,xt)=>{let J={x0:D,z0:X,x1:it,z1:st,y1:yt,tall:xt};i.colliders.push(J);let vt=Math.max(0,Math.floor(D/2)),gt=Math.min(45,Math.floor(it/2)),Dt=Math.max(0,Math.floor(X/2)),Rt=Math.min(45,Math.floor(st/2));for(let Xt=Dt;Xt<=Rt;Xt++)for(let fe=vt;fe<=gt;fe++){let me=Xt*46+fe;i.colGrid[me]||(i.colGrid[me]=[]),i.colGrid[me].push(J)}let oe=new ee;oe.compose(new L((D+it)*.5,.006,(X+st)*.5),new Ln().setFromEuler(new On(-Math.PI/2,0,0)),new L(Math.max(.4,(it-D)*1.28),Math.max(.4,(st-X)*1.28),1)),u.push(oe)},p=new _e(2,2);p.rotateX(-Math.PI/2);let x=new ee,g=new Gt,m=new Gt(1,1,1),_=Ig(e);for(let D=0;D<4;D++){let X=J=>i.floorHard?i.floorHard[J]:0,it=0;for(let J=0;J<2116;J++)i.g[J]!==1&&X(J)===D&&it++;if(!it)continue;let st=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];pg(_[D],st[D][0],st[D][1],n&&D===2?1:0);let yt=new En(p,_[D],it);h.hide.push(yt),yt.receiveShadow=!0;let xt=0;for(let J=0;J<46;J++)for(let vt=0;vt<46;vt++){let gt=J*46+vt;i.g[gt]===1||X(gt)!==D||(x.makeTranslation((vt+.5)*2,0,(J+.5)*2),yt.setMatrixAt(xt,x),g.setHex(i.floorCol[gt]),D===0?g.multiplyScalar(1.15):D===1||n&&D===2?g.copy(m):n&&D===3?g.setHex(14213346):g.lerp(m,.3).multiplyScalar(.85),g.multiplyScalar(.95+(vt*7+J*13)%5*.012),yt.setColorAt(xt,g),xt++)}s.add(yt)}let y=i.rooms.find(D=>D.ceiling),v=y.x*2,S=v+y.w*2,M=y.y*2,b=M+y.h*2;function w(D,X,it,st,yt=3.4){let xt=new _e(it,st),J=xt.attributes.uv;for(let gt=0;gt<J.count;gt++)J.setXY(gt,(D+J.getX(gt)*it)/r,(X+J.getY(gt)*st)/r);let vt=new $t(xt,Dg(e));vt.rotation.x=Math.PI/2,vt.position.set(D+it/2,yt,X+st/2),vt.receiveShadow=vt.castShadow=!0,s.add(vt)}w(0,0,r,M),w(0,b,r,r-b),w(0,M,v,b-M),w(S,M,r-S,b-M),w(v,M,S-v,b-M,y.ceiling);let R=(D,X)=>i.at(D,X)!==1,A=[];for(let D=0;D<46;D++)for(let X=0;X<46;X++)i.at(X,D)===1&&(R(X+1,D)||R(X-1,D)||R(X,D+1)||R(X,D-1))&&A.push([X,D]);let N=(D,X,it,st)=>{let yt=D,xt=X;for(;yt>=0&&xt>=0&&yt<46&&xt<46;){if(i.at(yt,xt)!==1)return!1;yt+=it,xt+=st}return!0},F=yg(e,i.extracts),O=new _e(2,3.4-.75),I=[],V=[],$=[],W=new Set;if(!n)for(let D=y.y;D<y.y+y.h;D++){let X=i.at(y.x-1,D)===1?.71:3.4+.28,it=new Ue;if(it.position.set(v+.21,(7.98+X)/2,(D+.5)*2),it.rotation.y=Math.PI/2,it.scale.y=(7.98-X)/(3.4-.75),it.updateMatrix(),I.push(it.matrix),(D-y.y)%4===2){let st=new Ue;st.position.set(v+5,3.8,(D+.5)*2+1.5),st.rotation.set(0,-.28,-.96),st.scale.set(1.4,2.9,1),st.updateMatrix(),V.push(st.matrix)}}for(let[D,X]of A)for(let[it,st,yt]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!R(D+it,X+st)||!N(D-it,X-st,-it,-st)||!n&&D===y.x-1&&it===1&&X>=y.y&&X<y.y+y.h)continue;W.add(X*46+D);let xt=new Ue;if(xt.position.set((D+.5+it*.502)*2,.4+(3.4-.75)/2,(X+.5+st*.502)*2),xt.rotation.y=yt,X===y.y-1&&st===1&&D>=y.x&&D<y.x+y.w){let gt=y.ceiling-1;xt.scale.y=gt/(3.4-.75),xt.position.y=.4+gt/2}xt.updateMatrix(),I.push(xt.matrix);let J=new Ue;if(J.position.set((D+.5+it*.505-st*.5)*2,(3.4-.35)/2+.2,(X+.5+st*.505+it*.5)*2),J.updateMatrix(),$.push(J.matrix),(D*3+X)%5===0&&c.push({x:(D+.5+it*1.2)*2,y:2.2,z:(X+.5+st*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),!(!n&&X===y.y-1&&st===1&&D>=y.x&&D<y.x+y.w&&Math.abs(D+.5-y.cx)>2)&&(D+X)%2===0){let gt=new Ue;if(gt.position.set((D+.5+it*1.45)*2,1.55,(X+.5+st*1.45)*2),gt.rotation.set(0,yt,0),gt.rotateX(-.62),gt.updateMatrix(),V.push(gt.matrix),n){let Dt=new Ue;Dt.position.set((D+.5+it*1.2)*2,1.6,(X+.5+st*1.2)*2),Dt.rotation.set(0,yt+Math.PI/2,0),Dt.rotateZ(NM),Dt.updateMatrix(),V.push(Dt.matrix)}}}let lt=A.filter(([D,X])=>!W.has(X*46+D)),tt=A.filter(([D,X])=>W.has(X*46+D)),ot=new Ke(2,3.4,2);ot.translate(0,3.4/2,0);let ct=mg(Lg(e),n);if(lt.length){let D=new En(ot,ct,lt.length);D.castShadow=!0,D.receiveShadow=!0,lt.forEach(([X,it],st)=>{x.makeTranslation((X+.5)*2,0,(it+.5)*2),D.setMatrixAt(st,x)}),s.add(D)}if(tt.length){let D=new En(ot,ct,tt.length);D.castShadow=!1,D.receiveShadow=!0,tt.forEach(([X,it],st)=>{x.makeTranslation((X+.5)*2,0,(it+.5)*2),D.setMatrixAt(st,x)}),s.add(D)}if($.length){let D=new En(new Ke(.14,3.4-.35,.14),new Be({color:1446416,roughness:.4,metalness:.65}),$.length);D.castShadow=!0,D.receiveShadow=!0,$.forEach((X,it)=>D.setMatrixAt(it,X)),s.add(D)}if(I.length){let D=new En(O,F,I.length);I.forEach((X,it)=>D.setMatrixAt(it,X)),s.add(D)}if(V.length){let D=kg(64,128,(it,st,yt)=>{let xt=it.createLinearGradient(0,0,0,yt);n?(xt.addColorStop(0,"rgba(175,212,216,0)"),xt.addColorStop(.22,"rgba(175,212,216,0.82)"),xt.addColorStop(.7,"rgba(120,168,174,0.32)"),xt.addColorStop(1,"rgba(80,125,130,0)")):(xt.addColorStop(0,"rgba(255,214,138,0)"),xt.addColorStop(.22,"rgba(255,214,138,0.85)"),xt.addColorStop(.7,"rgba(255,196,112,0.35)"),xt.addColorStop(1,"rgba(255,180,96,0)")),it.fillStyle=xt,it.fillRect(0,0,st,yt),it.globalCompositeOperation="destination-in";let J=it.createLinearGradient(0,0,st,0);J.addColorStop(0,"rgba(0,0,0,0)"),J.addColorStop(.3,"rgba(0,0,0,1)"),J.addColorStop(.7,"rgba(0,0,0,1)"),J.addColorStop(1,"rgba(0,0,0,0)"),it.fillStyle=J,it.fillRect(0,0,st,yt),it.globalCompositeOperation="source-over"}),X=new En(new _e(1.75,3.8),_g(new ke({map:D,transparent:!0,opacity:n?.16:.12,blending:ti,depthWrite:!1,side:An,fog:!1})),V.length);V.forEach((it,st)=>X.setMatrixAt(st,it)),s.add(X)}if(!n){let D=s.fog.color.clone(),X=new Gt(10056534);s.onBeforeRender=(it,st,yt)=>{let xt=yt.position,J=ch.smoothstep(Math.min(xt.x-v,S-xt.x,xt.z-M,b-xt.z),0,3);s.fog.color.copy(D).lerp(X,J),s.fog.near=18-10*J,s.fog.far=74-4*J}}for(let D of i.rooms){if(D.type==="lobby"){for(let it of[7,15,23,29])c.push({x:D.cx*2,y:4.3,z:it,c:16768426,i:6,d:14,k:1.55});continue}let X=Math.max(1,Math.floor(D.w*D.h/30));for(let it=0;it<X;it++){let st=(D.x+D.w*(it+.5)/X)*2,yt=(D.y+D.h/2)*2;c.push({x:st,y:3,z:yt,c:n?12769500:16763024,i:n?D.type==="dome"?3.4:D.type==="bridge"?1.5:2.1:["suite","vault","office"].includes(D.type)?1.65:3.2,d:n?17:14,k:n?1.4:1.15})}}Ng(s,i,A,R);for(let D of bg())h.hide.push(D);let P=_f(),Z=(D,X=.8,it=0)=>new Be({color:D,roughness:X,metalness:it}),U=(D,X,it,st,yt=0,xt=0,J=0)=>{let vt=new $t(new Ke(D,X,it),st);return vt.position.set(yt,xt+X/2,J),vt},nt=new De;for(let D of i.props){let X=new De;(Fh[D.kind]||Fh.table)(X,P,e,D);let it=(D.x+.5)*2,st=(D.y+.5)*2;X.position.set(it,0,st),X.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][D.face]??0,X.updateMatrixWorld(!0);let yt=new Bn().setFromObject(X);if(D.kind==="holo"){f(it-.84,st-.84,it+.84,st+.84,.42,!1);for(let xt of[-1,1])f(it+xt*1.67-.05,st-2,it+xt*1.67+.05,st+2,1,!1)}else if(D.kind==="planter")f(it-.36,st-.36,it+.36,st+.36,yt.max.y,!!D.tall);else{let xt=yt.max.x-yt.min.x>.4?.02:0,J=yt.max.z-yt.min.z>.4?.02:0;f(yt.min.x+xt,yt.min.z+J,yt.max.x-xt,yt.max.z-J,yt.max.y,!!D.tall)}D.kind==="barrier"&&i.barriers.push(i.colliders.at(-1)),nt.add(X)}bf(nt,s,!0);let pt={drawer:()=>[U(1.3,.9,.7,P.wood,0,0,-.55),U(1.1,.04,.02,P.brass,0,.6,-.19)],suitcase:()=>[U(.9,.35,.6,P.red,0,0,-.3),U(.3,.06,.06,P.dark,0,.35,-.3)],minibar:()=>[U(.8,1,.7,P.dark,0,0,-.55),U(.7,.85,.02,Z(4872796),0,.08,-.19)],medbox:()=>[U(.9,.6,.5,P.cream,0,.6,-.7),U(.3,.1,.02,P.red,0,.85,-.44)],weaponcase:()=>[U(1.5,.45,.7,Z(4147770),0,0,-.45),U(1.5,.04,.72,P.steel,0,.45,-.45)],pc:()=>[U(.5,.9,.9,P.dark,0,0,-.45),U(.04,.5,.6,Z(2797823),.26,.2,-.45)],safe:()=>[U(1,1.1,.9,Z(3815996),0,0,-.45),U(.18,.18,.04,P.brass,.15,.6,0)],gallery:()=>[U(1,.9,1,P.marble,0,0,-.3),U(.9,.8,.9,P.glass,0,.9,-.3)],serverrack:()=>[U(1.25,2.25,.72,P.darkMetal,0,0,-.46),U(1.08,2.02,.03,P.rackFace,0,.11,-.095),U(1.12,2.08,.025,P.glass,0,.1,-.075),U(.025,.42,.03,P.black,-.5,.95,-.055),U(.025,.42,.03,P.black,.5,.95,-.055)],cybercase:()=>[U(.96,.88,.96,P.darkMarble,0,0,-.32),U(.86,.9,.86,P.glass,0,.88,-.32),U(.9,.06,.9,P.darkMetal,0,1.78,-.32),U(.78,.02,.78,P.whiteLed,0,1.75,-.32),U(.32,.24,.32,P.steel,0,1.18,-.32),U(.14,.14,.14,P.cyanLed,0,1.23,-.32)],terminal:()=>[U(.68,1.05,.56,P.darkMetal,0,0,-.42),U(.56,.4,.03,P.termScreen,0,1.05,-.3)]},dt=new Fs(.16);for(let D of i.containers){let X=new De;(pt[D.kind]||pt.drawer)().forEach(xt=>X.add(xt)),X.position.set((D.x+.5)*2,0,(D.y+.5)*2),X.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][D.face]??0,X.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),s.add(X),X.updateMatrixWorld(!0);let it=new Bn().setFromObject(X),st=D.kind==="serverrack"||D.kind==="cybercase";st&&(i.g[D.y*46+D.x]=2),f(it.min.x,it.min.z,it.max.x,it.max.z,it.max.y,st);let yt=new $t(dt,new ke({color:n?6092768:16757596,fog:!1}));yt.position.set((D.x+.5)*2,st?2.45:1.9,(D.y+.5)*2),s.add(yt),D.mesh=X,D.marker=yt}if(u.length){let D=kg(64,64,(it,st,yt)=>{let xt=it.createRadialGradient(st/2,yt/2,st*.12,st/2,yt/2,st*.5);xt.addColorStop(0,"rgba(14,8,4,0.52)"),xt.addColorStop(.55,"rgba(14,8,4,0.24)"),xt.addColorStop(1,"rgba(14,8,4,0)"),it.fillStyle=xt,it.fillRect(0,0,st,yt)}),X=new En(new _e(1,1),new ke({map:D,transparent:!0,depthWrite:!1}),u.length);u.forEach((it,st)=>X.setMatrixAt(st,it)),s.add(X)}for(let D of i.extracts){if(!D.active)continue;let X=D.x*2,it=D.y*2,st=new $t(new ua(2.3,2.6,48),new ke({color:n?12255231:16761447,transparent:!0,opacity:.8,side:An,fog:!1}));st.rotation.x=-Math.PI/2,st.position.set(X,.03,it),s.add(st),c.push({x:X,y:1.55,z:it,c:n?12779519:16756305,i:5,d:7,k:1.5}),D.ring=st}return xg(i),t.shadowMap.needsUpdate=!0,d}function zh(i,t,e){let n=[];for(let o=0;o<e;o++){let a=new pr(16763024,0,10,1.2);i.add(a),n.push(a)}let s=t.map(()=>0),r=t.map((o,a)=>a);return{pool:n,update(o,a){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-o,t[c].z-a);r.sort((c,h)=>s[c]-s[h]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,h)=>{let d=t[r[h]];if(!d){c.intensity=0;return}c.position.set(d.x,d.y,d.z),c.color.setHex(d.c),c.distance=d.d,c.decay=d.k,c.intensity=d.i*Math.min(1,(l-s[r[h]])/3)})},dispose(){n.forEach(o=>i.remove(o))}}}var Vh={},Gh=new Uint8Array(256);for(let i=0;i<256;i++)Gh[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function Ug(i){if(Vh.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new _i;e.environment=xo(i),e.environmentIntensity=1.3,e.add(new ds(16771276,2501174,1));let n=new bi(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new bi(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),o=i.getClearColor(new Gt),a=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let h=Lt[c],d=h.w*112,u=h.h*112,f=ng(c);f.rotation.set(.08,Math.PI/2-.14,-.04),f.updateMatrixWorld(!0);let p=new Bn().setFromObject(f),x=p.getCenter(new L),g=p.getSize(new L);f.position.sub(x),e.add(f);let m=d/u,_=Math.max(g.y*.5,g.x*.5/m)*1.14,y=_*m,v=new Fi(-y,y,_,-_,.05,10);v.position.set(0,0,3),v.lookAt(0,0,0);let S=new je(d,u,{format:ei,type:hn,depthBuffer:!0});i.setRenderTarget(S),i.clear(!0,!0,!0),i.render(e,v);let M=new Uint8Array(d*u*4);i.readRenderTargetPixels(S,0,0,d,u,M);let b=document.createElement("canvas");b.width=d,b.height=u;let w=b.getContext("2d"),R=w.createImageData(d,u),A=R.data;for(let N=0;N<u;N++){let F=u-1-N;for(let O=0;O<d;O++){let I=(F*d+O)*4,V=(N*d+O)*4;A[V]=Gh[M[I]],A[V+1]=Gh[M[I+1]],A[V+2]=Gh[M[I+2]],A[V+3]=M[I+3]}}w.putImageData(R,0,0),Vh[c]=b.toDataURL("image/png"),e.remove(f),wh(f),S.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(o,a),i.shadowMap.enabled=l}}var ue=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,te=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([o,a])=>`<stop offset="${o}" stop-color="${a}"/>`).join("")}</linearGradient>`,Hh=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,o])=>`<stop offset="${r}" stop-color="${o}"/>`).join("")}</radialGradient>`,Er={a9:ue("0 0 64 64",te("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+te("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:ue("0 0 64 64",te("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+te("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:ue("0 0 64 64",te("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+te("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:ue("0 0 64 64",te("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+te("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:ue("0 0 64 64",te("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:ue("0 0 64 64",te("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:ue("0 0 64 64",te("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+te("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:ue("0 0 64 64",te("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:ue("0 0 64 64",te("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:ue("0 0 64 84",te("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:ue("0 0 64 64",te("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:ue("0 0 64 112",te("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:ue("0 0 64 64",te("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:ue("0 0 64 64",te("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:ue("0 0 64 64",te("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:ue("0 0 64 64",te("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:ue("0 0 64 112",te("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:ue("0 0 64 112",te("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+te("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:ue("0 0 112 64",te("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:ue("0 0 64 64",te("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:ue("0 0 64 64",te("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:ue("0 0 64 64",te("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:ue("0 0 64 64",te("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:ue("0 0 112 64",te("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:ue("0 0 64 64",te("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+Hh("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:ue("0 0 64 64",te("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:ue("0 0 64 168",te("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:ue("0 0 64 96",te("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:ue("0 0 64 64",te("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+te("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:ue("0 0 64 64",Hh("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:ue("0 0 64 64",te("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+te("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:ue("0 0 64 64",te("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+te("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:ue("0 0 64 64",te("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+Hh("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:ue("0 0 64 64",Hh("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)},Mf=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M10 40 Q10 12 32 11 Q54 12 54 40 L54 46 L44 46 L42 40 L22 40 L20 46 L10 46 Z" fill="url(#${i})" stroke="${n}" stroke-width="1.5"/>
   <path d="M14 30 Q32 22 50 30" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>${s}`);Object.assign(Er,{helm1:Mf("h1","#4a5366","#262b36","#6f7a92",'<rect x="16" y="40" width="32" height="12" rx="2" fill="rgba(160,200,255,0.25)" stroke="#8ea2c4" stroke-width="1"/>'),helm2:Mf("h2","#5c6448","#30361f","#7e8a62",'<rect x="27" y="11" width="10" height="7" rx="1" fill="#1d2115" stroke="#5c6745"/><rect x="7" y="30" width="5" height="12" rx="1" fill="#1d2115"/><rect x="52" y="30" width="5" height="12" rx="1" fill="#1d2115"/>'),helm3:Mf("h3","#3c3f48","#18191e","#707482",`<rect x="14" y="36" width="36" height="16" rx="3" fill="#24262d" stroke="#5c606e" stroke-width="1.2"/>${[19,25,31,37,43].map(i=>`<rect x="${i}" y="40" width="3" height="8" fill="#0e0f12"/>`).join("")}`),vest4:ue("0 0 64 64",te("v4","0","0","0","1",[["0%","#2f3a33"],["100%","#141a16"]])+te("v4p","0","0","1","1",[["0%","#5d6b60"],["100%","#222a24"]]),`<path d="M11 6 L23 6 L25 13 L39 13 L41 6 L53 6 L57 22 L59 34 L56 58 L8 58 L5 34 L7 22 Z" fill="url(#v4)" stroke="#71806f" stroke-width="1.5"/>
     <path d="M5 14 L17 14 L17 30 L3 30 Z M47 14 L59 14 L61 30 L47 30 Z" fill="#1c231e" stroke="#56645a" stroke-width="1"/>
     <rect x="15" y="17" width="34" height="36" rx="3" fill="url(#v4p)" stroke="#8a9a8a" stroke-width="1.3"/>
     <rect x="18" y="45" width="28" height="10" rx="1" fill="#2a332c" stroke="#56645a" stroke-width="0.8"/>
     <rect x="19" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/><rect x="33" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/>`)});var Sf=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M18 6 L24 6 L26 18 L38 18 L40 6 L46 6 L48 20 L48 28 L16 28 L16 20 Z" fill="none" stroke="${t}" stroke-width="3"/>
   <rect x="8" y="26" width="48" height="${s*13+6}" rx="3" fill="url(#${i})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
   ${Array.from({length:s},(r,o)=>Array.from({length:n},(a,l)=>{let c=44/n;return`<rect x="${10+l*c}" y="${29+o*13}" width="${c-2}" height="11" rx="1.5" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><rect x="${11+l*c}" y="${30+o*13}" width="${c-4}" height="3" fill="rgba(255,255,255,0.12)"/>`}).join("")).join("")}`);Object.assign(Er,{rig1:Sf("r1","#6d6350","#3e3729",3,1),rig2:Sf("r2","#56604a","#2e3426",4,2),rig3:Sf("r3","#4a4e57","#24262c",5,2)});var Og=i=>te(i,"0","0","0","1",[["0%","#6a707a"],["45%","#2c3036"],["100%","#15171a"]]),Fg=(i,t,e,n)=>ue("0 0 64 64",Og(i),`<g transform="rotate(-30 32 32)"><rect x="${t}" y="${32-n}" width="${e-t}" height="${n*2}" rx="3" fill="url(#${i})" stroke="#7a808c" stroke-width="1"/>${Array.from({length:Math.floor((e-t-12)/3)},(s,r)=>`<line x1="${t+6+r*3}" y1="${32-n+1}" x2="${t+6+r*3}" y2="${32+n-1}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>`).join("")}<rect x="${t-3}" y="${32-n*.45}" width="3" height="${n*.9}" fill="#3a3e45"/></g>`);Object.assign(Er,{sup9:Fg("s9",10,54,7),supR:Fg("sR",6,58,9),comp:ue("0 0 64 64",Og("cp"),`<g transform="rotate(-30 32 32)"><rect x="16" y="24" width="32" height="16" rx="2" fill="url(#cp)" stroke="#7a808c"/>${[22,30,38].map(i=>`<rect x="${i}" y="27" width="4" height="10" rx="1" fill="#0b0c0e"/>`).join("")}<rect x="12" y="28" width="4" height="8" fill="#3a3e45"/></g>`),vgrip:ue("0 0 64 64",te("vg","0","0","1","0",[["0%","#1a1c20"],["50%","#3c4048"],["100%","#16171a"]]),`<rect x="14" y="10" width="36" height="8" rx="1.5" fill="#2b2e34" stroke="#5c616c"/><rect x="24" y="16" width="16" height="40" rx="4" fill="url(#vg)" stroke="#5c616c"/>${[24,30,36,42,48].map(i=>`<line x1="25" y1="${i}" x2="39" y2="${i}" stroke="#0d0e10" stroke-width="1.5"/>`).join("")}`),agrip:ue("0 0 64 64",te("ag","0","0","1","1",[["0%","#3c4048"],["100%","#16171a"]]),'<path d="M8 22 L56 22 L56 28 L50 30 L18 44 L12 40 Z" fill="url(#ag)" stroke="#5c616c" stroke-width="1.2"/><rect x="8" y="18" width="48" height="6" rx="1" fill="#2b2e34"/>'),stockT:ue("0 0 64 64",te("st","0","0","0","1",[["0%","#40444c"],["100%","#18191d"]]),'<path d="M4 26 L40 22 L58 20 L60 46 L48 46 L42 36 L4 34 Z" fill="url(#st)" stroke="#646a76" stroke-width="1.2"/><rect x="56" y="18" width="5" height="30" rx="1.5" fill="#0e0f11"/><rect x="26" y="18" width="16" height="5" rx="1" fill="#2a2d33"/>'),stockL:ue("0 0 64 64",te("sl","0","0","0","1",[["0%","#5b616b"],["100%","#25282d"]]),'<path d="M4 28 L56 22 L58 44 L50 44 L50 32 L4 34 Z" fill="none" stroke="url(#sl)" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="20" width="5" height="26" rx="1.5" fill="#121315"/>')});var wf=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","1","0",[["0%","#16171a"],["50%","#3a3d44"],["100%","#121315"]]),s?`<rect x="22" y="6" width="14" height="16" rx="1" fill="url(#${i})" stroke="#5c616c"/><circle cx="29" cy="38" r="20" fill="url(#${i})" stroke="#5c616c" stroke-width="1.3"/><circle cx="29" cy="38" r="7" fill="#24262b" stroke="#707582"/><text x="29" y="41" font-size="7" fill="#e0a030" text-anchor="middle" font-family="sans-serif" font-weight="700">60</text>`:`<path d="M${32-e/2} 6 L${32+e/2} 6 L${32+e/2+n} ${6+t} L${32-e/2+n} ${6+t} Z" fill="url(#${i})" stroke="#5c616c" stroke-width="1.2"/>${Array.from({length:5},(r,o)=>`<circle cx="${32+n*(.2+o*.15)}" cy="${14+o*(t-14)/5}" r="1.4" fill="#0b0c0e"/>`).join("")}<rect x="${32-e/2+n-1}" y="${4+t}" width="${e+2}" height="5" rx="1" fill="#25272c"/>`);Object.assign(Er,{mag9x:wf("m9",50,10,0,!1),drum556:wf("md",54,16,6,!1),mag762x:wf("m7",48,14,8,!1)});var FM={a9ap:["a9","#3a8a4a","AP"],a556ap:["a556","#2f6fbf","AP"],a762ap:["a762","#b02a24","AP"],a12slug:["a12","#e0a030","SLUG"]};for(let[i,[t,e,n]]of Object.entries(FM))Er[i]=Er[t].replace("</svg>",`<rect x="4" y="2" width="56" height="5" rx="1" fill="${e}"/><rect x="${n.length>2?30:40}" y="50" width="${n.length>2?32:22}" height="12" rx="2" fill="${e}"/><text x="${n.length>2?46:51}" y="59.5" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="800">${n}</text></svg>`);function Bg(i){return Vh[i]?`<img src="${Vh[i]}" alt="" draggable="false">`:Er[i]||""}var Ka=new Map,Wh=()=>{},Ef=()=>[],yo=()=>{},Af=null;function Hg(i){i.refresh&&(Wh=i.refresh),i.menu&&(Ef=i.menu),i.toast&&(yo=i.toast),i.install&&(Af=i.install)}var Tf={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},zg=i=>Object.values(i.mods||{}).reduce((t,e)=>t+(e&&Lt[e.key]?Ti(e):0),0);function Cf(){Ka.clear()}var xn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function _o(i,t){let e=be(i),n=ms[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${Zi(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Ws(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${Xs(i).mag}`:e.type==="armor"?r=`${e.armor.cls}\u7EA7 ${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}`:(e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let o=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${o}>${Bg(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function Ar(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",Ka.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=_o(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||Wg(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function Gg(i,t,e,n,s,r){i.innerHTML="";let o=document.createElement("div");o.className="slot-box",o.dataset.drop="1";let a=e();if(o.innerHTML=`<span class="sl-k">${t}</span>`,a){let l=_o(a);l.classList.add("in-slot"),l.style.width="",l.style.height="",Wg(l,a,{kind:"slot",get:e,set:n,owner:r}),o.appendChild(l)}Ka.set(o,{kind:"slot",get:e,set:n,accept:s,owner:r,el:o}),i.appendChild(o)}function Vg(i,t){Ka.set(i,{kind:"eater",fn:t,el:i})}var le=null;function Wg(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),Js();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/Zi(t);le={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),Js(),zM(n.clientX,n.clientY,Ef(t,e))}),i.addEventListener("pointerenter",n=>HM(t,i)),i.addEventListener("pointerleave",Js),i.addEventListener("dblclick",()=>{Js();let n=Ef(t,e);n[0]&&(n[0].fn(),Wh())})}addEventListener("pointermove",i=>{if(le&&!(!le.moved&&Math.hypot(i.clientX-le.sx,i.clientY-le.sy)<5)){if(!le.moved){le.moved=!0,le.ghost=_o(le.item),le.ghost.classList.add("drag-ghost"),document.body.appendChild(le.ghost),le.el.classList.add("dragging");let t=le.el.getBoundingClientRect();le.cellPx=t.width/Zi(le.item)}le.ghost.style.left=i.clientX-le.ox+"px",le.ghost.style.top=i.clientY-le.oy+"px",UM(i)}});addEventListener("keydown",i=>{if(le&&le.moved&&i.code==="KeyR"){let t=be(le.item);if(t.w===t.h)return;le.item.rot=!le.item.rot;let e=_o(le.item);e.classList.add("drag-ghost"),e.style.left=le.ghost.style.left,e.style.top=le.ghost.style.top,le.ghost.replaceWith(e),le.ghost=e,[le.ox,le.oy]=[le.oy,le.ox]}});function Xg(i,t=le){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?Ka.get(e):null}function Rf(i,t,e=le){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var gi=null;function UM(i){gi&&(gi.remove(),gi=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=Xg(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(le.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=Rf(t,i),s=!t.readonly&&Fa(t.grid,Zi(le.item),Ws(le.item),e,n,le.item)&&qg(le.item,t);gi=document.createElement("div"),gi.className="drop-hl "+(s?"ok":"no"),gi.style.left=`calc(${e} * var(--cell))`,gi.style.top=`calc(${n} * var(--cell))`,gi.style.width=`calc(${Zi(le.item)} * var(--cell))`,gi.style.height=`calc(${Ws(le.item)} * var(--cell))`,t.el.appendChild(gi)}function qg(i,t){let e=be(i);return!((e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length||i.grid===t.grid)}addEventListener("pointerup",i=>{if(!le)return;let t=le;if(le=null,gi&&(gi.remove(),gi=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=Xg(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&OM(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),Wh()});function Za(i,t){if(t.kind==="grid"){let n=Fm(t.grid,i);return pi(t.grid,i),()=>Ua(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function OM(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Za(i,t),!0):!1;if(be(i).type==="mod"&&Af){let l=null;if(e.kind==="slot")l=e.get();else{let[c,h]=Rf(e,n,s),d=e.grid.items.find(u=>c>=u.x&&h>=u.y&&c<u.x+Zi(u.item)&&h<u.y+Ws(u.item));d&&(l=d.item)}if(l&&be(l).type==="weapon")return Af(i,l,()=>Za(i,t))}if(e.kind==="slot"){if(!e.accept(i))return yo("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Za(i,t);if(l){if(l.grid&&l.grid.items.length)return c(),yo("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305/\u80F8\u6302"),!1;if(t.kind==="grid"){let h={x:0,y:0},d=BM(t.grid,l);if(!d)return c(),yo("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=d.rot,Ua(t.grid,l,d.x,d.y)}else if(t.accept?t.accept(l):be(l).slot===be(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!qg(i,e))return yo("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1;if(e.grid.only&&!e.grid.only.includes(be(i).type))return yo("\u80F8\u6302\u53EA\u80FD\u653E\u5F39\u836F\u548C\u836F\u54C1"),!1;let[r,o]=Rf(e,n,s),a=be(i);if(a.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&o>=l.y&&r<l.x+Zi(l.item)&&o<l.y+Ws(l.item)){let c=a.stack-l.item.qty;if(c<=0)return!1;let h=Math.min(c,i.qty);return l.item.qty+=h,i.qty-=h,i.qty<=0&&Za(i,t),!0}}return Fa(e.grid,Zi(i),Ws(i),r,o,i)?(Za(i,t),Ua(e.grid,i,r,o),!0):!1}function BM(i,t){for(let e of[!1,!0]){let n=be(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let o=0;o<=i.h-r;o++)for(let a=0;a<=i.w-s;a++)if(Fa(i,s,r,a,o))return{x:a,y:o,rot:e}}return null}var Ci=null;function zM(i,t,e){if(vo(),!e.length)return;Ci=document.createElement("div"),Ci.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{vo(),s.fn(),Wh()},Ci.appendChild(r)}document.body.appendChild(Ci);let n=Ci.getBoundingClientRect();Ci.style.left=Math.min(i,innerWidth-n.width-8)+"px",Ci.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function vo(){Ci&&(Ci.remove(),Ci=null)}addEventListener("pointerdown",i=>{Ci&&!Ci.contains(i.target)&&vo()},!0);var Ki=null;function HM(i,t){if(le)return;Js();let e=be(i),n=ms[e.rarity],s="";if(e.type==="weapon"){let l=Xs(i),c=Gn[e.weapon],h=Lt[i.ammo],d=Math.round((l.recoil/c.recoil-1)*100),u=Math.round((l.adsTime/c.adsTime-1)*100);s=`<div class="tl">\u4F24\u5BB3 <b>${Math.round(l.dmg)}${l.pellets>1?"\xD7"+l.pellets:""}</b> \xB7 \u7A7F\u900F <b>${l.pen}</b> \u7EA7</div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 ${h?h.name:""}</div>`,(d||u)&&(s+=`<div class="tl">\u540E\u5750 <b>${d>0?"+":""}${d}%</b> \xB7 \u5F00\u955C <b>${u>0?"+":""}${u}%</b></div>`);let f=Object.keys(Tf).filter(p=>Object.values(Lt).some(x=>x.type==="mod"&&x.mod.kind===p&&x.mod.fits.includes(i.key)));f.length&&(s+=`<div class="tmods">${f.map(p=>{let x=i.mods&&i.mods[p];return`<span class="${x?"on":""}"><i>${Tf[p]}</i>${x?Lt[x.key].short:"\u7A7A"}</span>`}).join("")}</div>`)}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 ${e.slot==="helmet"?"\u53EA\u9632\u5934\u90E8":"\u53EA\u9632\u8EAB\u4F53"}</div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}</b>${i.max&&i.max<e.armor.dur?` <i>\uFF08\u51FA\u5382 ${e.armor.dur}\uFF09</i>`:""}</div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="rig"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b> \xB7 \u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</div>`),e.type==="mod"&&(s=`<div class="tl">${Tf[e.mod.kind]} \xB7 <b>${xh(e.mod)}</b></div><div class="tl">\u9002\u7528 ${e.mod.fits.map(l=>Lt[l].short).join(" / ")}</div><div class="tl">\u5728\u4ED3\u5E93\u91CC\u62D6\u5230\u67AA\u4E0A\u5B89\u88C5</div>`),e.type==="ammo"&&(s=`<div class="tl">\u7A7F\u900F\u7B49\u7EA7 <b>${e.pen}</b>${e.slug?" \xB7 \u72EC\u5934\u5F39":""}${e.dmgK?` \xB7 \u4F24\u5BB3 ${Math.round(e.dmgK*100)}%`:""}</div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Ki=document.createElement("div"),Ki.className="tip",Ki.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${xn(Ti(i))}</b>${zg(i)?` <i>\u542B\u914D\u4EF6 ${xn(zg(i))}</i>`:""}</div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Ki);let r=t.getBoundingClientRect(),o=Ki.getBoundingClientRect(),a=r.right+8;a+o.width>innerWidth-8&&(a=r.left-o.width-8),Ki.style.left=Math.max(8,a)+"px",Ki.style.top=Math.max(8,Math.min(r.top,innerHeight-o.height-8))+"px"}function Js(){Ki&&(Ki.remove(),Ki=null)}var Pf=(i,t=document)=>t.querySelector(i),GM={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},Xh=class{constructor(t){this.root=t,t.innerHTML=`
      <div id="h-vign"></div><div id="h-dmg"></div>
      <div id="h-cross"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><u></u></div>
      <div id="h-hm"><i></i><i></i><i></i><i></i></div>
      <div id="h-top"><div id="h-timer">15:00</div><div id="h-zone">\u2014</div><div id="h-compass"><div id="h-tape"></div></div></div>
      <div id="h-mm"><canvas></canvas><div class="mm-k">M \u5927\u5730\u56FE</div></div>
      <div id="h-feed"></div>
      <div id="h-prompt"></div>
      <div id="h-prog"><b></b><u><i></i></u></div>
      <div id="h-extract"><span class="ek">\u6B63\u5728\u64A4\u79BB</span><b id="h-ext-name"></b><div class="ec" id="h-ext-c">8.0</div><u><i id="h-ext-bar"></i></u></div>
      <div id="h-banner"></div>
      <div id="h-vitals"><div class="hrow"><span id="h-hp">100</span><span class="hk">\u751F\u547D</span><span id="h-armor"></span></div><div id="h-hbar"><i id="h-hghost"></i><i id="h-hfill"></i></div><div id="h-sbar"><i id="h-sfill"></i></div><div id="h-stance"></div></div>
      <div id="h-weapon"><div class="wn" id="h-wname"></div><div class="wa"><svg id="h-wsil" viewBox="0 0 120 40"><path></path></svg><span id="h-mag">0</span><span id="h-res">0</span></div><div id="h-wrule"><i id="h-wrel"></i></div><div class="wk"><kbd>1</kbd><kbd>2</kbd> \u4E3B\u6B66\u5668 <kbd>3</kbd> \u624B\u67AA <kbd>T</kbd> \u5F39\u79CD <kbd>4</kbd> \u6CBB\u7597 <kbd>Tab</kbd> \u80CC\u5305</div></div>
      <div id="h-loot">\u80CC\u5305\u4EF7\u503C <b id="h-lootv">\xA50</b></div>
      <div id="h-bigmap" class="hidden"><canvas></canvas><div class="bm-legend"><span><i class="ex"></i>\u5F00\u653E\u64A4\u79BB\u70B9</span><span><i class="exo"></i>\u5DF2\u5173\u95ED</span><span><i class="ct"></i>\u672A\u641C\u7D22\u5BB9\u5668</span><span><i class="me"></i>\u4F60</span></div></div>
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=Pf("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=Pf("#h-mm canvas",t),this.big=Pf("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let o=t.at(r,s);if(o===0)n.fillStyle="rgba(200,180,150,.42)";else if(o===3)n.fillStyle="rgba(200,180,150,.26)";else if(o===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,o,a)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,h=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=h);let d=r.getContext("2d");d.clearRect(0,0,c,h),d.save();let u=a?c/96:Math.min(c,h)/184;a?(d.translate(c/2,h/2),d.rotate(e.yaw),d.scale(u,u),d.translate(-e.x/2*4,-e.z/2*4)):(d.translate((c-184*u)/2,(h-184*u)/2),d.scale(u,u)),d.drawImage(this.base,0,0);for(let p of t.containers)p.opened||(d.fillStyle="#ffb35c",d.fillRect(p.x*4+1,p.y*4+1,2,2));for(let p of n.extracts)d.beginPath(),d.arc(p.x*4,p.y*4,a?5:6,0,7),d.strokeStyle=p.active?"#7fe08f":"rgba(255,90,60,.7)",d.lineWidth=2,d.stroke(),a||(d.fillStyle=p.active?"#7fe08f":"rgba(255,120,90,.8)",d.font="bold 8px sans-serif",d.textAlign="center",d.fillText(p.name+(p.active?"":"\uFF08\u5173\u95ED\uFF09"),p.x*4,p.y*4-9));for(let p of t.enemies)!p.dead&&p.spotted>0&&(d.fillStyle=`rgba(255,67,38,${Math.min(1,p.spotted)})`,d.beginPath(),d.arc(p.x/2*4,p.z/2*4,2.2,0,7),d.fill());d.restore(),d.save(),a?d.translate(c/2,h/2):(d.translate((c-184*u)/2+e.x/2*4*u,(h-184*u)/2+e.z/2*4*u),d.rotate(-e.yaw));let f=a?7*l:8*l;d.fillStyle="#fff",d.strokeStyle="#000",d.lineWidth=1.5,d.beginPath(),d.moveTo(0,-f),d.lineTo(f*.7,f*.8),d.lineTo(0,f*.35),d.lineTo(-f*.7,f*.8),d.closePath(),d.fill(),d.stroke(),d.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let o=t.zoneName();s["h-zone"].textContent=o;let a=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(a+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor,h=t.lo.helmet,d=c?Math.ceil(c.dur):"",u=h?Math.ceil(h.dur):"";d+"|"+u!==this.arKey&&(this.arKey=d+"|"+u,s["h-armor"].innerHTML=(h?`<span class="${h.dur<=0?"brk":""}">\u76D4${Lt[h.key].armor.cls} ${Math.ceil(h.dur)}</span>`:"")+(c?`<span class="${c.dur<=0?"brk":""}">\u7532${Lt[c.key].armor.cls} ${Math.ceil(c.dur)}</span>`:"")),s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let f=t.curWeapon(),p=f?f.item.key:"";p!==this.silKey&&(this.silKey=p,this.sil.setAttribute("d",GM[f?Lt[p].weapon:""]||"")),f?(s["h-wname"].textContent=t.itemName(f.item)+" \xB7 "+(f.W.ammoName||""),s["h-mag"].textContent=f.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=f.item.mag===0?"empty":f.item.mag<=f.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let x=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,x)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=xn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let g=this.dmgInds.length-1;g>=0;g--){let m=this.dmgInds[g];if(m.t+=e,m.t>=m.dur){m.el.remove(),this.dmgInds.splice(g,1);continue}let _=-Math.atan2(m.x-n.x,m.z-n.z)+n.yaw+Math.PI,y=m.t/m.dur,v=y<.35?1:Math.pow(1-(y-.35)/.65,1.4),S=m.t<.12?1.12-m.t/.12*.12:1;m.el.style.transform=`rotate(${_}rad) scale(${S})`,m.el.style.opacity=v.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var bo={high:{name:"\u9AD8",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1.2,refl:.45,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.35,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.85,maxDpr:1,refl:0,ssao:!1}},If=["low","mid","high"],Ja=i=>bo[i.quality]||bo.mid;var Ie=(i,t=document)=>t.querySelector(i),VM=[["primary","\u4E3B\u6B66\u5668"],["primary2","\u526F\u6B66\u5668"],["sidearm","\u624B\u67AA"],["helmet","\u5934\u76D4"],["armor","\u62A4\u7532"],["rig","\u80F8\u6302"],["backpack","\u80CC\u5305"]],ja=i=>i.type==="backpack"||i.type==="rig",WM={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},qh=class{constructor(t){this.app=t,this.root=Ie("#ui"),this.mode=null,this.tab="stash",Hg({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e),install:(e,n,s)=>this.installMod(e,n,s)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,Js(),vo(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),Cf(),Js(),vo()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){Cf();let t=r=>r.className+"#"+[...this.root.getElementsByClassName(r.className)].indexOf(r),e=new Map,n=this.mode+"/"+this.tab,s=r=>typeof r.className=="string"&&r.className;if(n===this.lastView)for(let r of this.root.querySelectorAll("*"))r.scrollTop>0&&s(r)&&e.set(t(r),r.scrollTop);if(this.lastView=n,this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult(),e.size)for(let r of this.root.querySelectorAll("*")){let o=s(r)&&e.get(t(r));o&&(r.scrollTop=o)}}gearPanel(t,e){t.className+=" gp",t.innerHTML=`<div class="gp-a"><div class="gp-slots"></div><div class="gp-sec gp-secure"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div></div>
      <div class="gp-b"><div class="gp-sec"><div class="sech">\u80F8\u6302 <i>\u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</i></div><div class="g-rig"></div></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div></div>`;let n=Ie(".gp-slots",t);for(let[o,a]of VM){let l=document.createElement("div");l.className="gp-slot s-"+o,n.appendChild(l),Gg(l,a,()=>this.lo[o],c=>{this.lo[o]=c,e==="raid"&&(o==="primary"||o==="primary2"||o==="sidearm")&&this.app.raid?.onGearChanged()},c=>Wm(o,c),e)}let s=Rn(this.lo.rig);s?Ar(Ie(".g-rig",t),s,{owner:e}):Ie(".g-rig",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80F8\u6302</div>',Ar(Ie(".g-pockets",t),this.lo.pockets,{owner:e});let r=Rn(this.lo.backpack);r?(Ar(Ie(".g-bag",t),r,{owner:e}),Ie(".bagv",t).textContent=xn(xs(r))):Ie(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',Ar(Ie(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u5965\u745E\u83B2 \xB7 \u5E55\u7F51</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${xn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Ie(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(a=>be(a.item).type==="loot"),r=s.reduce((a,l)=>a+Math.round(Ti(l.item)*Da),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${xn(xs(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${xn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Ie("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Ie(".gear-host",n),"hideout"),Ar(Ie(".stash-host",n),t.stash,{owner:"stash"});let o=Ie(".mid",n);this.tab==="trader"?this.drawTrader(o):this.drawSummary(o)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",xn(n.best)]].map(([o,a])=>`<div><b>${a}</b><span>${o}</span></div>`).join("")}</div>
      <div class="colh" style="margin-top:2.4rem">\u51FA\u53D1\u68C0\u67E5</div>
      <div class="checks">${r.length?r.map(o=>`<div class="ck warn">\u26A0 ${o}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="how"><div class="colh">\u73A9\u6CD5</div>
        <p>\u8FDB\u5165\u9152\u5E97\u9876\u5C42\uFF0C<b>\u641C\u522E</b>\u5BB9\u5668\u548C\u5C38\u4F53\u91CC\u7684\u503C\u94B1\u7269\u54C1\uFF0C\u7136\u540E\u8D76\u5230\u672C\u5C40\u5F00\u653E\u7684<b>\u64A4\u79BB\u70B9</b>\u7AD9\u6EE1 8 \u79D2\u64A4\u79BB\u3002</p>
        <p>\u6210\u529F\u64A4\u79BB\uFF0C\u8EAB\u4E0A\u6240\u6709\u4E1C\u897F\u90FD\u4F1A\u5E26\u56DE\u4ED3\u5E93\uFF1B<b>\u9635\u4EA1</b>\u6216\u8D85\u65F6\u5219\u4E22\u5931\u5168\u90E8\u88C5\u5907\uFF0C\u53EA\u6709<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u80FD\u4FDD\u4F4F\u3002</p>
        <p class="keys"><kbd>WASD</kbd> \u79FB\u52A8 <kbd>Shift</kbd> \u51B2\u523A <kbd>C</kbd> \u8E72\u4E0B <kbd>\u53F3\u952E</kbd> \u7784\u51C6 <kbd>R</kbd> \u6362\u5F39 <kbd>T</kbd> \u6362\u5F39\u79CD <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> \u5207\u67AA <kbd>F</kbd> \u641C\u7D22 <kbd>Tab</kbd> \u80CC\u5305 <kbd>4</kbd> \u6CBB\u7597 <kbd>M</kbd> \u5730\u56FE</p>
        <p>\u914D\u4EF6\u62D6\u5230\u67AA\u4E0A\u5373\u53EF\u5B89\u88C5\uFF0C\u53F3\u952E\u67AA\u53EF\u4EE5\u62C6\u4E0B\u3002\u62A4\u7532\u6309<b>\u9632\u62A4\u7B49\u7EA7</b>\u6321\u5B50\u5F39\uFF0C\u7A7F\u900F\u7B49\u7EA7\u4E0D\u591F\u7684\u5B50\u5F39\u53EA\u9020\u6210\u949D\u4F24\uFF1B\u635F\u574F\u7684\u62A4\u7532\u53F3\u952E\u7EF4\u4FEE\u3002</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">\u76EE\u6807\u533A\u57DF</div>
      <div class="map-pick">${Object.values(gs).map(o=>`<button class="mp-btn ${this.app.selectedMap===o.id?"on":""}" data-map="${o.id}"><b>${o.name}</b><span>${o.tag} \xB7 ${o.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.primary2||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(o=>o.onclick=()=>{this.app.selectedMap=o.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Ie("#go",t).onclick=()=>this.tryDeploy(),Ie("#kit",t)&&(Ie("#kit",t).onclick=()=>{Vm(this.p),zi(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.primary2&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","primary2","sidearm"])if(t[s]){let r=Xs(t[s]);Um(Bi(t),r.caliber)+t[s].mag<r.mag&&e.push(`${Lt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.helmet||e.push("\u6CA1\u6709\u5934\u76D4\uFF0C\u7206\u5934\u6CA1\u6709\u9632\u62A4"),t.rig||e.push("\u6CA1\u6709\u80F8\u6302\uFF0C\u5F39\u836F\u836F\u54C1\u53EA\u80FD\u653E\u53E3\u888B\u548C\u80CC\u5305"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F");for(let s of["helmet","armor"])t[s]&&t[s].dur<(t[s].max||Lt[t[s].key].armor.dur)*.5&&e.push(`${Lt[t[s].key].short} \u8010\u4E45\u4E0D\u8DB3\u4E00\u534A\uFF0C\u5EFA\u8BAE\u7EF4\u4FEE`);return Bi(t).some(s=>s.items.some(r=>Lt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.primary2&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Ie(".shop",t);for(let s of Pm){let r=Lt[s],o=this.p.money>=r.price,a=document.createElement("div");a.className="sh-row"+(o?"":" poor");let l=_o(Je(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",a.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${ms[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1 \xB7 \u7A7F\u900F ${r.pen} \u7EA7`:r.type==="weapon"?`${Gn[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${Gn[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u8010\u4E45 ${r.armor.dur}`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="rig"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]} \xB7 \u5F39\u836F\u836F\u54C1`:r.type==="mod"?`${WM[r.mod.kind]} \xB7 ${xh(r.mod)}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${xn(r.price)}</button>`,Ie(".sh-ic",a).appendChild(l),Ie("button",a).onclick=()=>this.buy(s),e.appendChild(a)}let n=Ie(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){XM(t,e=>this.sell(e))}buy(t){let e=Lt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=Je(t);if(!pe(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,zi(this.p),this.refresh()}sell(t){let e=Math.round(Ti(t)*Da);return ja(be(t))&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1):(this.p.money+=e,zi(this.p),this.toast(`\u5356\u51FA ${be(t).name}  +${xn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])be(n.item).type==="loot"&&(e+=Math.round(Ti(n.item)*Da),pi(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,zi(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${xn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=gs[this.app.selectedMap]||gs.solstice,r=fo.map(o=>e[o]).filter(Boolean).reduce((o,a)=>o+Ti(a),0)+Bi(e).reduce((o,a)=>o+xs(a),0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(gs).map(o=>`<button class="dp-card ${o.id===s.id?"on":""}" data-map="${o.id}"><span class="kicker">${o.tag} \xB7 ${o.diff}</span><b>${o.name}</b><p>${o.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${o.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${xn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(o=>`<div class="ck warn">\u26A0 ${o}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(o=>o.onclick=()=>{this.app.selectedMap=o.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Ie("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${xn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Ie(".gear-host",this.root),"raid"),t&&Ar(Ie(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Ie(".lp-bar i",this.root),n=Ie(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=be(t),s=[],r=this.mode==="loot"?this.app.raid:null,o=this.lo,a=e.kind==="grid"?e.grid:null,l=()=>{a?pi(a,t):e.set(null)},c=()=>{a?pe(a,t):e.set(t)},h=u=>{l();for(let f of u)if(f&&pe(f,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},d=Bi(o);if(!r&&n.type==="mod"){let u=[...["primary","primary2","sidearm"].map(f=>o[f]),...this.p.stash.items.map(f=>f.item)].filter(f=>f&&be(f).type==="weapon"&&n.mod.fits.includes(f.key));for(let f of u.slice(0,4))s.push({label:`\u5B89\u88C5\u5230 ${be(f).short}${f.mods&&f.mods[n.mod.kind]?"\uFF08\u66FF\u6362\uFF09":""}`,fn:()=>this.installMod(t,f,l)})}if(n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,a)}),!r&&n.type==="weapon"&&t.mods)for(let[u,f]of Object.entries(t.mods))f&&s.push({label:`\u62C6\u4E0B${be(f).short}`,fn:()=>this.detachMod(t,u)});if(!r&&n.type==="armor"){let u=km(t);u&&s.push({label:`\u7EF4\u4FEE <i>${xn(u.cost)}</i>`,fn:()=>this.repair(t,u)})}return r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>h(d)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>h([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==o.secure&&o.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>h([o.secure])}),n.type==="med"&&e.owner==="raid"&&a&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,a),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(ja(n)){this.toast("\u80CC\u5305\u548C\u80F8\u6302\u4E0D\u80FD\u5378\u4E0B\u5230\u8EAB\u4E0A");return}h([o.pockets,Rn(o.backpack)].filter(Boolean)),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(ja(n)&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(ja(n)&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag(n.slot);return}h([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>h(d)}),s.push({label:`\u51FA\u552E <i>${xn(Ti(t)*Da)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=be(t),s=n.slot;s==="primary"&&this.lo.primary&&!this.lo.primary2&&(s="primary2");let r=this.lo[s];if(pi(e,t),r){if(ja(n)&&r.grid&&r.grid.items.length){let o=Rn(t),a=[];for(let l of[...r.grid.items])pi(r.grid,l.item),pe(o,l.item)||a.push(l.item);for(let l of a)pe(e,l)||pe(r.grid,l)}if(!pe(e,r)){pe(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[s]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(t="backpack"){let e=this.lo[t];if(e){for(let n of[...e.grid.items])pe(this.p.stash,n.item)&&pi(e.grid,n.item);if(e.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u91CC\u9762\u7684\u4E1C\u897F");return}pe(this.p.stash,e)?this.lo[t]=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}installMod(t,e,n){if(this.mode!=="hideout")return this.toast("\u53EA\u80FD\u5728\u5C40\u5916\u6539\u88C5"),!1;let s=be(t).mod;if(!s.fits.includes(e.key))return this.toast(`${be(t).short} \u88C5\u4E0D\u4E0A ${be(e).short}`),!1;e.mods||(e.mods={});let r=e.mods[s.kind];return n(),e.mods[s.kind]=t,t.rot=!1,r&&!pe(this.p.stash,r)?(e.mods[s.kind]=r,pe(this.p.stash,t),this.toast("\u4ED3\u5E93\u6EE1\u4E86\uFF0C\u6362\u4E0B\u7684\u914D\u4EF6\u653E\u4E0D\u4E0B"),!1):(this.clampMag(e),zi(this.p),this.toast(`${be(e).short} \u5DF2\u5B89\u88C5 ${be(t).name}`),this.refresh(),!0)}detachMod(t,e){let n=t.mods[e];if(n){if(!pe(this.p.stash,n)){this.toast("\u4ED3\u5E93\u6EE1\u4E86");return}delete t.mods[e],this.clampMag(t),zi(this.p),this.refresh()}}clampMag(t){let e=Xs(t).mag;if(t.mag<=e)return;let n=Je(t.ammo);n.qty=t.mag-e,t.mag=e,pe(this.p.stash,n)}repair(t,e){if(this.p.money<e.cost){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}this.p.money-=e.cost,t.max=e.newMax,t.dur=e.newMax,zi(this.p),this.toast(`\u5DF2\u7EF4\u4FEE\uFF0C\u8010\u4E45\u4E0A\u9650 ${e.newMax}`),this.refresh()}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(bo[t.quality]||bo.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Ie("#sens",this.root),n=Ie("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Ie("#resume",this.root).onclick=()=>this.app.resume();let s=Ie("#t-q",this.root);s.onclick=()=>{let o=If.indexOf(t.quality||"mid");t.quality=If[(o+1)%3],s.textContent=bo[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[o,a,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Ie("#"+o,this.root);c.onclick=()=>{let h=!(t[a]??l);t[a]=h,c.classList.toggle("on",h),c.textContent=h?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Ie("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 ${gs[this.app.selectedMap].name}</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?xn(t.value):xn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${xn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${ms[Lt[r].rarity].color}">${Lt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Ie("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function XM(i,t){Vg(i,t)}var vs=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},Lf=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ji=(i,t,e)=>Lf((i-t)/(e-t)),Rr=(i,t)=>Math.max(-t,Math.min(t,i)),$h=class{constructor(t){this.renderer=t,this.scene=new _i,this.scene.environment=xo(t),this.scene.environmentIntensity=1.05,this.hemi=new ds(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new bi(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new bi(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new sn(52,innerWidth/innerHeight,.01,10),this.root=new De,this.scene.add(this.root),this.sp={px:new vs(260,30),py:new vs(260,30),pz:new vs(420,40),rx:new vs(300,24),ry:new vs(220,24),rz:new vs(200,20),spr:new vs(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.theme=t,this.scene.environment=xo(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t,e=null){if(this.gun&&(this.root.remove(this.gun.group),wh(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?Gn[t]:null,!t)return;let n=ig(t,e,this.theme);this.gun=n,this.meta=n.meta,this.root.add(n.group),this.rest={};for(let[r,o]of Object.entries(n.parts))this.rest[r]=o.position.clone();let s=-n.meta.muzzleU-.03;this.flash=new $t(new on(.035,8,6),new ke({color:16765834})),this.flash.position.set(0,0,s),this.flash.visible=!1,this.light=new bi(16756832,0),this.light.position.set(0,.02,s),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&n.parts.lens&&(this.lens=n.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new je(512,512),this.scopeCam=new sn(20,1,.05,140),this.lensMat=new ke({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let a=1;a<=4;a++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*a*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*a*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Qn(t);n.colorSpace=nn;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),o=r.createRadialGradient(128,128,70,128,128,128);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.72,"rgba(0,0,0,.25)"),o.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=o,r.fillRect(0,0,256,256),this.retScene=new _i,this.retCam=new Fi(-1,1,1,-1,0,2),this.ret=new $t(new _e(2,2),new ke({map:n,transparent:!0,toneMapped:!1})),this.vig=new $t(new _e(2.6,2.6),new ke({map:new Qn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=1.5)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,o=this.gun.parts;this.t+=t;let a=Lf(e.adsK);this.e=a;let l=1-a,c=1-a*.75;s.ry.step(t,Rr(e.mdx*.0011,.09)*c),s.rx.step(t,Rr(e.mdy*8e-4,.07)*c),s.rz.step(t,(Rr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,Rr(-e.mdx*12e-5,.012)*c),s.py.step(t,Rr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let h=s.spr.step(t,e.sprinting?1:0),d=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-a*.8),u=Math.cos(e.bob)*d*.7,f=-Math.abs(Math.sin(e.bob))*d,p=Math.sin(this.t*1.6)*.0012*(1-a*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-Lf(this.drawT),g=e.reloadP,m=g==null?0:Ji(g,.04,.16)-Ji(g,.84,.97),_=e.healing?1:0,y=!n.fore,v=n.hip,S=n.ads,M=this.root;M.position.set(v[0]*l+S[0]*a+u+s.px.x-.045*h-.02*m,v[1]*l+S[1]*a+f+p+s.py.x-.012*h-.2*x+.012*m-.25*_,v[2]*l+S[2]*a+s.pz.x-.015*h+.02*m),M.rotation.set(s.rx.x-(y?.18:.08)*h-.7*x+(y?.3:.1)*m,s.ry.x+(y?.28:.62)*h+(y?.22:.045)*l,s.rz.x+(y?.18:.32)*h+(y?.25:.42)*m+(y?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let b=Math.sin(Math.PI*this.cycT);if(o.slide&&(o.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:b*.028)),o.bolt&&(o.bolt.position.z=this.rest.bolt.z+b*.03),o.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let R=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(R=Math.max(R,Ji(g,.8,.86)-Ji(g,.88,.95))),o.pump.position.z=this.rest.pump.z+R*.075,o.lh&&(o.lh.position.z=this.rest.lh.z+R*.075)}if(o.mag||o.lh&&n.magAt){let R=0,A=0;if(g!=null&&(R=Ji(g,.08,.22)-Ji(g,.74,.9),A=Ji(g,.22,.36)-Ji(g,.5,.68)),o.mag&&(o.mag.position.y=this.rest.mag.y-.24*A,o.mag.visible=!(g!=null&&g>.36&&g<.44),o.mag.rotation.x=-.25*A),o.lh&&n.magAt&&!o.pump){let N=n.magAt[0]-n.fore[0],F=n.magAt[1]-n.fore[1];o.lh.position.set(this.rest.lh.x,this.rest.lh.y+F*R-.24*A,this.rest.lh.z-N*R)}else if(o.lh&&y&&g!=null)o.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*A,this.rest.lh.z+.03*A);else if(o.lh&&o.pump&&g!=null){let N=n.magAt[0]-n.fore[0],F=n.magAt[1]-n.fore[1],O=Math.max(0,Math.sin(g*Math.PI*10))*Ji(g,.2,.25)*(1-Ji(g,.7,.74));o.lh.position.set(this.rest.lh.x,this.rest.lh.y+F*R-.03*O,this.rest.lh.z-N*R-.02*O)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let w=52-8*a;Math.abs(this.cam.fov-w)>.01&&(this.cam.fov=w,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let o=this.e>.35;if(o){let a=this.scopeCam;a.fov=s/this.W.scope,a.updateProjectionMatrix(),a.position.copy(n.position),a.quaternion.copy(n.quaternion).multiply(new Ln().setFromEuler(new On(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(Rr(l,.6),Rr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,a),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=o?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Yh(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Qn(e);return n.colorSpace=nn,n}var Zh=null;function $g(){return Zh||(Zh={soft:Yh(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Yh(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,o=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let a=i.createLinearGradient(0,0,o,0);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=a,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(o,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Yh(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Yh(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},Zh)}var qM=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,$M="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",Qa=class{constructor(t,e,n){this.max=e,this.i=0;let s=new $e;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Ce(this.pos,3)),s.setAttribute("tint",new Ce(this.col,3)),s.setAttribute("alpha",new Ce(this.al,1)),s.setAttribute("size",new Ce(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new cn({vertexShader:qM,fragmentShader:$M,uniforms:{map:{value:$g().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?ti:Hs}),this.pts=new ta(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:o=[1,1,1],a=1,grav:l=0,drag:c=0}={}){let h=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],h*3),this.vel.set([e.x,e.y,e.z],h*3),this.col.set(o,h*3),this.life[h]=n,this.age[h]=0,this.s0[h]=s,this.s1[h]=r,this.a0[h]=a,this.grav[h]=l,this.drag[h]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),o=s*3,a=Math.max(0,1-this.drag[s]*t);this.vel[o]*=a,this.vel[o+1]=this.vel[o+1]*a-this.grav[s]*t,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.pos[o+1]<.01&&(this.pos[o+1]=.01,this.vel[o+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},Kh=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new _e(1,1),this.mat=new ke({map:$g().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new $t(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},Df={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},Jh=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new Be({color:13145662,metalness:1,roughness:.3}),this.hull=new Be({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,o]]of Object.entries(Df)){let a=new yn(r,r,o,8);a.rotateZ(Math.PI/2),this.geo[s]=a}}spawn(t,e,n){let s=new $t(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new L((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:Df[t]?Df[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,o=s.z+e.v.z*t;mi(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,mi(this.map.at(Math.floor(s.x/2),Math.floor(o/2)))&&s.y<1.2?e.v.z*=-.4:s.z=o,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function tl(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let o=Math.floor((t.x-s)/2),a=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),h=[],d=new Set;for(let u=l;u<=c;u++)for(let f=o;f<=a;f++){let p=i.at(f,u);if(p===1||!i.colGrid&&mi(p)){let x=f*2,g=u*2;h.push([x,g,x+2,g+2])}if(i.colGrid&&f>=0&&u>=0&&f<46&&u<46){let x=i.colGrid[u*46+f];if(x)for(let g of x)d.has(g)||(d.add(g),h.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[u,f,p,x]of h)(t.x>=u&&t.x<=p||t.z>=f&&t.z<=x)&&Yg(t,s,u,f,p,x);for(let[u,f,p,x]of h)t.x>=u&&t.x<=p||t.z>=f&&t.z<=x||Yg(t,s,u,f,p,x)}}function Yg(i,t,e,n,s,r){let o=Math.max(e,Math.min(i.x,s)),a=Math.max(n,Math.min(i.z,r)),l=i.x-o,c=i.z-a,h=l*l+c*c;if(!(h>=t*t))if(h>1e-8){let d=Math.sqrt(h),u=(t-d)/d;i.x+=l*u,i.z+=c*u}else{let d=i.x-e,u=s-i.x,f=i.z-n,p=r-i.z,x=Math.min(d,u,f,p);x===d?i.x=e-t:x===u?i.x=s+t:x===f?i.z=n-t:i.z=r+t}}function jh(i,t,e,n,s,r,o,a,l,c,h,d){let u=-1/0,f=1/0;for(let[p,x,g,m]of[[i,n,o,c],[t,s,a,h],[e,r,l,d]]){if(Math.abs(x)<1e-9){if(p<g||p>m)return-1;continue}let _=(g-p)/x,y=(m-p)/x;if(_>y&&([_,y]=[y,_]),u=Math.max(u,_),f=Math.min(f,y),u>f)return-1}return f<0?-1:Math.max(0,u)}var Te=L,jg=new Te,YM=new Te,Qg=new Te,ZM=new Te,Zg=new Ln,Nf=new ee,Kg={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},KM=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],JM=.29,jM=.26,QM=.44,tS=.43,Qh=null;function eS(){if(Qh)return Qh;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,o=10+Math.random()*24;for(let a=0;a<9;a++){let l=a/9*6.283,c=o*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=ni(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,o=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+o))}});return Qh={camo:un(i,3,!0),weave:Jn(ni(128,{blur:0}),128,2.2,14),molle:Jn(e,128,2.4,10)},Qh}function Jg(i,t,e,n,s,r){let o=ZM.subVectors(t,i),a=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,o.length()));o.normalize();let l=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-l*l)),h=Qg.copy(s).addScaledVector(o,-s.dot(o)).normalize();return r.copy(i).addScaledVector(o,l).addScaledVector(h,c)}function _s(i,t,e){let n=jg.copy(t).normalize(),s=YM.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=Qg.crossVectors(s,n);Nf.makeBasis(s,n,r),Zg.setFromRotationMatrix(Nf),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(Zg),i.updateMatrixWorld(!0)}var t0=(i,t=new Te)=>i.getWorldPosition(t),e0=class{constructor(t,e,n="solstice",s=new Map){let r=Kg[t]||Kg.guard,o=n==="solstice",a=!o&&t==="guard",l=!o&&!a;this.agent=a;let c={...r,camo:!1,cloth:o?1517634:a?1381914:2106923,pants:o?1253430:1119257,gear:1118999,helmet:l,vest:l,lightVest:!1,iff:16717346},h=eS();this.root=new De,this.b={};let d=[];for(let[m,_,y]of KM){let v=new eo;v.name=m,v.position.set(...y),this.b[m]=v,d.push(v),(_?this.b[_]:this.root).add(v)}this.root.updateMatrixWorld(!0);let u={camo:[],cloth:[],vest:[],hard:[],chrome:[],emissive:[]},f=n+":"+t+":"+e,p=eg(e,n);this.meta=p.meta;let x=s.get(f),g=x||{};if(!x){let m=(v,S,M,b=.02)=>new qs(v,S,M,2,Math.min(b,v/2.01,S/2.01,M/2.01)),_=(v,S)=>new lr(v,S,3,10),y=(v,S,M,b,w=0,R=0,A=0,N=0,F=0,O=0,I=1,V=1,$=1,W=0)=>{let lt=S.index?S.toNonIndexed():S;S!==lt&&S.dispose(),lt.applyMatrix4(Nf.compose(new Te(w,R,A),new Ln().setFromEuler(new On(N,F,O)),new Te(I,V,$)));let tt=d.indexOf(this.b[v]),ot=d.indexOf(this.b[v].parent),ct=lt.attributes.position.count,P=new Uint16Array(ct*4),Z=new Float32Array(ct*4),U=new Float32Array(ct*3),nt=new Gt(b);M==="emissive"&&nt.multiplyScalar(2.4);for(let pt=0;pt<ct;pt++){let dt=lt.attributes.position.getY(pt),D=W&&dt>-W?.5*(1+dt/W)*.5:0;P[pt*4]=tt,P[pt*4+1]=ot<0?tt:ot,Z[pt*4]=1-D,Z[pt*4+1]=D,U.set([nt.r,nt.g,nt.b],pt*3)}lt.applyMatrix4(this.b[v].matrixWorld),lt.setAttribute("skinIndex",new Ce(P,4)),lt.setAttribute("skinWeight",new Ce(Z,4)),lt.setAttribute("color",new Ce(U,3)),lt.attributes.uv||lt.setAttribute("uv",new Ce(new Float32Array(ct*2),2));for(let pt of Object.keys(lt.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(pt)||lt.deleteAttribute(pt);u[M==="camo"&&!c.camo?"cloth":M].push(lt)};y("pelvis",m(.32,.21,.21,.06),"camo",c.pants,0,-.02,0),y("pelvis",m(.35,.052,.235,.02),"cloth",c.gear,0,.07,0);for(let v of[-.16,.16])y("pelvis",m(.055,.11,.095,.02),"cloth",c.gear,v,0,.02);for(let v of[1,-1]){let S=v>0?"hipL":"hipR",M=v>0?"knL":"knR",b=v>0?"ftL":"ftR";y(S,_(.092,.34),"camo",c.pants,0,-.21,0,0,0,0,1,1,1.05,.1),l&&y(S,m(.055,.14,.125,.018),"cloth",c.gear,v*.078,-.22,0),l&&v<0&&y(S,m(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),y(M,_(.072,.32),"camo",c.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),l&&y(M,m(.115,.13,.045,.02),"hard",c.gear,0,-.03,.072),y(b,m(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),y(b,m(.112,.025,.276,.01),"hard",920844,0,-.07,.05),o&&y(M,Gi(.079,.24,12),"hard",1512727,0,-.3,-.008),y(b,_(.068,.1),"cloth",2235416,0,.05,0)}if(y("spine",m(.29,.24,.195,.07),"camo",c.cloth,0,.1,0),y("chest",m(.38,.29,.225,.08),"camo",c.cloth,0,.06,0),c.vest){let v=c.lightVest?.34:.36,S=c.lightVest?.31:.34;y("chest",m(v,S,.072,.025),"vest",c.gear,0,.045,.128),y("chest",m(v,S,.068,.025),"vest",c.gear,0,.045,-.128);for(let M of[1,-1])y("chest",m(.058,.22,.23,.02),"vest",c.gear,M*.185,0,0),y("chest",m(.072,.032,.27,.012),"cloth",c.gear,M*.12,.21,0);if(!c.lightVest){for(let M=0;M<3;M++)y("chest",m(.082,.125,.052,.015),"vest",c.gear,-.095+M*.095,-.06,.178);y("chest",m(.24,.24,.06,.02),"vest",c.gear,0,.03,-.17)}y("chest",m(.068,.088,.048,.012),"cloth",c.gear,.12,.11,.175),y("chest",Gi(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),y("chest",m(.14,.016,.014,.005),"emissive",c.iff,0,.155,-.168),y("chest",m(.055,.012,.012,.004),"emissive",c.iff,.11,.165,.168),c.accent&&y("chest",m(.095,.042,.01,.005),"cloth",c.accent,-.1,.125,.168)}if(!l){y("chest",m(.36,.28,.238,.04),"cloth",c.cloth,0,.043,0),y("spine",m(.32,.23,.217,.04),"cloth",c.cloth,0,.092,0);for(let S of[-1,1])y("chest",m(.065,.204,.016,.005),"cloth",o?2176082:2303274,S*.063,.095,.126,0,0,-S*.44),y("head",m(.043,.008,.01,.003),"cloth",1906966,S*.045,.116,.11);if(y("head",m(.058,.006,.008,.002),"cloth",6634805,0,.054,.107),o){for(let S of[-1,1]){for(let M=0;M<3;M++)y("chest",Gi(.012,.009,10),"hard",15516528,S*.076,.091-M*.078,.133,Math.PI/2);for(let M=0;M<2;M++)y("spine",Gi(.011,.009,10),"hard",15516528,S*.076,.125-M*.066,.113,Math.PI/2);y("chest",m(.099,.017,.066,.005),"hard",15516528,S*.142,.202,0)}y("pelvis",m(.365,.065,.247,.017),"hard",1052173,0,.065,0),y("pelvis",m(.078,.05,.016,.004),"hard",15516528,0,.065,.13)}else y("chest",new yn(.088,.012,.2,3),"cloth",15987955,0,.11,.129,0,Math.PI,0,1,1,.12),y("chest",m(.035,.18,.014,.006),"cloth",394761,0,.101,.148),y("chest",m(.044,.04,.019,.005),"cloth",1052949,0,.185,.15,0,0,.785),y("pelvis",m(.355,.18,.244,.034),"cloth",c.cloth,0,.007,0)}if(y("neck",_(.058,.07),"cloth",c.helmet?1710618:c.skin,0,.03,0),c.helmet)y("head",m(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{y("head",m(.03,.05,.04,.012),"cloth",c.skin,0,.09,.115,-.2);for(let v of[1,-1])y("head",new on(.028,8,6),"cloth",c.skin,v*.1,.1,0,0,0,0,.45,1,.8);y("head",m(.11,.05,.06,.02),"cloth",c.skin,0,.025,.07),y("head",m(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(y("head",new on(.105,14,10),"cloth",c.helmet?1645084:c.skin,0,.1,.01,0,0,0,.95,1.15,1.05),c.helmet){y("head",new on(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",c.gear,0,.122,-.005,0,0,0,1,.96,1.08),y("head",m(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let v of[1,-1])y("head",Gi(.044,.036),"hard",1447706,v*.112,.09,0,0,0,Math.PI/2),y("head",m(.018,.022,.175,.006),"hard",1250327,v*.124,.15,-.005),y("head",m(.014,.016,.046,.004),"emissive",c.iff,v*.132,.155,-.04);y("head",m(.085,.016,.016,.005),"emissive",c.iff,0,.175,-.142),y("head",m(.17,.052,.04,.02),"hard",658446,0,.115,.1),y("head",m(.209,.023,.024,.009),"emissive",c.iff,0,.119,.123)}else if(o)y("head",Gi(.114,.055,20),"hard",1052948,0,.181,0),y("head",new yn(.15,.115,.064,20),"cloth",1517893,0,.224,0,-.14),y("head",Gi(.116,.007,20),"hard",15449954,0,.175,0),y("head",Gi(.106,.011,18),"hard",1183761,0,.161,.087,.11,0,0,1,1,.79),y("head",Gi(.026,.012,8),"hard",16764006,0,.206,.132,Math.PI/2);else{y("head",m(.21,.081,.217,.034),"cloth",2104348,0,.183,-.011,-.14),y("head",m(.2,.014,.018,.004),"hard",526600,0,.123,.116);for(let v of[-1,1])y("head",m(.083,.052,.025,.012),"hard",461582,v*.05,.115,.12,0,v*.175),y("head",m(.009,.013,.126,.003),"hard",1118481,v*.094,.128,.057)}for(let v of[1,-1]){let S=v>0?"shL":"shR",M=v>0?"elL":"elR",b=v>0?"haL":"haR";if(l&&v>0){y(S,_(.074,.21),"chrome",12635865,0,-.146,0),y(M,_(.065,.18),"chrome",15267071,0,-.127,0);for(let w of[-.04,-.2])y(M,Gi(.069,.024,12),"hard",c.gear,0,w,0);y(M,Gi(.077,.141,12),"hard",c.gear,0,0,0,0,0,Math.PI/2),y(b,m(.062,.12,.086),"chrome",11188421,0,-.055,.01);continue}y(S,_(.068,.22),"camo",c.cloth,0,-.14,0,0,0,0,1,1,1,.08),y(S,m(.125,.075,.125,.038),"camo",c.cloth,0,-.01,0),y(M,_(.056,.2),"camo",c.cloth,0,-.12,0,0,0,0,1,1,1,.08),y(M,_(.048,.04),"cloth",1710618,0,-.23,0),y(b,m(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}{let v=p.geo.clone(),S=v.attributes.position.count,M=d.indexOf(this.b.gun);v.applyMatrix4(this.b.gun.matrixWorld);let b=new Uint16Array(S*4),w=new Float32Array(S*4);for(let R=0;R<S;R++)b[R*4]=M,w[R*4]=1;v.setAttribute("skinIndex",new Ce(b,4)),v.setAttribute("skinWeight",new Ce(w,4)),u.hard.push(v)}}this.skel=new Qo(d),this.mats={camo:new Be({map:c.camo?h.camo:null,vertexColors:!0,roughness:.9,normalMap:h.weave,normalScale:new mt(.6,.6)}),cloth:new Be({vertexColors:!0,roughness:.85,normalMap:h.weave,normalScale:new mt(.5,.5)}),vest:new Be({vertexColors:!0,roughness:.78,normalMap:h.molle,normalScale:new mt(1.1,1.1)}),chrome:new Be({vertexColors:!0,metalness:.93,roughness:.17,envMapIntensity:2.5}),hard:new Be({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new ke({vertexColors:!0,toneMapped:!1})};for(let m of Object.values(this.mats))m.isMeshStandardMaterial&&(m.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
          float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          float rim=(1.-facing)*(1.-facing);
          outgoingLight+=diffuseColor.rgb*(.28+.58*rim)+vec3(.034,.042,.049)*rim;
          #include <opaque_fragment>`)});for(let m of["camo","cloth","vest","hard","chrome","emissive"]){if(!x){if(!u[m].length)continue;let y=Sr(u[m]);if(u[m].forEach(v=>v.dispose()),m==="camo"||m==="vest"){let v=y.attributes.position,S=y.attributes.normal,M=y.attributes.uv;for(let b=0;b<v.count;b++){let w=Math.abs(S.getX(b))>Math.abs(S.getZ(b));M.setXY(b,w?v.getZ(b):v.getX(b),v.getY(b))}}g[m]=y}if(!g[m])continue;let _=new jo(g[m],this.mats[m]);_.frustumCulled=!1,this.root.add(_),_.bind(this.skel)}x||s.set(f,g),this.flash=new $t(new on(.07,6,4),new ke({color:new Gt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,b]of[["px","pv"],["rx","rv"],["hx","hv"]])r[b]+=(-r[M]*220-r[b]*18)*t,r[M]+=r[b]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let o=Math.hypot(e.vx,e.vz),a=new Te(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,h=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*h)*.03*Math.min(1,o/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(this.agent?.075:.25,o*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let d=this.aimK,u=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),f=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*d-.12*(1-d),f-.02-.32*(1-d),.48*d+.22*(1-d)),n.gun.rotation.set(-e.pitch*d+1*(1-d)+.4*u+r.px*.5,.05*d,0);else{let M=-e.pitch*d+.6*(1-d)+.25*u+r.px*.4;n.gun.rotation.set(M,.06*d+.55*(1-d),-.5*u);let b=new Te(-.15,f+.01,.1),w=new Te(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(b).add(w).add(new Te(.05*(1-d),-.08*(1-d),-.05*(1-d)))}s.updateMatrixWorld(!0);let p=this.meta,x=new Te(0,1,0),g=n.gun.localToWorld(new Te(0,p.grip[1]+.03,p.grip[0]-.05)),m=this.pistol?n.gun.localToWorld(new Te(.03,p.grip[1]-.01,p.grip[0]-.02)):n.gun.localToWorld(new Te(0,p.fore[1]-.05,p.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,b=n.gun.localToWorld(new Te(0,(p.magAt||p.fore)[1]-.06,(p.magAt||p.fore)[0])),w=s.localToWorld(new Te(0,f-.25,.25)),R=Math.min(1,M/.25),A=Math.min(1,Math.max(0,(M-.3)/.2)),N=Math.min(1,Math.max(0,(M-.55)/.2)),F=Math.min(1,Math.max(0,(M-.82)/.15));m=m.clone().lerp(b,R).lerp(w,A).lerp(b,N).lerp(m,F)}for(let[M,b,w,R,A]of[["shR","elR","haR",g,-1],["shL","elL","haL",m,1]]){let N=t0(n[M]),F=new Te(A*.7,-1,-.3).applyQuaternion(s.quaternion),O=Jg(N,R,JM,jM,F,new Te);_s(n[M],N.clone().sub(O),F),_s(n[b],O.clone().sub(R),F),_s(n[w],x.clone().lerp(O.clone().sub(R).normalize(),.7),a)}let _=M=>s.localToWorld(new Te(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:_(M),from:new Te,to:new Te,s:0,step:!1})));let y=new Te(e.vx,0,e.vz),v=o>.2?.2+o*.06:.09,S=Math.max(.17,.34-o*.045);for(let M of this.feet){let b=this.feet[M.side>0?1:0],w=_(M.side);M.p.distanceTo(w)>1.5&&(M.p.copy(w),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/S),M.to.copy(w).addScaledVector(y,S*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+o*.025),M.s>=1&&(M.step=!1,M.s=0)):!b.step&&M.p.distanceTo(w)>v&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(w).addScaledVector(y,S*.6),M.to.y=.08)}for(let[M,b,w,R]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let A=t0(n[M]),N=a.clone().addScaledVector(new Te(Math.cos(e.yaw),0,-Math.sin(e.yaw)),R.side*.15),F=Jg(A,R.p,QM,tS,N,new Te);_s(n[M],A.clone().sub(F),a),_s(n[b],F.clone().sub(R.p),a),_s(n[w],x,a)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let o=r.map(d=>t0(s[d]));o[2].y+=.16,o[5].add(new Te(0,-.08,0)),o[8].add(new Te(0,-.08,0));let a=o.map((d,u)=>new Te(t,0,e).multiplyScalar(u<9?2.6:.8).add(new Te((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=o.map((d,u)=>d.clone().addScaledVector(a[u],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:o,prev:l,c:c.map(([d,u])=>[d,u,o[d].distanceTo(o[u])]),t:0,map:n};let h=t0(s.gun);this.gunDrop={y:h.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,o=e.map;for(let g=0;g<s;g++){e.p.forEach((m,_)=>{let y=e.prev[_],v=(m.x-y.x)*.99,S=(m.y-y.y)*.99,M=(m.z-y.z)*.99;y.copy(m),m.x+=v,m.y+=S-9.8*r*r,m.z+=M;let b=_===2?.12:.07;if(m.y<b){m.y=b;let w=.6;m.x=y.x+(m.x-y.x)*w,m.z=y.z+(m.z-y.z)*w}mi(o.at(Math.floor(m.x/2),Math.floor(y.z/2)))&&m.y<1.2&&(m.x=y.x),mi(o.at(Math.floor(m.x/2),Math.floor(m.z/2)))&&m.y<1.2&&(m.z=y.z)});for(let m=0;m<4;m++)for(let[_,y,v]of e.c){let S=e.p[_],M=e.p[y],b=jg.subVectors(M,S),w=b.length()||1e-4,R=(w-v)/w*.5;S.addScaledVector(b,R),M.addScaledVector(b,-R)}}let a=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new Te().subVectors(a[3],a[6]),h=new Te().subVectors(a[1],a[0]),d=new Te().crossVectors(c,h).normalize();n.pelvis.position.copy(l.worldToLocal(a[0].clone()));let u=new Te().subVectors(a[9],a[12]),f=new Te().crossVectors(u,h).normalize();_s(n.pelvis,h,f),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),_s(n.neck,new Te().subVectors(a[2],a[1]),d),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,m,_]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])_s(n[g],new Te().subVectors(a[m],a[_]),d);let p=this.gunDrop,x=Math.min(1,t*6);p.y>.04&&(p.v+=9.8*t,p.y=Math.max(.04,p.y-p.v*t),n.gun.position.y=p.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},Gi=(i,t,e=10)=>new yn(i,i,t,e);var t1=.36,nS=0,n0=class{constructor(t,e,n,s,r="solstice"){this.id=++nS,this.raid=t,this.type=e,this.T=Cm[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=Gn[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?Je(this.T.armor):null,this.helmet=this.T.helmet&&Math.random()<(this.T.helmetChance??1)?Je(this.T.helmet):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new e0(e,this.T.weapon,r,t.soldierGeometry),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=po(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,o=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:o},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s,r=1){if(this.dead)return{killed:!1,dmg:0};let o=yh(e?this.helmet:this.armor,t*(e?2.2:1),r);this.hp-=o,this.hitFlash=.12;let a=this.x-n,l=this.z-s,c=Math.hypot(a,l)||1,h=Math.cos(this.yaw),d=Math.sin(this.yaw);return this.hitDir=[a/c,l/c],this.m.hit((a*h-l*d)/c,(a*d+l*h)/c,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:o}):{killed:!1,dmg:o}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=Oi(6,5),e=Je(this.T.weapon);e.mag=this.mag,pe(t,e),this.armor&&pe(t,this.armor),this.helmet&&pe(t,this.helmet);for(let n of zm(this.T.loot,1+Math.floor(Math.random()*3)))pe(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!Oa(this.raid.map,this.x,this.z,t.x,t.z))return 0;let a=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(a*=.6),t.sprinting&&(a*=1.3),a}goTo(t,e){let n=qm(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,o=s-this.z,a=Math.hypot(r,o);if(a<.35)return this.path.shift(),!this.path.length;let l=Math.min(a,e*t),c=this.x,h=this.z;if(tl(this.raid.map,this,r/a*l,o/a*l,t1),this.turnTo(Math.atan2(r,o),t*6),this.walk+=Math.hypot(this.x-c,this.z-h)*3.2,Math.hypot(this.x-c,this.z-h)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let u=e.map.rooms,f=u.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),p=this.homeRoom&&(Math.random()<.75||!f.length)?this.homeRoom:f.length?f[Math.floor(Math.random()*f.length)]:u[0];p&&this.goTo((p.x+1+Math.random()*Math.max(1,p.w-2))*2,(p.y+1+Math.random()*Math.max(1,p.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let u=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,u&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let u=n.x-this.x,f=n.z-this.z,p=Math.hypot(u,f);this.turnTo(Math.atan2(u,f),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,m=0;if(p>x?(g+=u/p,m+=f/p):p<4&&(g-=u/p,m-=f/p),g+=-f/p*this.strafe*.8,m+=u/p*this.strafe*.8,g||m){let _=this.x,y=this.z;tl(e.map,this,g*1.9*t,m*1.9*t,t1),this.walk+=Math.hypot(this.x-_,this.z-y)*3.2,r=!0}this.shoot(t,p);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,Ia.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let o=t>0?(this.x-this.px)/t:0,a=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),h=-Math.cos(n.yaw),d=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*h>-2.5);if(this.m.root.visible=d,d){let u=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:o,vz:a,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:u,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=Rm,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let o=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?o*1.15:o+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let a=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*a*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let h=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,h,e)}};var tn=null,js=null,bs=null,i0=null,s0=null,Cr=null,i1=.6;function s1(i){Cr=i}function iS(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0;for(let l=0;l<n;l++)a=a*.6+(Math.random()*2-1)*.4,o[l]=a*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));o[c]+=(Math.random()-.5)*.9}}return s}function Dn(){if(tn)return tn;try{tn=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=tn.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,bs=tn.createBiquadFilter(),bs.type="lowpass",bs.frequency.value=2e4,bs.Q.value=.5,js=tn.createGain(),js.gain.value=i1,js.connect(bs),bs.connect(i),i.connect(tn.destination);let t=tn.createConvolver();t.buffer=iS(tn,1.7,3.2),i0=tn.createGain(),i0.gain.value=.32,i0.connect(t),t.connect(js),s0=tn.createBuffer(1,tn.sampleRate*1.2,tn.sampleRate);let e=s0.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return tn}function kf(){let i=Dn();i&&i.state==="suspended"&&i.resume()}function r1(){return Dn()}function o1(){return Dn(),s0}function Ff(i){i1=i,js&&(js.gain.value=i)}function ii(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=tn.createGain();r.gain.value=t;let o=tn.createBiquadFilter();o.type="lowpass",o.frequency.value=n,r.connect(o);let a=tn.createStereoPanner?tn.createStereoPanner():null;if(a?(a.pan.value=Math.max(-1,Math.min(1,e)),o.connect(a),a.connect(js)):o.connect(js),s>0){let l=tn.createGain();l.gain.value=s,o.connect(l),l.connect(i0)}return r}function Ge(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:o=.8,gain:a=1,att:l=.001,rate:c=1}={}){let h=tn.createBufferSource();h.buffer=s0,h.playbackRate.value=c;let d=tn.createBiquadFilter();d.type=n,d.frequency.setValueAtTime(s,t),r&&d.frequency.exponentialRampToValueAtTime(r,t+e),d.Q.value=o;let u=tn.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(a,t+l),u.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(d),d.connect(u),u.connect(i),h.start(t,Math.random()*.8,e+.05)}function $n(i,t,e,n,s,r,o="sine",a=.002){let l=tn.createOscillator();l.type=o,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=tn.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var r0=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},e1={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function Uf(i,t=0,e=0){let n=Dn();if(!n)return;e<18&&Cr&&Cr(e<3?.42:.65,.06,.35);let s=e1[i]||e1.pistol,r=n.currentTime+e/343,o=Math.min(1,e/50),a=.94+Math.random()*.12,l=ii(r,r0(e,t,{send:s.tail*(.5+o*.9)}));Ge(l,r,.014,{type:"highpass",f:s.cf*a,q:.5,gain:s.crack*(1-o*.7)}),Ge(l,r,s.bd,{f:s.bf*a,f2:s.bf*.45,q:.7,gain:s.bg}),$n(l,r,s.td,s.tf*1.7*a,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&Ge(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-o)})}var n1={magOut:i=>{Ge(i.out,i.t,.05,{f:1900,q:3,gain:.35}),Ge(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{Ge(i.out,i.t,.03,{f:2800,q:5,gain:.35}),Ge(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),$n(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{$n(i.out,i.t,.07,220,90,.35),Ge(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{Ge(i.out,i.t,.035,{f:3300,q:8,gain:.5}),$n(i.out,i.t,.12,1850,1700,.06),Ge(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{Ge(i.out,i.t,.05,{f:1400,q:3,gain:.35}),$n(i.out,i.t,.05,520,300,.2)},pumpBack:i=>Ge(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{Ge(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),Ge(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>Ge(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{Ge(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),Ge(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function Mo(i){let t=Dn();!t||!n1[i]||n1[i]({out:ii(t.currentTime,{send:.08}),t:t.currentTime})}function a1(i,t=0,e=0){let n=Dn();if(!n||t>22)return;let s=n.currentTime,r=ii(s,r0(t,e,{send:.15}));if(i==="12g"){$n(r,s,.06,420,260,.2),Ge(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let o=.9+Math.random()*.25;for(let[a,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])$n(r,s,c,a*o,0,l)}function Of(i,t=0,e=0){let n=Dn();if(!n)return;let s=n.currentTime,r=ii(s,r0(t,e,{send:.2}));i==="flesh"?(Ge(r,s,.09,{type:"lowpass",f:700,gain:.5}),$n(r,s,.08,140,70,.35)):(Ge(r,s,.07,{type:"lowpass",f:1600,gain:.35}),Ge(r,s,.02,{f:2900,q:2,gain:.25}))}function l1(i=0){let t=Dn();if(!t)return;let e=t.currentTime,n=ii(e,{pan:i,send:.1});Ge(n,e,.012,{type:"highpass",f:3500,gain:.45}),Ge(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function c1(i){let t=Dn();if(!t)return;let e=t.currentTime,n=ii(e,{});$n(n,e,.08,880,0,.12,"triangle"),$n(n,e+.06,.14,1320,0,.12,"triangle"),i&&$n(n,e,.25,2400,2300,.07)}function h1(i=1){let t=Dn();if(!t)return;let e=t.currentTime;Cr&&Cr(.32,.12,.6),$n(ii(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),bs.frequency.cancelScheduledValues(e),bs.frequency.setValueAtTime(700,e),bs.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function Bf(){let i=Dn();i&&Ge(ii(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function u1(){Mo("cloth")}function f1(i){let t=Dn();if(!t)return;let e=t.currentTime,n=ii(e,{});Ge(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&$n(n,e,.12,2600,0,.06)}function d1(){let i=Dn();if(!i)return;Cr&&Cr(.32,.12,.6);let t=i.currentTime,e=ii(t,{});Ge(e,t,.18,{type:"lowpass",f:500,gain:.7}),$n(e,t,.14,95,45,.6)}function zf(i=0,t=0){let e=Dn();if(!e)return;let n=e.currentTime;Ge(ii(n,r0(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function p1(){let i=Dn();i&&Ge(ii(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function m1(i){let t=Dn();if(!t)return;let e=t.currentTime;$n(ii(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function Hf(i=880,t=.08){let e=Dn();if(!e)return;let n=e.currentTime;$n(ii(n,{}),n,t,i,0,.12,"square",.002)}var u0={};G1(u0,{duck:()=>C1,getNowPlaying:()=>pS,nextTrack:()=>dS,onUnlock:()=>Jf,renderOffline:()=>gS,setMuffled:()=>Ss,setRaidTime:()=>Zf,setState:()=>Eo,setTheme:()=>Kf,setVolume:()=>h0,start:()=>nl,stop:()=>mS});var To=i=>440*Math.pow(2,(i-69)/12),wo={hideout:{chords:.8,pad:.72,bass:.5,drums:.3,perc:.65,stab:.25,lead:.35},calm:{chords:.78,pad:.75,bass:.48,drums:.22,perc:.6,stab:.15,lead:0},alert:{chords:.72,pad:.8,bass:.78,drums:.62,perc:.78,stab:.55,lead:.35},combat:{chords:.7,pad:.88,bass:.98,drums:1,perc:.75,stab:.85,lead:.92},extract:{chords:.78,pad:.95,bass:1,drums:1,perc:.88,stab:.95,lead:1}};function w1(i){return i<4?"intro":i<8?"groove":i<14?"climax":"breathe"}var sS=[{name:"Pacific Slow Lane",bpm:94,swing:.019,chords:[[53,56,60,63,67],[53,56,62,67,70],[51,55,58,62,67],[48,52,55,58,63],[49,53,56,60,63],[48,51,55,58,62],[46,49,53,56,60],[48,52,55,58,63]],bass:[[29,0,0,41,0,0,29,0,0,0,36,0,29,0,34,0],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,36,39],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[25,0,0,37,0,0,25,0,0,0,32,0,25,0,29,32],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,39,43],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,31,29],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31]],lead:[[65,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[67,0,0,0,65,0,63,0,65,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,72,75,0,0,72,70,0,68,0],[67,0,0,0,63,0,65,0,0,0,0,0,0,0,0,0],[68,0,0,0,72,0,73,0,72,0,0,68,65,0,63,0],[67,0,0,70,72,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[63,0,0,67,70,0,0,72,70,0,67,0,65,0,0,0]]},{name:"Sunset Strip 1986",bpm:98,swing:.015,chords:[[48,51,55,58,62],[56,60,63,67,70],[51,55,58,62,67],[58,62,65,68,72],[53,56,60,63,67],[55,58,62,65,69],[56,60,63,67,70],[55,59,62,65,70]],bass:[[36,0,36,0,48,0,36,0,39,0,43,0,36,0,43,46],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,43],[27,0,27,0,39,0,27,0,31,0,34,0,27,0,34,39],[34,0,34,0,46,0,34,0,38,0,41,0,34,0,38,41],[29,0,29,0,41,0,29,0,32,0,36,0,29,0,36,39],[31,0,31,0,43,0,31,0,34,0,38,0,31,0,38,41],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,44],[31,0,31,0,43,0,31,0,35,0,38,0,31,0,34,35]],lead:[[67,0,0,70,72,0,0,74,72,0,70,0,67,0,63,0],[68,0,0,72,75,0,0,72,70,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,75,0,74,0,70,0,67,0],[65,0,0,70,72,0,70,0,67,0,0,0,0,0,0,0],[68,0,0,72,75,0,0,72,68,0,67,0,63,0,65,0],[67,0,0,70,74,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,72,0,75,0,79,0,75,0,72,0],[67,0,0,71,74,0,0,77,74,0,71,0,67,0,0,0]]},{name:"Rooftop Velvet Jazz",bpm:90,swing:.02,chords:[[55,58,62,65,69],[48,52,55,58,62],[53,57,60,64,67],[50,53,57,60,64],[51,55,58,62,67],[50,54,57,60,65],[55,58,62,65,69],[57,61,64,67,72]],bass:[[31,0,0,43,0,0,31,0,0,0,38,0,31,0,36,0],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[29,0,0,41,0,0,29,0,0,0,36,0,29,0,33,36],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,33],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,30],[31,0,0,43,0,0,31,0,0,0,38,0,31,0,34,38],[33,0,0,45,0,0,33,0,0,0,40,0,33,0,36,38]],lead:[[67,0,0,0,70,0,72,0,74,0,0,72,70,0,67,0],[69,0,0,0,67,0,65,0,67,0,0,0,0,0,0,0],[0,0,0,0,69,0,72,0,74,0,77,0,74,0,72,0],[69,0,0,0,65,0,67,0,69,0,0,0,0,0,0,0],[70,0,0,0,74,0,75,0,74,0,0,70,67,0,65,0],[69,0,0,72,74,0,0,72,69,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,72,0,74,0,70,0,67,0],[64,0,0,67,69,0,0,72,69,0,67,0,64,0,0,0]]}],rS=[{name:"Obsidian Vault",bpm:112,swing:0,chords:[[50,53,57,60,64],[46,53,57,60,65],[43,50,53,58,62],[45,52,55,61,64],[50,53,57,60,67],[48,55,58,62,65],[46,53,57,60,65],[45,52,57,61,64]],bass:[[38,38,38,38,38,38,50,38,38,38,38,38,45,38,48,38],[34,34,34,34,34,34,46,34,34,34,34,34,41,34,46,34],[31,31,31,31,31,31,43,31,31,31,31,31,38,31,41,31],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,45],[38,38,38,38,38,38,50,38,38,38,45,38,50,38,48,38],[36,36,36,36,36,36,48,36,36,36,43,36,48,36,46,36],[34,34,34,34,34,34,46,34,34,34,41,34,46,34,45,34],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,49,45]],arp:[[62,65,69,72,74,72,69,65,62,65,69,76,74,72,69,65],[58,62,65,69,74,69,65,62,58,62,65,72,70,69,65,62],[55,58,62,67,70,67,62,58,55,58,62,69,67,65,62,58],[57,61,64,67,73,69,67,64,57,61,64,71,69,67,64,61],[62,65,69,74,77,74,69,65,62,65,69,79,77,74,69,65],[60,63,67,70,74,70,67,63,60,63,67,75,74,70,67,63],[58,62,65,69,74,69,65,62,58,62,65,74,72,69,65,62],[57,61,64,69,73,69,64,61,57,61,64,76,73,69,64,61]]},{name:"Neural Cascade",bpm:116,swing:0,chords:[[45,48,52,55,59],[41,48,52,55,60],[43,47,50,55,59],[40,44,47,50,55],[45,48,52,55,62],[43,47,50,55,59],[41,48,52,55,60],[40,44,47,52,56]],bass:[[33,33,33,33,33,33,45,33,33,33,40,33,45,33,43,33],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,40,29],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,41,31],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,40],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,33],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,45,31],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,43,29],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,47]],arp:[[57,60,64,67,71,67,64,60,57,60,64,72,71,67,64,60],[53,57,60,64,69,64,60,57,53,57,60,67,65,64,60,57],[55,59,62,67,71,67,62,59,55,59,62,69,67,62,59,55],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56],[57,60,64,69,74,69,64,60,57,60,64,76,74,69,64,60],[55,59,62,67,71,67,62,59,55,59,62,74,71,67,62,59],[53,57,60,64,69,64,60,57,53,57,60,72,69,64,60,57],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56]]}],a0=i=>i==="matrix"?rS:sS,Qs=(i,t)=>{let e=a0(i);return e[t%e.length]};function oS(i,t=1.1){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0;for(let a=0;a<e;a++)o=o*.65+(Math.random()*2-1)*.35,r[a]=o*Math.pow(1-a/e,3)*.55}return n}function T1(i){let t=i.createBuffer(1,i.sampleRate*1.2,i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}function aS(){let t=new Float32Array(256),e=Math.tanh(1.45);for(let n=0;n<256;n++){let s=n*2/255-1;t[n]=Math.tanh(s*1.45)/e}return t}function E1(i,t,e,n=.6){let s=i.createDynamicsCompressor();s.threshold.value=-15,s.knee.value=12,s.ratio.value=4,s.attack.value=.004,s.release.value=.22;let r=i.createWaveShaper();r.curve=aS(),r.oversample="none";let o=i.createBiquadFilter();o.type="peaking",o.frequency.value=2200,o.Q.value=.9,o.gain.value=-4;let a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=18e3,a.Q.value=.6;let l=i.createGain();l.gain.value=1;let c=i.createGain();c.gain.value=.27*n,c.connect(r),r.connect(l),l.connect(o),o.connect(a),a.connect(s),s.connect(i.destination);let h=i.createConvolver();h.buffer=oS(i,1.1);let d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=4e3;let u=i.createGain();u.gain.value=1,u.connect(h),h.connect(d),d.connect(l);let f=i.createDelay(1.5),p=i.createDelay(1.5),x=.75*60/e;f.delayTime.value=x,p.delayTime.value=x*.666;let g=i.createGain(),m=i.createGain();g.gain.value=.3,m.gain.value=.26;let _=i.createBiquadFilter();_.type="lowpass",_.frequency.value=2e3;let y=i.createBiquadFilter();y.type="highpass",y.frequency.value=35;let v=i.createGain();v.gain.value=.24;let S=i.createGain();S.gain.value=1,S.connect(f),S.connect(p),f.connect(g),g.connect(_),_.connect(y),y.connect(p),p.connect(m),m.connect(f),f.connect(v),p.connect(v),v.connect(l);let M=()=>{let P=i.createGain();return P.gain.value=0,P.connect(c),P},b=M(),w=M(),R=M(),A=M(),N=M(),F=M(),O=M(),I=i.createBiquadFilter();I.type="lowpass",I.frequency.value=2300,I.Q.value=.5;let V=i.createGain();V.gain.value=1;let $=i.createGain();$.gain.value=.36,V.connect(I),I.connect(b),I.connect($),$.connect(u);let W=i.createGain();W.gain.value=.48,w.connect(W),W.connect(u);let lt=i.createGain();lt.gain.value=.16,A.connect(lt),lt.connect(u);let tt=i.createGain();tt.gain.value=.22,F.connect(tt),tt.connect(u);let ot=i.createGain();ot.gain.value=.34,O.connect(ot),ot.connect(u);let ct=i.createGain();return ct.gain.value=.32,O.connect(ct),ct.connect(S),{ctx:i,noiseBuf:t,master:c,duckGain:l,muffle:a,reverbSend:u,delaySend:S,delayL:f,delayR:p,chordsIn:V,layers:{chords:b,pad:w,bass:R,drums:A,perc:N,stab:F,lead:O},prevLeadFreq:0}}function Yn(i,...t){i.onended=()=>{for(let e of t)try{e.disconnect()}catch{}}}function Vf(i,t,e,n){let s=i.ctx,r=i.chordsIn;e.forEach((o,a)=>{let l=t+a*.016,c=To(o),h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(c,l);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(c*3,l);let u=s.createGain();u.gain.setValueAtTime(c*1.35,l),u.gain.exponentialRampToValueAtTime(c*.04,l+.14),d.connect(u),u.connect(h.frequency);let f=s.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.105/Math.sqrt(e.length),l+.014),f.gain.exponentialRampToValueAtTime(.032/Math.sqrt(e.length),l+n*.45),f.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(f),f.connect(r),Yn(h,h,d,u,f),h.start(l),d.start(l),h.stop(l+n+.04),d.stop(l+n+.04)})}function g1(i,t,e,n,s=1){let r=i.ctx,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=.7,o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(980*s,t+n*.35),o.frequency.exponentialRampToValueAtTime(520,t+n),o.connect(i.layers.pad);let a=e.slice(0,4);a.forEach((l,c)=>{let h=To(l),d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(h,t),d.detune.value=c%2===0?-7:7;let u=r.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h*.5,t);let f=r.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.038,t+Math.min(.45,n*.25)),f.gain.exponentialRampToValueAtTime(.026,t+n*.75),f.gain.exponentialRampToValueAtTime(1e-4,t+n);let p=r.createGain();p.gain.value=.45,d.connect(f),u.connect(p),p.connect(f),f.connect(o),c===a.length-1?Yn(d,d,u,p,f,o):Yn(d,d,u,p,f),d.start(t),u.start(t),d.stop(t+n+.06),u.stop(t+n+.06)})}function lS(i,t,e){let n=i.ctx,s=n.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(1650,t),s.frequency.exponentialRampToValueAtTime(520,t+.085);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.09,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.11),s.connect(r),r.connect(i.layers.stab);let o=e.slice(1,4);o.forEach((a,l)=>{let c=n.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(To(a+12),t),c.connect(s),l===o.length-1?Yn(c,c,s,r):Yn(c,c),c.start(t),c.stop(t+.13)})}function Wf(i,t,e,n,s=!1){let r=i.ctx,o=To(e),a=r.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(o,t);let l=r.createOscillator();l.type="sine",l.frequency.setValueAtTime(o,t);let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=s?1.2:2.5,c.frequency.setValueAtTime(130,t),c.frequency.exponentialRampToValueAtTime(s?380:880,t+.025),c.frequency.exponentialRampToValueAtTime(190,t+Math.min(n,.28));let h=r.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s?.22:.28,t+.01),h.gain.exponentialRampToValueAtTime(.16,t+n*.5),h.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(c),c.connect(h),l.connect(h),h.connect(i.layers.bass),Yn(a,a,l,c,h),a.start(t),l.start(t),a.stop(t+n+.03),l.stop(t+n+.03)}function cS(i,t,e,n){let s=i.ctx,r=To(e),o=i.prevLeadFreq||r;i.prevLeadFreq=r;let a=s.createOscillator();a.type="triangle";let l=s.createOscillator();l.type="sine",a.frequency.setValueAtTime(o,t),a.frequency.exponentialRampToValueAtTime(r,t+.075),l.frequency.setValueAtTime(o,t),l.frequency.exponentialRampToValueAtTime(r,t+.075);let c=s.createOscillator();c.frequency.value=5.2;let h=s.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(2.6,t+.16),c.connect(h),h.connect(a.frequency),h.connect(l.frequency);let d=s.createGain();d.gain.value=.65;let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=1950;let f=s.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.15,t+.035),f.gain.exponentialRampToValueAtTime(.1,t+n*.65),f.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(u),l.connect(d),d.connect(u),u.connect(f),f.connect(i.layers.lead),Yn(a,a,l,c,h,d,u,f),a.start(t),l.start(t),c.start(t),a.stop(t+n+.05),l.stop(t+n+.05),c.stop(t+n+.05)}function Xf(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(125,t),s.frequency.exponentialRampToValueAtTime(44,t+.07);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.45*e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.28),s.connect(r),r.connect(i.layers.drums),Yn(s,s,r),s.start(t),s.stop(t+.3)}function x1(i,t,e=1){let n=i.ctx,s=i.layers.drums,r=n.createOscillator();r.type="triangle",r.frequency.setValueAtTime(195,t),r.frequency.exponentialRampToValueAtTime(110,t+.07);let o=n.createGain();o.gain.setValueAtTime(.18*e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(o),o.connect(s),Yn(r,r,o),r.start(t),r.stop(t+.13);let a=n.createBufferSource();a.buffer=i.noiseBuf;let l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1850,l.Q.value=.85;let c=n.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.24*e,t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+.14),a.connect(l),l.connect(c),c.connect(s),Yn(a,a,l,c),a.start(t,Math.random()*.4,.16)}function y1(i,t,e=!1,n=1){let s=i.ctx,r=s.createBufferSource();r.buffer=i.noiseBuf;let o=s.createBiquadFilter();o.type="highpass",o.frequency.value=7800;let a=e?.18:.042,l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime((e?.075:.058)*n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+a),r.connect(o),o.connect(l),l.connect(i.layers.perc),Yn(r,r,o,l),r.start(t,Math.random()*.5,a+.02)}function v1(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(840,t),s.frequency.exponentialRampToValueAtTime(410,t+.025);let r=n.createGain();r.gain.setValueAtTime(.1*e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.045);let o=n.createGain();o.gain.value=.22,s.connect(r),r.connect(i.layers.perc),r.connect(o),o.connect(i.reverbSend),Yn(s,s,r,o),s.start(t),s.stop(t+.06)}function _1(i,t,e,n=.85){let s=i.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*1.35,t),r.frequency.exponentialRampToValueAtTime(e,t+.12);let o=s.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.28*n,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+.2),r.connect(o),o.connect(i.layers.drums),Yn(r,r,o),r.start(t),r.stop(t+.22)}function b1(i,t){let e=i.ctx,n=e.createBufferSource();n.buffer=i.noiseBuf;let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=5200;let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.11,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.95);let o=e.createGain();o.gain.value=.45,n.connect(s),s.connect(r),r.connect(i.layers.perc),r.connect(o),o.connect(i.reverbSend),Yn(n,n,s,r,o),n.start(t,Math.random()*.2,1)}function M1(i,t,e){let n=i.ctx,s=n.createBufferSource();s.buffer=i.noiseBuf;let r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(350,t),r.frequency.exponentialRampToValueAtTime(3600,t+e);let o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.08,t+e*.9),o.gain.exponentialRampToValueAtTime(1e-4,t+e+.04),s.connect(r),r.connect(o),o.connect(i.layers.perc),Yn(s,s,r,o),s.start(t,Math.random()*.2,e+.08)}function hS(i,t,e,n){let s=i.ctx,r=To(e),o=s.createOscillator();o.type="triangle",o.frequency.setValueAtTime(r,t);let a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(3e3,t),a.frequency.exponentialRampToValueAtTime(850,t+n);let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.1,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(a),a.connect(l),l.connect(i.layers.lead),Yn(o,o,a,l),o.start(t),o.stop(t+n+.03)}function A1(i,t,e,n,s,r,o=0){let a=v=>r[v]>=.02||i.layers[v].gain.value>=.02,l=n>>4&15,c=l&7,h=n&15,d=w1(l),u=60/e.bpm/4,f=d==="climax"||r.lead>=.6,p=d==="groove"||f||r.drums>=.5||o>=25,x=l===7||l===15;if(t==="matrix"){h===0&&a("pad")&&g1(i,s,e.chords[c],u*16.5,f?1.15:.8);let v=e.bass[c][h];v&&a("bass")&&(d!=="breathe"||h%4===0)&&Wf(i,s,v,u*.85,d==="intro");let S=e.arp[c][h];S&&a("lead")&&p&&(h%2===0||h===7||h===15)&&hS(i,s,S,u*1.4),a("drums")&&d!=="breathe"&&(x&&h>=8?h%2===0&&_1(i,s,150-(h-8)*9,.85):((h===0||h===6||h===8||h===14)&&Xf(i,s,h===0?1:.8),(h===4||h===12)&&x1(i,s,.9))),x&&h===8&&a("perc")&&M1(i,s,u*8),l===8&&h===0&&a("perc")&&b1(i,s),h%2===0&&a("perc")&&y1(i,s,h===10,h%4===0?.9:.55);return}let g=h%2===1?e.swing:0,m=s+g;h===0&&a("pad")&&g1(i,m,e.chords[c],u*16.5,f?1.15:.82),a("chords")&&(h===0?Vf(i,m,e.chords[c],u*6.2):h===6&&d!=="breathe"?Vf(i,m,e.chords[c],u*5.6):h===12&&(p||d==="intro")&&Vf(i,m,e.chords[c],u*3.8)),a("stab")&&p&&d!=="breathe"&&!x&&(h===6||h===14)&&lS(i,m,e.chords[c]);let _=e.bass[c][h];_&&a("bass")&&(d==="intro"||d==="breathe"?(h===0||h===10)&&Wf(i,m,_,u*4.5,!0):Wf(i,m,_,u*(h===0||h===6?2.2:1.4),!1));let y=e.lead[c][h];y&&a("lead")&&f&&d!=="breathe"&&cS(i,m,y,u*(h===0||h===8?3.2:1.9)),a("drums")&&d!=="breathe"&&(x&&h>=8?(h===8||h===10||h===12||h===14||h===15)&&_1(i,m,155-(h-8)*10,.85):p?((h===0||h===3||h===10)&&Xf(i,m,h===0?1:.78),(h===4||h===12)&&x1(i,m,.92)):(h===0||h===10)&&Xf(i,m,.65)),a("perc")&&(l===8&&h===0&&b1(i,m),x&&h===8&&M1(i,m,u*8),h===4||h===12?v1(i,m,p?.75:.55):(h===7||h===15)&&p&&v1(i,m,.42),h%2===0&&d!=="breathe"&&y1(i,m,h===14&&f,h%4===0?.9:.52))}var ce=null,ji=null,Cn="solstice",Ms="hideout",si=0,qf=0,S1=!1,So=null,Qi=0,ts=0,$f=.6,o0=!1,el=!1;function uS(){if(ce)if(document.hidden)ji&&(clearInterval(ji),ji=null),So&&clearTimeout(So),ce.master.gain.setTargetAtTime(1e-4,ce.ctx.currentTime,.05),So=setTimeout(()=>{document.hidden&&ce&&ce.ctx.state==="running"&&ce.ctx.suspend&&ce.ctx.suspend().catch(()=>{})},120);else{if(So&&(clearTimeout(So),So=null),!el)return;let i=()=>{!ce||!el||document.hidden||(c0(ce),Qi=ce.ctx.currentTime+.08,ji||(ji=setInterval(R1,50)))};ce.ctx.state==="suspended"&&ce.ctx.resume?ce.ctx.resume().then(i).catch(()=>{}):i()}}function l0(i,t){let e=45/t.bpm;i.delayL.delayTime.value=e,i.delayR.delayTime.value=e*.666}function Yf(i,t,e=!1){let n=wo[t]||wo.calm,s=i.ctx.currentTime;for(let r of Object.keys(i.layers)){let o=i.layers[r].gain;e?o.setValueAtTime(n[r],s):o.setTargetAtTime(n[r],s,.65)}}function c0(i){let t=i.ctx.currentTime;i.muffle.frequency.setTargetAtTime(o0?680:18e3,t,.08),i.master.gain.setTargetAtTime(.27*$f*(o0?.62:1),t,.08)}function fS(){let i=r1();return i?((!ce||ce.ctx!==i)&&(ce=E1(i,o1()||T1(i),Qs(Cn,si).bpm,$f),Yf(ce,Ms,!0),c0(ce)),ce):null}function R1(){if(!ce||ce.ctx.state!=="running")return;let i=ce.ctx.currentTime;Qi<i-.05&&(Qi=i+.05);let t=wo[Ms]||wo.calm;for(;Qi<i+.32;){let e=Qs(Cn,si),n=60/e.bpm/4;A1(ce,Cn,e,ts,Qi,t,qf),Qi+=n,ts=ts+1&255,ts===0&&(si=(si+1)%a0(Cn).length,ce.prevLeadFreq=0,l0(ce,Qs(Cn,si)))}}function C1(i=.45,t=.08,e=.38){if(!ce||ce.ctx.state!=="running")return;let n=ce.ctx.currentTime,s=ce.duckGain.gain;s.cancelScheduledValues(n),s.setTargetAtTime(i,n,.015),s.setTargetAtTime(1,n+t,e*.35)}function Zf(i){qf=i||0}function nl(i=Cn,t=Ms){let e=i!==Cn;Cn=i,Ms=t,el=!0,qf=0,e&&(si=0,ts=0),s1(C1),!S1&&typeof document<"u"&&(S1=!0,document.addEventListener("visibilitychange",uS));let n=fS();n&&(l0(n,Qs(Cn,si)),Yf(n,Ms,!1),!(typeof document<"u"&&document.hidden)&&(ji?e&&(n.prevLeadFreq=0,Qi=n.ctx.currentTime+.05):(Qi=n.ctx.currentTime+.05,ts=0,ji=setInterval(R1,50))))}function Kf(i){i!==Cn&&(Cn=i,si=0,ts=0,ce&&(l0(ce,Qs(Cn,si)),ce.prevLeadFreq=0,Qi=ce.ctx.currentTime+.05))}function dS(){si=(si+1)%a0(Cn).length,ts=0,ce&&(l0(ce,Qs(Cn,si)),ce.prevLeadFreq=0,Qi=ce.ctx.currentTime+.05)}function pS(){return{theme:Cn,state:Ms,trackIdx:si,track:Qs(Cn,si).name,total:a0(Cn).length,bar:ts>>4&15,section:w1(ts>>4&15)}}function Eo(i){i!==Ms&&(Ms=i,ce&&Yf(ce,i,!1))}function Ss(i){!!i!==o0&&(o0=!!i,ce&&c0(ce))}function h0(i){$f=i,ce&&c0(ce)}function mS(){el=!1,ji&&(clearInterval(ji),ji=null),ce&&ce.master.gain.setTargetAtTime(1e-4,ce.ctx.currentTime,.15)}function Jf(){el&&nl(Cn,Ms)}async function gS(i="solstice",t=["combat"],e=8,n=0,s=4){let r=Qs(i,n),o=60/r.bpm/4,l=t.length*e*16*o+.8,c=44100,h=new OfflineAudioContext(2,Math.ceil(l*c),c),d=E1(h,T1(h),r.bpm,.85),u=(s&15)*16,f=.05;for(let p=0;p<t.length;p++){let x=wo[t[p]]||wo.combat;for(let g of Object.keys(d.layers))p===0?d.layers[g].gain.setValueAtTime(x[g],0):d.layers[g].gain.setTargetAtTime(x[g],f,.45);for(let g=0;g<e;g++)for(let m=0;m<16;m++)A1(d,i,r,u&255,f,x,30),f+=o,u++}return h.startRendering()}var P1=1.62,xS=1.08,yS=.34,f0=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=gs[e]||gs.solstice;this.seed=Math.random()*1e9|0,this.map=vh(this.seed,e),this.objs=Bh(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(Ja(t.settings).lights),this.camera=new sn(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new $h(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new Qa(this.scene,360,!1),this.glow=new Qa(this.scene,220,!0),this.decals=new Kh(this.scene),this.shells=new Jh(this.scene,this.map,(l,c)=>{let h=this.rel(c.x,c.z);a1(l,h.dist,h.pan)}),this.mLight=new pr(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:P1},this.timeLeft=Im,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.firstSlot(),this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.combatHoldT=0,this.musicState="calm",this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:La[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.soldierGeometry=new Map,this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),o=n.enemies||11;for(let l=0;l<o&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],h=po(this.map,(c.x+.5)*2,(c.y+.5)*2),d=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";h&&(h.type==="vault"||h.type==="security"||h.type==="suite"||h.type==="dome"||h.type==="server")&&Math.random()<.72&&(d="elite"),this.enemies.push(new n0(this,d,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let a=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${a}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=zh(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Lt[t.key].name}grids(){return Bi(this.lo)}firstSlot(){return["primary","primary2","sidearm"].find(t=>this.lo[t])||"sidearm"}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:Xs(t),slot:this.active}:null}reserve(){let t=this.curWeapon();if(!t)return 0;let e=t.item.ammoNext||tf(this.grids(),t.item);return e?ka(this.grids(),e):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=xs(e);return t}zoneName(){let t=po(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let o=Math.hypot(r.x-t,r.z-e);o>=n||(Oa(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&o<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Lt[t.item.key].weapon:null,t?t.item.mods:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&Mo("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.firstSlot()),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),Bf())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let o=this.recAcc*Math.min(1,t*Am);this.recAcc-=o,n.pitch-=o}for(let o of this.enemies)o.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t),Zf(this.elapsed),this.combatHoldT>0&&(this.combatHoldT=Math.max(0,this.combatHoldT-t));let r="calm";this.extractT>0?r="extract":this.elapsed-this.lastShot<4.5||this.combatHoldT>0||this.enemies.some(o=>!o.dead&&o.state==="engage")?r="combat":this.enemies.some(o=>!o.dead&&(o.state==="investigate"||o.aware>.2))&&(r="alert"),r!==this.musicState&&(this.musicState=r,Eo(r))}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=Ee.dx*n,e.pitch-=Ee.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),Ee.dy>0&&(this.recAcc=Math.max(0,this.recAcc-Ee.dy*n)),this.mdx=Ee.dx,this.mdy=Ee.dy,(Hn.has("KeyC")||Hn.has("ControlLeft"))&&(e.crouch=!e.crouch),Hn.has("Digit1")&&this.switchTo("primary"),Hn.has("Digit2")&&this.switchTo("primary2"),Hn.has("Digit3")&&this.switchTo("sidearm"),Hn.has("KeyR")&&this.startReload(),Hn.has("KeyT")&&this.cycleAmmo(),Hn.has("Digit4")&&this.startHeal();let s=0,r=0;di.has("KeyW")&&(r-=1),di.has("KeyS")&&(r+=1),di.has("KeyA")&&(s-=1),di.has("KeyD")&&(s+=1);let o=Math.hypot(s,r);e.moving=o>0;let l=(di.has("ShiftLeft")||di.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),o){s/=o,r/=o;let d=Math.sin(e.yaw),u=Math.cos(e.yaw),f=s*u+r*d,p=-s*d+r*u;tl(this.map,e,f*c*t,p*c*t,yS);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(zf(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?xS:P1)-e.eye)*Math.min(1,t*10),this.ads=Ee.right&&!e.sprinting&&this.reloadT<=0;let h=this.curWeapon();h&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(h.W.auto?Ee.down:Ee.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),h.item.mag>0?this.fire(h):Ee.pressed&&(Bf(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Hn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}cycleAmmo(){let t=this.curWeapon();if(!t||this.reloadT>0)return;let e=mh(t.W.caliber).filter(o=>ka(this.grids(),o)>0),n=t.item.ammoNext||t.item.ammo,s=e.filter(o=>o!==n);if(!s.length){this.hud.banner("<b>\u6CA1\u6709\u5176\u4ED6\u5F39\u79CD</b>","warn",1.2);return}let r=e[(e.indexOf(n)+1)%e.length]||s[0];t.item.ammoNext=r===t.item.ammo?null:r,this.hud.banner(`<span>\u5207\u6362\u5F39\u79CD</span><b>${Lt[r].name}</b>`,"",1.2),this.startReload(!0)}startReload(t=!1){let e=this.curWeapon();if(!(!e||this.reloadT>0)&&!(e.item.mag>=e.W.mag&&!(t&&e.item.ammoNext))){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=e.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?e.W.reloadEmpty:e.W.reload,this.relPrev=0,u1()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,o)=>{n<r&&e>=r&&Mo(o)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=this.grids(),n=t.item.ammoNext||tf(e,t.item);if(t.item.ammoNext=null,!n)return;if(n!==t.item.ammo){if(t.item.mag>0){let r=Je(t.item.ammo);r.qty=t.item.mag,e.some(o=>pe(o,r))||this.dropItem(r)}t.item.mag=0,t.item.ammo=n}let s=Nm(e,n,t.W.mag-t.item.mag);t.item.mag+=s,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,Uf(n.sound,0,n.noise<.7?16:0),this.noise(e.x,e.z,30*n.noise,n.noise>=.7),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=Em,o=r.v.length,a=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<o?r.v[s]:r.v[o-1])*(.93+Math.random()*.14),l=s<o?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=a,e.yaw-=a*l,this.recAcc+=a*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let h=new L;c.getWorldPosition(h);let d=this.spreadNow(),u=null;for(let f=0;f<n.pellets;f++){let p=new L((Math.random()-.5)*2*d,(Math.random()-.5)*2*d,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(h,p,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),m=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z,n.pen);this.dmgDealt+=m.dmg,this.hits++,(f===0||Math.random()<.3)&&(f1(x.head),Of("flesh")),this.blood(x.point,p,x.head),x.enemy.stagger=x.head?Ia.head:Ia.body,m.killed?(u="kill",this.onKill(x.enemy,x.head,t)):u!=="kill"&&(u=x.head?"head":"body")}else this.impactFx(x.point,x.normal,f===0||Math.random()<.35);f===0&&this.tracer(h.clone().add(new L(0,-.06,0)),x.point,16767392)}u&&this.hud.hitmark(u)}barrierDistance(t,e,n){let s=n;for(let r of this.map.barriers){let o=jh(t.x,t.y,t.z,e.x,e.y,e.z,r.x0,0,r.z0,r.x1,r.y1,r.z1);o>=0&&o<s&&(s=o)}return s}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);if(r>1e-4&&(s=Math.min(s,rf(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0)s=Math.min(s,t.y/-e.y);else if(e.y>0){let h=this.map.rooms[0],d=(3.4-t.y)/e.y;if(po(this.map,t.x+e.x*d,t.z+e.z*d)===h){let u=(f,p,x,g)=>Math.abs(p)<1e-8?1/0:((x+(p>0?g:0))*2-f)/p;s=Math.min(s,(h.ceiling-t.y)/e.y,u(t.x,e.x,h.x,h.w),u(t.z,e.z,h.y,h.h))}else s=Math.min(s,d)}s=this.barrierDistance(t,e,s);let o=null,a=!1;for(let h of this.enemies){if(h.dead)continue;let d=.3*h.m.ck,u=jh(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.3,0,h.z-.3,h.x+.3,1.58-d,h.z+.3),f=jh(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.17,1.58-d,h.z-.17,h.x+.17,1.98-d,h.z+.17);f>=0&&f<s&&(s=f,o=h,a=!0),u>=0&&u<s&&(s=u,o=h,a=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new L(0,1,0);else if(l.y>3.4-.02)c=new L(0,-1,0);else{let h=l.x/2-Math.round(l.x/2),d=l.z/2-Math.round(l.z/2);c=Math.abs(h)<Math.abs(d)?new L(-Math.sign(e.x),0,0):new L(0,0,-Math.sign(e.z))}return{t:s,enemy:o,head:a,point:l,normal:c}}onKill(t,e,n){c1(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Lt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;Uf(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let o=new L(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),a=new L(s.x,s.eye-.3,s.z);e||(a.x+=(Math.random()-.5)*2.4,a.y+=(Math.random()-.4)*1.2,a.z+=(Math.random()-.5)*2.4);let l=a.clone().sub(o),c=l.length(),h=this.barrierDistance(o,l.normalize(),c);if(h<c&&(e=!1,a.copy(o).addScaledVector(l,h)),this.tracer(o,a,16746581),this.flashAt(o,.5),!e&&n>4&&Math.random()<.55&&l1(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let d=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),u=Math.random()<wi.headChance;u&&(d*=1.8),d=yh(u?this.lo.helmet:this.lo.armor,d,t.T.pen||1),s.hp-=d,d1(),this.cancelHeal(),this.combatHoldT=5,this.shake=Math.min(1.2,this.shake+d/30),d>28&&h1(Math.min(1,d/50)),this.hud.damageFrom(t.x,t.z,d),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&zf(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let a=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-a+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&Oa(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let o of this.interactables()){let a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c>2.5)continue;let h=Math.abs((Math.atan2(a,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(h>.95&&c>1.2)continue;let d=c+h*1.5;d<s&&(s=d,n=o.c)}if(this.focus=n,n&&!e.dead){let o=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${o} <b>${n.name}</b>`),t&&Hn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Hn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=Bm(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,p1(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(o=>o.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:La[e.kind].search)*(.55+Lt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,m1(Lt[n.item.key].rarity),Lt[n.item.key].rarity>=3&&this.hud.banner(`<span>${ms[Lt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${ms[Lt[n.item.key].rarity].color}">${Lt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:Oi(8,6),opened:!0};let s=new $t(new Ke(.5,.2,.4),new fa({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return pe(n.grid,t)||(n.grid.w+=2,pe(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Lt[s.item.key];if(r.type!=="med")continue;let o=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||o>e.s)&&(e={s:o,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Lt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Lt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Lt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),pi(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),Hf(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let o=Math.ceil(s-this.extractT);o!==r&&Hf(o<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let o=new $t(new Ke(.018,.018,Math.min(r,6)),new ke({color:n,transparent:!0,opacity:.9,blending:ti,depthWrite:!1}));o.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),o.lookAt(e),o.position.copy(t.clone().lerp(e,.55)),this.scene.add(o),this.effects.push({m:o,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new L),r=new L(0,0,-1).applyQuaternion(n),o=new L(1,0,0).applyQuaternion(n),a=new L(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,h=s.clone().addScaledVector(r,c).addScaledVector(o,.1*l).addScaledVector(a,-.07-.04*l);this.flashAt(h,1);let d=t.pellets>1?6:3;for(let f=0;f<d;f++)this.puffs.emit(h,r.clone().multiplyScalar(.4+Math.random()*.9).add(new L((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let u=()=>{let f=s.clone().addScaledVector(r,.3).addScaledVector(o,.08+.05*l).addScaledVector(a,-.06),p=o.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(a,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,f,p)};t.caliber==="12g"?(this.later(.12,()=>Mo("pumpBack")),this.later(.2,u),this.later(.33,()=>Mo("pumpFwd"))):u()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new L(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);Of("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new L(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){vg(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,h=this.elapsed*38;n.rotation.x+=Math.sin(h)*c,n.rotation.y+=Math.sin(h*1.3+1)*c,n.rotation.z=Math.sin(h*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),o=r?r.W.zoom:1,a=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(o-1)*a);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){for(let t of this.enemies)t.m.skel.dispose();this.soldierGeometry.clear(),this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var vS=new Fi(-1,1,1,-1,0,1),jf=class extends $e{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},_S=new jf,d0=class{constructor(t){this._mesh=new $t(_S,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ao={bloom:.48,threshold:.78,warm:.55,vignette:.38},bS="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Qf=`
vec3 safeRGB(vec3 x) {
  return vec3(
    (x.r >= 0.0 && x.r <= 65000.0) ? min(x.r, 16.0) : 0.0,
    (x.g >= 0.0 && x.g <= 65000.0) ? min(x.g, 16.0) : 0.0,
    (x.b >= 0.0 && x.b <= 65000.0) ? min(x.b, 16.0) : 0.0
  );
}`,MS=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
${Qf}
void main() {
  vec3 c = (
    safeRGB(texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2( uTexel.x, -uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2(-uTexel.x,  uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2( uTexel.x,  uTexel.y)).rgb)
  ) * 0.25;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThresh + 0.15) / 0.30, 0.0, 1.0);
  float w = max(br - uThresh, 0.0) * 2.2 + soft * soft * 0.18;
  gl_FragColor = vec4(c * (w / max(br, 1e-4)), 1.0);
}`,SS=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
${Qf}
void main() {
  vec3 c = safeRGB(texture2D(tSrc, vUv).rgb) * 0.227027;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 1.384615).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 1.384615).rgb)) * 0.316216;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 3.230769).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 3.230769).rgb)) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,wS=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${Qf}
void main() {
  vec4 c = vec4(safeRGB(texture2D(tSrc, vUv).rgb), 1.0);
  if (uBloom > 0.0) c.rgb += safeRGB(texture2D(tBloom, vUv).rgb) * uBloom;
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb *= mix(vec3(1.0), mix(uSh, uHi, smoothstep(0.05, 0.6, l)), uWarm);
  c.rgb = mix(vec3(l), c.rgb, 1.08);
  vec2 d = vUv - 0.5; d.x *= 1.25;
  c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.85, length(d));
  c.rgb = max(vec3(0.0), (c.rgb - uBlack) * (1.0 + uBlack * 14.0)) + uLift; // \u9ED1\u4F4D\uFF1A\u9152\u5E97\u56FE\u538B\u9ED1\u63D0\u5BF9\u6BD4\uFF0C\u77E9\u9635\u56FE\u62AC\u6697\u90E8
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,TS=`
uniform sampler2D tDepth; uniform mat4 uPInv; uniform vec2 uRes; uniform float uRad, uPx; varying vec2 vUv;
vec3 vp(vec2 uv) { vec4 v = uPInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return v.xyz / (abs(v.w) < 1e-5 ? 1e-5 : v.w); }
void main() {
  if (texture2D(tDepth, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; }
  // \u63A0\u5C04\u89D2\uFF08\u8FDC\u5904\u5730\u9762\u3001\u89C6\u5E73\u7EBF\u9644\u8FD1\uFF09\u65F6\u4E24\u4E2A\u5BFC\u6570\u51E0\u4E4E\u5171\u7EBF\uFF0C\u53C9\u79EF\u63A5\u8FD1 0\uFF0C\u76F4\u63A5 normalize \u4F1A\u5F97\u5230 NaN\uFF0CN \u5361\u4E0A\u4F1A\u88AB\u6CDB\u5149\u6269\u6563\u6210\u6574\u6761\u82B1\u5C4F
  vec3 P = vp(vUv), cr = cross(dFdx(P), dFdy(P));
  if (dot(cr, cr) < 1e-14 || -P.z < 0.05 || -P.z > 60.0) { gl_FragColor = vec4(1.0); return; }
  vec3 N = cr * inversesqrt(dot(cr, cr));
  float rp = clamp(uRad * uPx / -P.z, 3.0, 80.0), a0 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283, ao = 0.0;
  for (int i = 0; i < 6; i++) {
    float f = (float(i) + 0.5) / 6.0, a = a0 + float(i) * 2.39996;
    vec3 v = vp(vUv + vec2(cos(a), sin(a)) * rp * sqrt(f) / uRes) - P; float l = max(length(v), 1e-4);
    ao += max(dot(N, v / l) - 0.12, 0.0) * smoothstep(uRad * 2.2, uRad * 0.6, l);
  }
  float o = clamp(1.0 - ao * 0.32, 0.0, 1.0);
  gl_FragColor = vec4(vec3((o >= 0.0 && o <= 1.0) ? o : 1.0), 1.0);
}`,ES=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,il=(i,t)=>new cn({vertexShader:bS,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),p0=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),o=Math.max(1,s*.25|0);this.sceneRT=new je(n,s,{type:hn,samples:0}),this.sceneRT.depthTexture=new ki(n,s),this.aoRT=new je(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=il(TS,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new ee},uRes:{value:new mt(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=il(ES,{tAO:{value:this.aoRT.texture},uT:{value:new mt(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:_c,blendSrc:bc,blendDst:Mc}),this.bloomA=new je(r,o,{type:hn,depthBuffer:!1}),this.bloomB=new je(r,o,{type:hn,depthBuffer:!1}),this.brightMat=il(MS,{tSrc:{value:null},uTexel:{value:new mt(1/n,1/s)},uThresh:{value:Ao.threshold}}),this.blurMat=il(SS,{tSrc:{value:null},uDir:{value:new mt}}),this.finalMat=il(wS,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:Ao.bloom},uWarm:{value:Ao.warm},uVig:{value:Ao.vignette},uSh:{value:new L(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new L},uHi:{value:new L(1.08,1,.86)}}),this.quad=new d0(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=.74):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=Ao.threshold)}setQuality(t){let e=t.ssao?0:t.samples;this.sceneRT.samples!==e&&(this.sceneRT.samples=e,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?Ao.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),o=Math.max(1,s*.25|0),a=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(o,a),this.bloomB.setSize(o,a),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let o=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=o}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var ed=document.getElementById("c"),fn=new fh({canvas:ed,antialias:!0,powerPreference:"high-performance"});fn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));fn.toneMapping=va;fn.toneMappingExposure=1.05;fn.outputColorSpace=nn;fn.shadowMap.enabled=!0;fn.shadowMap.type=vc;fn.shadowMap.autoUpdate=!1;Ug(fn);var Pr=new p0(fn),D1="gh-extract-settings",xi={sens:1,vol:.6};try{Object.assign(xi,JSON.parse(localStorage.getItem(D1)||"{}"))}catch{}var Ot={renderer:fn,post:Pr,settings:xi,profile:Gm(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){ol(),Ot.raid&&Ot.raid.setLights(Ja(xi).lights)},saveSettings(){Ff(xi.vol),h0(xi.vol);try{localStorage.setItem(D1,JSON.stringify(xi))}catch{}}};Ff(xi.vol);h0(xi.vol);Ot.hud=new Xh(document.getElementById("hud"));Ot.screens=new qh(Ot);wm(ed);function N1(){let i=vh(20261213),t=Bh(i,fn);zh(t.scene,t.anchors,4).update(92/2,92/2);let e=new sn(55,innerWidth/innerHeight,.1,200);Ot.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},ol()}function ol(){let i=Ja(xi);fn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),Pr.setQuality(i),fn.setSize(innerWidth,innerHeight,!1),Pr.setSize(innerWidth,innerHeight);let t=fn.getPixelRatio();for(let e of[Ot.raid?.objs.refl,Ot.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[Ot.raid?.camera,Ot.raid?.vmCam,Ot.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",ol);var Ro=document.getElementById("loading");Ot.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Ot.menu||N1(),Ot.screens.tab=Ot.screens.tab||"stash",Ot.screens.show("hideout"),Kf(Ot.selectedMap||"solstice"),Eo("hideout"),Ss(!1)};Ot.startRaid=()=>{kf(),nl(Ot.selectedMap,"calm"),Ss(!1),zi(Ot.profile),Ot.screens.hide(),Ro.classList.remove("hidden"),Ro.style.opacity=1,document.getElementById("ltxt").textContent=Ot.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u5E55\u7F51":"\u6B63\u5728\u6F5C\u5165\u5965\u745E\u83B2\u9152\u5E97",setTimeout(()=>{Pr.setTheme(Ot.selectedMap),Ot.raid=new f0(Ot,Ot.selectedMap),ol();let i=Ot.raid,t=fn.getRenderTarget();try{xi.post!==!1&&fn.setRenderTarget(Pr.sceneRT),fn.compile(i.scene,i.camera),fn.compile(i.vmx.scene,i.vmx.cam)}finally{fn.setRenderTarget(t)}Ro.style.opacity=0,setTimeout(()=>Ro.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Ot.screens.mode=null,Ju(),rl=0},60)};Ot.openLoot=i=>{!Ot.raid||Ot.raid.ended||(Ot.raid.loot=i,Ot.screens.show("loot",i),Ss(!0),ju())};Ot.closeLoot=()=>{Ot.raid&&(Ot.raid.closeLoot(),Ot.screens.hide(),Ss(!1),nd())};Ot.refreshLoot=()=>{Ot.screens.mode==="loot"&&Ot.screens.refresh()};Ot.lootProgress=i=>{Ot.screens.mode==="loot"&&Ot.screens.lootProgress(i)};Ot.resume=()=>{Ot.screens.hide(),Ss(!1),nd()};var Ir=document.createElement("div");Ir.id="click-hint";Ir.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";Ir.className="hidden";document.body.appendChild(Ir);var al=!1;function nd(){rl=-.6,Ju().then(i=>{!i&&Ot.raid&&!Ot.screens.mode&&(al=!0,Ir.classList.remove("hidden"))})}ed.addEventListener("mousedown",()=>{al&&Ot.raid&&!Ot.screens.mode&&nd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(al=!1,Ir.classList.add("hidden"))});Ot.endRaid=i=>{al=!1,Ir.classList.add("hidden");let t=Ot.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[...Bi(e),e.secure];i.items=[];for(let r of s)for(let o of r.items)o.item.key&&!o.item.hidden&&i.items.push(o.item.key);if(i.items.sort((r,o)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,Rn(e.backpack),e.secure].filter(Boolean))for(let o of[...r.items])Lt[o.item.key].type==="loot"&&(delete o.item.hidden,pe(t.stash,o.item)&&(pi(r,o.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=fo.map(o=>e[o]).filter(Boolean).reduce((o,a)=>o+Ti(a),0)+Bi(e).reduce((o,a)=>o+xs(a),0),i.saved=xs(e.secure),i.items=e.secure.items.map(o=>o.item.key);let r=e.secure;t.loadout=nf(),t.loadout.secure=r}for(let r of[...Bi(t.loadout),t.loadout.secure])for(let o of r.items)delete o.item.hidden;zi(t),ju(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Ot.screens.show("result",i),Eo("hideout"),Ss(i.result!=="extract"),Ot.raid&&(Ot.raid.dispose(),Ot.raid=null)},i.result==="dead"?1400:300)};Sm(i=>{Ot.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Ot.closeLoot())});var m0=performance.now(),rl=0,I1=!1,id=document.createElement("div");id.id="fps";document.body.appendChild(id);var td=0,g0=0,x0=0;function k1(i){requestAnimationFrame(k1);let t=Math.min(.05,(i-m0)/1e3);td++,g0+=i-m0,x0=Math.max(x0,i-m0),m0=i,g0>500&&(id.textContent=xi.fps?`${Math.round(td*1e3/g0)} FPS \xB7 \u6700\u6162 ${x0.toFixed(0)} ms`:"",td=g0=x0=0);let e=Ot.raid;if(e&&!e.ended){let n=Ot.screens.mode;!Ee.locked&&!n&&!al?(rl+=t,rl>.3&&Ot.screens.show("pause")):Ee.locked&&(rl=0);let s=Ot.screens.mode==="pause"||!Ee.locked&&!Ot.screens.mode,r=s||Ot.screens.mode==="loot";r!==I1&&(I1=r,Ss(r)),s||e.update(t,Ee.locked&&!Ot.screens.mode),Pr.render(e,xi.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),Pr.render(e,xi.post!==!1);else if(Ot.menu){let n=Ot.menu;n.t+=t*.04;let s=n.map.rooms[0],r=s.cx*2,o=s.cy*2;n.cam.position.set(r+Math.sin(n.t)*1.1,1.78,o+10+Math.cos(n.t)*1.4),n.cam.lookAt(r,3.8,o-9),n.cam.updateMatrixWorld(),n.refl.render(fn,n.scene,n.cam),fn.render(n.scene,n.cam)}Tm()}var L1=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=L1[Math.floor(Math.random()*L1.length)];var sl=0,AS=document.querySelector("#lbar b"),RS=document.getElementById("lpct"),CS=setInterval(()=>{sl=Math.min(100,sl+9+Math.random()*14),AS.style.transform=`scaleX(${sl/100})`,RS.textContent=Math.round(sl)+"%",sl>=100&&(clearInterval(CS),PS())},70);function PS(){ol(),N1(),Ro.style.opacity=0,setTimeout(()=>Ro.classList.add("hidden"),350),Ot.toHideout(),addEventListener("pointerdown",()=>{kf(),Jf(),nl(Ot.selectedMap||"solstice","hideout")},{once:!0})}requestAnimationFrame(k1);window.__app=Ot;Ot.input={mouse:Ee,keys:di,pressed:Hn};Ot.music=u0;})();
