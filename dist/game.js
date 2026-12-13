(()=>{var Xf=0,fu=1,qf=2;var zo=1,Hl=2,Ur=3,vs=0,_n=1,un=2,qs=0,_s=1,ri=2,pu=3,mu=4,Gl=5;var $s=100,$f=101,Yf=102,Zf=103,Kf=104,Vl=200,Jf=201,Wl=202,jf=203,gu=204,xu=205,Qf=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,rl=0,ol=1,al=2,br=3,ll=4,cl=5,hl=6,ul=7,Ho=0,l0=1,c0=2,Fi=0,yu=1,vu=2,_u=3,Go=4,bu=5,Mu=6,Su=7,tu="attached",h0="detached",wu=300,Ys=301,Zs=302,Xl=303,ql=304,ps=1e3,Pn=1001,dl=1002,yn=1003,u0=1004;var Vo=1005;var vn=1006,$l=1007;var pi=1008;var Dn=1009,Eu=1010,Tu=1011,kr=1012,Yl=1013,Ai=1014,oi=1015,bn=1016,Zl=1017,Kl=1018,Ks=1020,Au=35902,Ru=35899,Cu=1021,Pu=1022,Zn=1023,Zi=1026,ji=1027,Jl=1028,jl=1029,bs=1030,Ql=1031;var tc=1033,Wo=33776,Xo=33777,qo=33778,$o=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,Yo=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,yc=37815,vc=37816,_c=37817,bc=37818,Mc=37819,Sc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,Zo=36285,Pc=36286;var co=2300,fl=2301,il=2302,eu=2303,nu=2400,iu=2401,su=2402;var d0=3200;var Ko=0,f0=1,Ri="",Je="srgb",ho="srgb-linear",uo="linear",Le="srgb";var sl=7680;var p0=519,m0=512,g0=513,x0=514,Iu=515,y0=516,v0=517,Lu=518,Du=519,_0=35044;var Nu="300 es",di=2e3,Mr=2001;function Km(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=fo("canvas");return i.style.display="block",i}var af={},Sr=null;function Fu(...i){let t="THREE."+i.shift();Sr?Sr("log",t,...i):console.log(t,...i)}function M0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=M0(i);let t="THREE."+i.shift();if(Sr)Sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=M0(i);let t="THREE."+i.shift();if(Sr)Sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oo(...i){let t=i.join(" ");t in af||(af[t]=!0,qt(...i))}function S0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var w0={[rl]:rl,[al]:hl,[ll]:ll,[br]:cl,[ol]:ol,[hl]:al,[ul]:ul,[cl]:br},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ah=Math.PI/180,pl=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function jm(i,t){return(i%t+t)%t}function Rh(i,t,e){return(1-e)*i+e*t}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(i,t){if(t.constructor===Float32Array)return i;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tg(i,t){if(t.constructor===Float32Array)return i;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var ut=Gu,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],d=r[o+2],x=r[o+3];if(u!==x||l!==p||c!==f||h!==d){let g=l*p+c*f+h*d+u*x;g<0&&(p=-p,f=-f,d=-d,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,a=Math.sin(a*y)/_,l=l*m+p*a,c=c*m+f*a,h=h*m+d*a,u=u*m+x*a}else{l=l*m+p*a,c=c*m+f*a,h=h*m+d*a,u=u*m+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-a*f,t[e+2]=c*d+h*f+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var I=Vu,Ch=new I,lf=new wn,Wu=class Wu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],M=s[5],b=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*g+a*_+l*M,r[6]=o*m+a*v+l*b,r[1]=c*x+h*y+u*w,r[4]=c*g+h*_+u*M,r[7]=c*m+h*v+u*b,r[2]=p*x+f*y+d*w,r[5]=p*g+f*_+d*M,r[8]=p*m+f*v+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=e*u+n*p+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var ee=Wu,Ph=new ee,cf=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let i={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ho]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var ve=eg();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=fo("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ih(s[o].image)):r.push(Ih(s[o]))}else r=Ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var ig=0,Lh=new I,zn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=vn,o=pi,a=Zn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Js(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=wu;zn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,w=(m+1)/2,M=(h+p)/4,b=(u+x)/4,S=(d+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=b/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(u-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var Te=Xu,gl=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,f,d,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,p,f,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,x=c*u;e[0]=p+x*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=d*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sg,t,rg)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ls.crossVectors(n,ti),ls.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ls.crossVectors(n,ti)),ls.normalize(),Ia.crossVectors(ti,ls),s[0]=ls.x,s[4]=Ia.x,s[8]=ti.x,s[1]=ls.y,s[5]=Ia.y,s[9]=ti.y,s[2]=ls.z,s[6]=Ia.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],M=s[0],b=s[4],S=s[8],C=s[12],R=s[1],L=s[5],F=s[9],z=s[13],D=s[2],V=s[6],j=s[10],A=s[14],W=s[3],N=s[7],q=s[11],Q=s[15];return r[0]=o*M+a*R+l*D+c*W,r[4]=o*b+a*L+l*V+c*N,r[8]=o*S+a*F+l*j+c*q,r[12]=o*C+a*z+l*A+c*Q,r[1]=h*M+u*R+p*D+f*W,r[5]=h*b+u*L+p*V+f*N,r[9]=h*S+u*F+p*j+f*q,r[13]=h*C+u*z+p*A+f*Q,r[2]=d*M+x*R+g*D+m*W,r[6]=d*b+x*L+g*V+m*N,r[10]=d*S+x*F+g*j+m*q,r[14]=d*C+x*z+g*A+m*Q,r[3]=y*M+_*R+v*D+w*W,r[7]=y*b+_*L+v*V+w*N,r[11]=y*S+_*F+v*j+w*q,r[15]=y*C+_*z+v*A+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*p,_=a*f-c*u,v=a*p-l*u,w=o*f-c*h,M=o*p-l*h,b=o*u-a*h;return e*(x*y-g*_+m*v)-n*(d*y-g*w+m*M)+s*(d*_-x*w+m*b)-r*(d*v-x*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,_=e*l-s*o,v=e*c-r*o,w=n*l-s*a,M=n*c-r*a,b=s*c-r*l,S=h*x-u*d,C=h*g-p*d,R=h*m-f*d,L=u*g-p*x,F=u*m-f*x,z=p*m-f*g,D=y*z-_*F+v*L+w*R-M*C+b*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(a*z-l*F+c*L)*V,t[1]=(s*F-n*z-r*L)*V,t[2]=(x*b-g*M+m*w)*V,t[3]=(p*M-u*b-f*w)*V,t[4]=(l*R-o*z-c*C)*V,t[5]=(e*z-s*R+r*C)*V,t[6]=(g*v-d*b-m*_)*V,t[7]=(h*b-p*v+f*_)*V,t[8]=(o*F-a*R+c*S)*V,t[9]=(n*R-e*F-r*S)*V,t[10]=(d*M-x*v+m*y)*V,t[11]=(u*v-h*M-f*y)*V,t[12]=(a*C-o*L-l*S)*V,t[13]=(e*L-n*C+s*S)*V,t[14]=(x*_-d*w-g*y)*V,t[15]=(h*w-u*_+p*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,x=o*h,g=o*u,m=a*u,y=l*c,_=l*h,v=l*u,w=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+v)*w,s[2]=(d-_)*w,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(p+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+_)*b,s[9]=(g-y)*b,s[10]=(1-(p+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let c=1/o,h=1/a,u=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===di)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===di)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mr)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zl.prototype.isMatrix4=!0;var Zt=zl,ar=new I,_i=new Zt,sg=new I(0,0,0),rg=new I(1,1,1),ls=new I,Ia=new I,ti=new I,uf=new Zt,df=new wn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},og=0,ff=new I,lr=new wn,Vi=new Zt,La=new I,jr=new I,ag=new I,lg=new wn,pf=new I(1,0,0),mf=new I(0,1,0),gf=new I(0,0,1),xf={type:"added"},cg={type:"removed"},cr={type:"childadded",child:null},Dh={type:"childremoved",child:null},Xe=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new In,n=new wn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ee}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(jr,La,this.up):Vi.lookAt(La,jr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Vi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),cr.child=t,this.dispatchEvent(cr),cr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cg),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new I(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=jm(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nh(o,r,t+1/3),this.g=Nh(o,r,t),this.b=Nh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=T0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.workingToColorSpace(Cn.copy(this),t),Math.round(fe(Cn.r*255,0,255))*65536+Math.round(fe(Cn.g*255,0,255))*256+Math.round(fe(Cn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Je){ve.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Da);let n=Rh(cs.h,Da.h,e),s=Rh(cs.s,Da.s,e),r=Rh(cs.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Bt;Bt.NAMES=T0;var go=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fi=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new I,Wi=new I,Fh=new I,Xi=new I,hr=new I,ur=new I,yf=new I,Uh=new I,kh=new I,Oh=new I,Bh=new Te,zh=new Te,Hh=new Te,fs=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),Wi.subVectors(n,e),Fh.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(Wi),l=bi.dot(Fh),c=Wi.dot(Wi),h=Wi.dot(Fh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bh.setScalar(0),zh.setScalar(0),Hh.setScalar(0),Bh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,n),Hh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),Wi.subVectors(t,e),bi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),bi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Uh.subVectors(t,n);let l=hr.dot(Uh),c=ur.dot(Uh);if(l<=0&&c<=0)return e.copy(n);kh.subVectors(t,s);let h=hr.dot(kh),u=ur.dot(kh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(hr,o);Oh.subVectors(t,r);let f=hr.dot(Oh),d=ur.dot(Oh);if(d>=0&&f<=d)return e.copy(r);let x=f*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ur,a);let g=h*d-f*u;if(g<=0&&u-h>=0&&f-d>=0)return yf.subVectors(r,s),a=(u-h)/(u-h+(f-d)),e.copy(s).addScaledVector(yf,a);let m=1/(g+x+p);return o=x*m,a=p*m,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),Fa.subVectors(this.max,Qr),dr.subVectors(t.a,Qr),fr.subVectors(t.b,Qr),pr.subVectors(t.c,Qr),hs.subVectors(fr,dr),us.subVectors(pr,fr),Ls.subVectors(dr,pr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ls.z,Ls.y,hs.z,0,-hs.x,us.z,0,-us.x,Ls.z,0,-Ls.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ls.y,Ls.x,0];return!Gh(e,dr,fr,pr,Fa)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,dr,fr,pr,Fa))?!1:(Ua.crossVectors(hs,us),e=[Ua.x,Ua.y,Ua.z],Gh(e,dr,fr,pr,Fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new I,new I,new I,new I,new I,new I,new I,new I],Mi=new I,Na=new Ln,dr=new I,fr=new I,pr=new I,hs=new I,us=new I,Ls=new I,Qr=new I,Fa=new I,Ua=new I,Ds=new I;function Gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rn=new I,ka=new ut,ug=0,Re=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_0,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tg(t,this.array)}};var xo=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yo=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},dg=new Ln,to=new I,Vh=new I,Si=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Vh)),this.expandByPoint(to.copy(t.center).sub(Vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fg=0,ui=new Zt,Wh=new Xe,mr=new I,ei=new Ln,eo=new Ln,xn=new I,Ve=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?yo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ei.min,eo.min),ei.expandByPoint(xn),xn.addVectors(ei.max,eo.max),ei.expandByPoint(xn)):(ei.expandByPoint(eo.min),ei.expandByPoint(eo.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),xn.add(mr)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new I,l[C]=new I;let h=new I,u=new I,p=new I,f=new ut,d=new ut,x=new ut,g=new I,m=new I;function y(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),p.sub(h),d.sub(f),x.sub(f);let F=1/(d.x*x.y-x.x*d.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(F),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(F),a[C].add(g),a[R].add(g),a[L].add(g),l[C].add(m),l[R].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,R=_.length;C<R;++C){let L=_[C],F=L.start,z=L.count;for(let D=F,V=F+z;D<V;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new I,w=new I,M=new I,b=new I;function S(C){M.fromBufferAttribute(s,C),b.copy(M);let R=a[C];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),w.crossVectors(b,R);let F=w.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)p[d++]=c[f++]}return new Re(p,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new I,pg=new I,mg=new ee,ni=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xh.subVectors(n,e).cross(pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mg.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gg=0,Ni=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=_s,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new I,qh=new I,Oa=new I,Ba=new I,Ar=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qh.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oa),a=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qh).addScaledVector(Oa,p),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,d=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,_=n.z-o.z,v=Math.abs(l),w=Math.abs(c),M=Math.abs(h),b,S,C,R,L,F,z,D,V,j,A,W;if(v>=w&&v>=M?(C=l,F=u,V=d,W=m,l>=0?(b=c,S=h,R=p,L=f,z=x,D=g,j=y,A=_):(b=h,S=c,R=f,L=p,z=g,D=x,j=_,A=y)):w>=M?(C=c,F=p,V=x,W=y,c>=0?(b=h,S=l,R=f,L=u,z=g,D=d,j=_,A=m):(b=l,S=h,R=u,L=f,z=d,D=g,j=m,A=_)):(C=h,F=f,V=g,W=_,h>=0?(b=l,S=c,R=u,L=p,z=d,D=x,j=m,A=y):(b=c,S=l,R=p,L=u,z=x,D=d,j=y,A=m)),C===0)return null;let N=b/C,q=S/C,Q=1/C,ht=R-N*F,G=L-q*F,k=z-N*V,Z=D-q*V,tt=j-N*W,ct=A-q*W,nt=tt*Z-ct*k,pt=ht*ct-G*tt,re=k*G-Z*ht;if(s){if(nt<0||pt<0||re<0)return null}else if((nt<0||pt<0||re<0)&&(nt>0||pt>0||re>0))return null;let Nt=nt+pt+re;if(Nt===0)return null;let oe=Q*(nt*F+pt*V+re*W);return(Nt>0?oe<0:oe>0)?null:this.at(oe/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new Zt,Ns=new Ar,za=new Si,_f=new I,Ha=new I,Ga=new I,Va=new I,$h=new I,Wa=new I,bf=new I,Xa=new I,$t=class extends Xe{constructor(t=new Ve,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($h.fromBufferAttribute(u,t),o?Wa.addScaledVector($h,h):Wa.addScaledVector($h.sub(e),h))}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(za.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(za,_f)===null||Ns.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let M=a.getX(v),b=a.getX(v+1),S=a.getX(v+2);s=qa(this,m,t,n,c,h,u,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=d,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=qa(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let M=v,b=v+1,S=v+2;s=qa(this,m,t,n,c,h,u,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=d,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=qa(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xg(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vs,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ha),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Va);let h=xg(i,t,e,n,Ha,Ga,Va,bf);if(h){let u=new I;fs.getBarycoord(bf,Ha,Ga,Va,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new ut)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new I,materialIndex:0};fs.getNormal(Ha,Ga,Va,p.normal),h.face=p,h.barycoord=u}return h}var no=new Te,Mf=new Te,Sf=new Te,yg=new Te,wf=new Zt,$a=new I,Yh=new Si,Ef=new Zt,Zh=new Ar,vo=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tu,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$a),this.boundingSphere.expandByPoint($a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yh.copy(this.boundingSphere),Yh.applyMatrix4(s),t.ray.intersectsSphere(Yh)!==!1&&(Ef.copy(s).invert(),Zh.copy(t.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===h0?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,t),Sf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(no.copy(e),e.set(0,0,0,0)):(no.set(e.x,e.y,e.z,1),e.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Sf.getComponent(r);if(o!==0){let a=Mf.getComponent(r);wf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(yg.copy(no).applyMatrix4(wf),o)}}return e.isVector4&&(e.w=no.w),e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=yn,h=yn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Zt,vg=new Zt,_o=class i{constructor(t=[],e=[]){this.uuid=Js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:vg;Tf.multiplyMatrices(a,e[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Cr(e,t,t,Zn,oi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(qt("Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Pr=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Zt,Af=new Zt,Ya=[],Rf=new Ln,_g=new Zt,io=new $t,so=new Si,$n=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Rf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),so.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Af.multiplyMatrices(n,gr),io.matrixWorld=Af,io.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Jl,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new Si,bg=new ut(.5,.5),Za=new I,ms=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-d,w-y).normalize(),s[1].setComponents(c+o,f+h,m+d,w+y).normalize(),s[2].setComponents(c+a,f+u,m+x,w+_).normalize(),s[3].setComponents(c-a,f-u,m-x,w-_).normalize(),n)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,f-p,m-g,w-v).normalize();else if(s[4].setComponents(c-l,f-p,m-g,w-v).normalize(),e===di)s[5].setComponents(c+l,f+p,m+g,w+v).normalize();else if(e===Mr)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=bg.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new Zt,yl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vl=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new Zt,ru=new Ar,Ka=new Si,Ja=new I,bo=class extends Xe{constructor(t=new Ve,e=new vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Pf.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=p,x=f;d<x;d++){let g=c.getX(d);Ja.fromBufferAttribute(u,g),If(Ja,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=p,x=f;d<x;d++)Ja.fromBufferAttribute(u,d),If(Ja,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(i,t,e,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<e){let l=new I;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mo=class extends zn{constructor(t=[],e=Ys,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends zn{constructor(t,e,n=Ai,s,r,o,a=yn,l=yn,c,h=Zi,u=1){if(h!==Zi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},So=class extends wi{constructor(t,e=Ai,n=Ys,s,r,o=yn,a=yn,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function d(x,g,m,y,_,v,w,M,b,S,C){let R=v/b,L=w/S,F=v/2,z=w/2,D=M/2,V=b+1,j=S+1,A=0,W=0,N=new I;for(let q=0;q<j;q++){let Q=q*L-z;for(let ht=0;ht<V;ht++){let G=ht*R-F;N[x]=G*y,N[g]=Q*_,N[m]=D,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[m]=M>0?1:-1,h.push(N.x,N.y,N.z),u.push(ht/b),u.push(1-q/S),A+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<b;Q++){let ht=p+Q+V*q,G=p+Q+V*(q+1),k=p+(Q+1)+V*(q+1),Z=p+(Q+1)+V*q;l.push(ht,G,Z),l.push(G,k,Z),W+=6}a.addGroup(f,W,C),f+=W,p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ks=class i extends Ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,d=n*2+r,x=s+1,g=new I,m=new I;for(let y=0;y<=d;y++){let _=0,v=0,w=0,M=0;if(y<=n){let C=y/n,R=C*Math.PI/2;v=-h-t*Math.cos(R),w=t*Math.sin(R),M=-t*Math.cos(R),_=C*u}else if(y<=n+r){let C=(y-n)/r;v=-h+C*e,w=t,M=0,_=u+C*p}else{let C=(y-n-r)/n,R=C*Math.PI/2;v=h+t*Math.sin(R),w=t*Math.cos(R),M=t*Math.sin(R),_=u+p+C*u}let b=Math.max(0,Math.min(1,_/f)),S=0;y===0?S=.5/s:y===d&&(S=-.5/s);for(let C=0;C<=s;C++){let R=C/s,L=R*Math.PI*2,F=Math.sin(L),z=Math.cos(L);m.x=-w*z,m.y=v,m.z=w*F,a.push(m.x,m.y,m.z),g.set(-w*z,M,w*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,b)}if(y>0){let C=(y-1)*x;for(let R=0;R<s;R++){let L=C+R,F=C+R+1,z=y*x+R,D=y*x+R+1;o.push(L,F,z),o.push(F,D,z)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Os=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function y(){let v=new I,w=new I,M=0,b=(e-t)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,L=R*(e-t)+t;for(let F=0;F<=s;F++){let z=F/s,D=z*l+a,V=Math.sin(D),j=Math.cos(D);w.x=L*V,w.y=-R*n+g,w.z=L*j,u.push(w.x,w.y,w.z),v.set(V,b,j).normalize(),p.push(v.x,v.y,v.z),f.push(z,1-R),C.push(d++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],L=x[C+1][S],F=x[C+1][S+1],z=x[C][S+1];(t>0||C!==0)&&(h.push(R,L,z),M+=3),(e>0||C!==r-1)&&(h.push(L,F,z),M+=3)}c.addGroup(m,M,0),m+=M}function _(v){let w=d,M=new ut,b=new I,S=0,C=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*R,0),p.push(0,R,0),f.push(.5,.5),d++;let L=d;for(let F=0;F<=s;F++){let D=F/s*l+a,V=Math.cos(D),j=Math.sin(D);b.x=C*j,b.y=g*R,b.z=C*V,u.push(b.x,b.y,b.z),p.push(0,R,0),M.x=V*.5+.5,M.y=j*.5*R+.5,f.push(M.x,M.y),d++}for(let F=0;F<s;F++){let z=w+F,D=L+F;v===!0?h.push(D,D+1,z):h.push(D+1,D,z),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _l=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new I,v=new I,w=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],v),f(e[M+2],w),l(_,v,w,y)}function l(y,_,v,w){let M=w+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let C=y.clone().lerp(v,S/M),R=_.clone().lerp(v,S/M),L=M-S;for(let F=0;F<=L;F++)F===0&&S===M?b[S][F]=C:b[S][F]=C.clone().lerp(R,F/L)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let R=Math.floor(C/2);C%2===0?(p(b[S][R+1]),p(b[S+1][R]),p(b[S][R])):(p(b[S][R+1]),p(b[S+1][R+1]),p(b[S+1][R]))}}function c(y){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(v,1-w)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],M=Math.max(_,v,w),b=Math.min(_,v,w);M>.9&&b<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function d(){let y=new I,_=new I,v=new I,w=new I,M=new ut,b=new ut,S=new ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),M.set(o[R+0],o[R+1]),b.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(y).add(_).add(v).divideScalar(3);let L=g(w);x(M,R+0,y,L),x(b,R+2,_,L),x(S,R+4,v,L)}}function x(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Zt;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bl=class extends Ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lf=new I,Df=new I,Kh=new ku,Jh=new ku,jh=new ku,Lr=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),Kh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,x,g),Jh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,x,g),jh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),jh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Kh.calc(l),Jh.calc(l),jh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mg(i,t){let e=1-i;return e*e*t}function Sg(i,t){return 2*(1-i)*i*t}function wg(i,t){return i*i*t}function ao(i,t,e,n){return Mg(i,t)+Sg(i,e)+wg(i,n)}function Eg(i,t){let e=1-i;return e*e*e*t}function Tg(i,t){let e=1-i;return 3*e*e*i*t}function Ag(i,t){return 3*(1-i)*i*i*t}function Rg(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Eg(i,t)+Tg(i,e)+Ag(i,n)+Rg(i,s)}var Eo=class extends ii{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends ii{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends ii{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends ii{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends ii{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends ii{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,l.x,c.x,h.x,u.x),Nf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Lr,CubicBezierCurve:Eo,CubicBezierCurve3:Ml,EllipseCurve:Ir,LineCurve:To,LineCurve3:Sl,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Ro,SplineCurve:Co}),El=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bs=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new To(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ao(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zs=class extends Bs{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bs().fromJSON(s))}return this}};function Cg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=A0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ng(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let p=e;p<s;p+=e){let f=i[p],d=i[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Po(r,o,e,a,l,c,0),o}function A0(i,t,e,n,s){let r;if(s===Xg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ff(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ff(o/n|0,i[o],i[o+1],r);return r&&Dr(r,r.next)&&(Lo(r),r=r.next),r}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Po(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ig(i,n,s,r):Pg(i)){t.push(l.i,i.i,c.i),Lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lg(Hs(i),t),Po(i,t,e,n,s,r,2)):o===2&&Dg(i,t,e,n,s,r):Po(Hs(i),t,e,n,s,r,1);break}}}function Pg(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&ro(s,a,r,l,o,c,d.x,d.y)&&Qe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Ig(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),x=Math.max(a,l,c),g=Math.max(h,u,p),m=ou(f,d,t,e,n),y=ou(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==o&&ro(a,h,l,u,c,p,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&ro(a,h,l,u,c,p,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==o&&ro(a,h,l,u,c,p,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&ro(a,h,l,u,c,p,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&C0(n,e,e.next,s)&&Io(n,s)&&Io(s,n)&&(t.push(n.i,e.i,s.i),Lo(e),Lo(e.next),e=i=s),e=e.next}while(e!==i);return Hs(e)}function Dg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gg(o,a)){let l=P0(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Po(o,t,e,n,s,r,0),Po(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ng(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=A0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)e=Ug(s[r],e);return e}function Fg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ug(i,t){let e=kg(i,t);if(!e)return t;let n=P0(e,i);return Hs(n,n.next),Hs(e,e.next)}function kg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&R0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Io(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Og(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Og(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Bg(i,t,e,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function R0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&R0(i,t,e,n,s,r,o,a)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vg(i,t)&&(Io(i,t)&&Io(t,i)&&Wg(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Dr(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function C0(i,t,e,n){let s=Qa(Qe(i,t,e)),r=Qa(Qe(i,t,n)),o=Qa(Qe(e,n,i)),a=Qa(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&ja(i,e,t)||r===0&&ja(i,n,t)||o===0&&ja(e,i,n)||a===0&&ja(e,t,n))}function ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qa(i){return i>0?1:i<0?-1:0}function Vg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&C0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Io(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function P0(i,t){let e=au(i.i,i.x,i.y),n=au(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=au(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lu=class{static triangulate(t,e,n=2){return Cg(t,e,n)}},Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uf(t),kf(n,t);let o=t.length;e.forEach(Uf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kf(n,e[l]);let a=lu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nr=class i extends Ve{constructor(t=new zs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:qg,_,v=!1,w,M,b,S;if(m){_=m.getSpacedPoints(h),v=!0,p=!1;let at=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,at),M=new I,b=new I,S=new I}p||(g=0,f=0,d=0,x=0);let C=a.extractPoints(c),R=C.shape,L=C.holes;if(!Us.isClockWise(R)){R=R.reverse();for(let at=0,xt=L.length;at<xt;at++){let mt=L[at];Us.isClockWise(mt)&&(L[at]=mt.reverse())}}function z(at){let mt=10000000000000001e-36,Pt=at[0];for(let Tt=1;Tt<=at.length;Tt++){let se=Tt%at.length,Ht=at[se],pe=Ht.x-Pt.x,ge=Ht.y-Pt.y,Ee=pe*pe+ge*ge,B=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Pt.x),Math.abs(Pt.y)),nn=mt*B*B;if(Ee<=nn){at.splice(se,1),Tt--;continue}Pt=Ht}}z(R),L.forEach(z);let D=L.length,V=R;for(let at=0;at<D;at++){let xt=L[at];R=R.concat(xt)}function j(at,xt,mt){return xt||Qt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(xt,mt)}let A=R.length;function W(at,xt,mt){let Pt,Tt,se,Ht=at.x-xt.x,pe=at.y-xt.y,ge=mt.x-at.x,Ee=mt.y-at.y,B=Ht*Ht+pe*pe,nn=Ht*Ee-pe*ge;if(Math.abs(nn)>Number.EPSILON){let de=Math.sqrt(B),Oe=Math.sqrt(ge*ge+Ee*Ee),St=xt.x-pe/de,tn=xt.y+Ht/de,Xt=mt.x-Ee/Oe,te=mt.y+ge/Oe,P=((Xt-St)*Ee-(te-tn)*ge)/(Ht*Ee-pe*ge);Pt=St+Ht*P-at.x,Tt=tn+pe*P-at.y;let E=Pt*Pt+Tt*Tt;if(E<=2)return new ut(Pt,Tt);se=Math.sqrt(E/2)}else{let de=!1;Ht>Number.EPSILON?ge>Number.EPSILON&&(de=!0):Ht<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(pe)===Math.sign(Ee)&&(de=!0),de?(Pt=-pe,Tt=Ht,se=Math.sqrt(B)):(Pt=Ht,Tt=pe,se=Math.sqrt(B/2))}return new ut(Pt/se,Tt/se)}let N=[];for(let at=0,xt=V.length,mt=xt-1,Pt=at+1;at<xt;at++,mt++,Pt++)mt===xt&&(mt=0),Pt===xt&&(Pt=0),N[at]=W(V[at],V[mt],V[Pt]);let q=[],Q,ht=N.concat();for(let at=0,xt=D;at<xt;at++){let mt=L[at];Q=[];for(let Pt=0,Tt=mt.length,se=Tt-1,Ht=Pt+1;Pt<Tt;Pt++,se++,Ht++)se===Tt&&(se=0),Ht===Tt&&(Ht=0),Q[Pt]=W(mt[Pt],mt[se],mt[Ht]);q.push(Q),ht=ht.concat(Q)}let G;if(g===0)G=Us.triangulateShape(V,L);else{let at=[],xt=[];for(let mt=0;mt<g;mt++){let Pt=mt/g,Tt=f*Math.cos(Pt*Math.PI/2),se=d*Math.sin(Pt*Math.PI/2)+x;for(let Ht=0,pe=V.length;Ht<pe;Ht++){let ge=j(V[Ht],N[Ht],se);pt(ge.x,ge.y,-Tt),Pt===0&&at.push(ge)}for(let Ht=0,pe=D;Ht<pe;Ht++){let ge=L[Ht];Q=q[Ht];let Ee=[];for(let B=0,nn=ge.length;B<nn;B++){let de=j(ge[B],Q[B],se);pt(de.x,de.y,-Tt),Pt===0&&Ee.push(de)}Pt===0&&xt.push(Ee)}}G=Us.triangulateShape(at,xt)}let k=G.length,Z=d+x;for(let at=0;at<A;at++){let xt=p?j(R[at],ht[at],Z):R[at];v?(b.copy(w.normals[0]).multiplyScalar(xt.x),M.copy(w.binormals[0]).multiplyScalar(xt.y),S.copy(_[0]).add(b).add(M),pt(S.x,S.y,S.z)):pt(xt.x,xt.y,0)}for(let at=1;at<=h;at++)for(let xt=0;xt<A;xt++){let mt=p?j(R[xt],ht[xt],Z):R[xt];v?(b.copy(w.normals[at]).multiplyScalar(mt.x),M.copy(w.binormals[at]).multiplyScalar(mt.y),S.copy(_[at]).add(b).add(M),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,u/h*at)}for(let at=g-1;at>=0;at--){let xt=at/g,mt=f*Math.cos(xt*Math.PI/2),Pt=d*Math.sin(xt*Math.PI/2)+x;for(let Tt=0,se=V.length;Tt<se;Tt++){let Ht=j(V[Tt],N[Tt],Pt);pt(Ht.x,Ht.y,u+mt)}for(let Tt=0,se=L.length;Tt<se;Tt++){let Ht=L[Tt];Q=q[Tt];for(let pe=0,ge=Ht.length;pe<ge;pe++){let Ee=j(Ht[pe],Q[pe],Pt);v?pt(Ee.x,Ee.y+_[h-1].y,_[h-1].x+mt):pt(Ee.x,Ee.y,u+mt)}}}tt(),ct();function tt(){let at=s.length/3;if(p){let xt=0,mt=A*xt;for(let Pt=0;Pt<k;Pt++){let Tt=G[Pt];re(Tt[2]+mt,Tt[1]+mt,Tt[0]+mt)}xt=h+g*2,mt=A*xt;for(let Pt=0;Pt<k;Pt++){let Tt=G[Pt];re(Tt[0]+mt,Tt[1]+mt,Tt[2]+mt)}}else{for(let xt=0;xt<k;xt++){let mt=G[xt];re(mt[2],mt[1],mt[0])}for(let xt=0;xt<k;xt++){let mt=G[xt];re(mt[0]+A*h,mt[1]+A*h,mt[2]+A*h)}}n.addGroup(at,s.length/3-at,0)}function ct(){let at=s.length/3,xt=0;nt(V,xt),xt+=V.length;for(let mt=0,Pt=L.length;mt<Pt;mt++){let Tt=L[mt];nt(Tt,xt),xt+=Tt.length}n.addGroup(at,s.length/3-at,1)}function nt(at,xt){let mt=at.length;for(;--mt>=0;){let Pt=mt,Tt=mt-1;Tt<0&&(Tt=at.length-1);for(let se=0,Ht=h+g*2;se<Ht;se++){let pe=A*se,ge=A*(se+1),Ee=xt+Pt+pe,B=xt+Tt+pe,nn=xt+Tt+ge,de=xt+Pt+ge;Nt(Ee,B,nn,de)}}}function pt(at,xt,mt){l.push(at),l.push(xt),l.push(mt)}function re(at,xt,mt){oe(at),oe(xt),oe(mt);let Pt=s.length/3,Tt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);ue(Tt[0]),ue(Tt[1]),ue(Tt[2])}function Nt(at,xt,mt,Pt){oe(at),oe(xt),oe(Pt),oe(xt),oe(mt),oe(Pt);let Tt=s.length/3,se=y.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);ue(se[0]),ue(se[1]),ue(se[3]),ue(se[1]),ue(se[2]),ue(se[3])}function oe(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function ue(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wl[s.type]().fromJSON(s)),new i(n,t.options)}},qg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],d=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(p,1-d),new ut(x,1-m)]:[new ut(a,1-l),new ut(h,1-u),new ut(f,1-d),new ut(g,1-m)]}};function $g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gs=class i extends Ve{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,p=new ut,f=new I,d=new I,x=new I,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,d.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(d)}for(let y=0;y<=e;y++){let _=n+y*h*s,v=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*w,o.push(u.x,u.y,u.z),p.x=y/e,p.y=M/(t.length-1),a.push(p.x,p.y);let b=l[3*M+0]*v,S=l[3*M+1],C=l[3*M+0]*w;c.push(b,S,C)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,M=v+t.length,b=v+t.length+1,S=v+1;r.push(w,M,S),r.push(b,S,M)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Vs=class i extends _l{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qe=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*p-o;for(let _=0;_<c;_++){let v=_*u-r;d.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),M=y+1+c*m;f.push(_,v,M),f.push(v,w,M)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Do=class i extends Ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new I,d=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,h.push(d.x,d.y)}u+=p}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,w=y+n+2,M=y+1;a.push(_,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,p=new I,f=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=o+_*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=s+C*r;u.x=-M*Math.cos(R),u.y=w,u.z=M*Math.sin(R),d.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(C+b,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=h[m][y+1],v=h[m][y],w=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&f.push(_,v,M),(m!==n-1||l<Math.PI)&&f.push(v,w,M)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new I,f=new I,d=new I;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Fr=class i extends Ve{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new I,p=new I,f=new I,d=new I,x=new I,g=new I,m=new I;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;y(v,r,o,t,f),y(v+.01,r,o,t,d),g.subVectors(d,f),m.addVectors(d,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let w=0;w<=s;++w){let M=w/s*Math.PI*2,b=-e*Math.cos(M),S=e*Math.sin(M);u.x=f.x+(b*m.x+S*x.x),u.y=f.y+(b*m.y+S*x.y),u.z=f.z+(b*m.z+S*x.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(_/n),h.push(w/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;a.push(w,M,S),a.push(M,b,S)}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2));function y(_,v,w,M,b){let S=Math.cos(_),C=Math.sin(_),R=w/v*_,L=Math.cos(R);b.x=M*(2+L)*.5*S,b.y=M*(2+L)*C*.5,b.z=M*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},No=class i extends Ve{constructor(t=new Ro(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ut,h=new I,u=[],p=[],f=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){h=t.getPointAt(_/e,h);let v=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,S=Math.sin(b),C=-Math.cos(b);l.x=C*v.x+S*w.x,l.y=C*v.y+S*w.y,l.z=C*v.z+S*w.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;d.push(w,M,S),d.push(M,b,S)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Of(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Of(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var I0={clone:js,merge:Nn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-n;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*n-e;break;case su:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),x=d*d,g=x*d,m=-p*g+2*p*x-p*d,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*d+1,_=(-1-f)*g+(1.5+f)*x+.5*d,v=f*g-f*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[c+w]+_*o[l+w]+v*o[u+w];return r}},Pl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Il=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),x=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*d;return r}let p=a*2,f=t-1;for(let d=0;d!==a;++d){let x=o[c+d],g=o[l+d],m=f*p+d*2,y=u[m],_=u[m+1],v=t*p+d*2,w=h[v],M=h[v+1],b=jg(n,e,y,w,s);r[d]=L0(b,x,_,M,g)}return r}};function L0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=L0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Jg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),tl(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;tl(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;tl(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Jm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[p+d]||x!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=fl;var xs=class extends si{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=co;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="number";var Fl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends si{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=co;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new kl,Ol=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ki=class extends Ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qh=new Zt,Hf=new I,Gf=new I,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new I,nl=new wn,Li=new I,Oo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(el,nl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new I,Vf=new ut,Wf=new ut,je=class extends Oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Vf,Wf),e.subVectors(Wf,Vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ah*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends ko{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},Ji=class extends Ws{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ei=class extends Oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends ko{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Bo=class extends Ws{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var yr=-90,vr=1,Xs=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(yr,vr,t,e);s.layers=this.layers,this.add(s);let r=new je(yr,vr,t,e);r.layers=this.layers,this.add(r);let o=new je(yr,vr,t,e);o.layers=this.layers,this.add(o);let a=new je(yr,vr,t,e);a.layers=this.layers,this.add(a);let l=new je(yr,vr,t,e);l.layers=this.layers,this.add(l);let c=new je(yr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Bl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",Qg=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",tx="[^"+Bu.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",zu),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ox=["material","materials","bones","map"],uu=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=uu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ab=new Float32Array(1);var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var du=qu;function Hu(i,t,e,n){let s=ax(n);switch(e){case Cu:return i*t;case Jl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case Yo:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zo:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case Dn:case Eu:return{byteLength:1,components:1};case kr:case Tu:case bn:return{byteLength:2,components:1};case Zl:case Kl:return{byteLength:2,components:4};case Ai:case Yl:case oi:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ep(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,d)=>f.start-d.start);let p=0;for(let f=1;f<u.length;f++){let d=u[p],x=u[f];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,d=u.length;f<d;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,f1=`uniform sampler2D dfgLUT;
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS )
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
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform float backgroundBlurriness;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:yx,alphamap_pars_fragment:vx,alphatest_fragment:_x,alphatest_pars_fragment:bx,aomap_fragment:Mx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:Ex,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Nx,color_fragment:Fx,color_pars_fragment:Ux,color_pars_vertex:kx,color_vertex:Ox,common:Bx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Gx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:qx,envmap_fragment:$x,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Zx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:a1,envmap_vertex:Jx,fog_vertex:jx,fog_pars_vertex:Qx,fog_fragment:t1,fog_pars_fragment:e1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:l1,lights_toon_pars_fragment:c1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:d1,lights_physical_pars_fragment:f1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,lightprobes_pars_fragment:x1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:b1,map_fragment:M1,map_pars_fragment:S1,map_particle_fragment:w1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:A1,morphinstance_vertex:R1,morphcolor_vertex:C1,morphnormal_vertex:P1,morphtarget_pars_vertex:I1,morphtarget_vertex:L1,normal_fragment_begin:D1,normal_fragment_maps:N1,normal_pars_fragment:F1,normal_pars_vertex:U1,normal_vertex:k1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:G1,opaque_fragment:V1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:$1,dithering_pars_fragment:Y1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:K1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:yy,cube_vert:vy,cube_frag:_y,depth_vert:by,depth_frag:My,distance_vert:Sy,distance_frag:wy,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Fy,meshnormal_frag:Uy,meshphong_vert:ky,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:$y,sprite_frag:Yy},Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ki={basic:{uniforms:Nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Nn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Nn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Nn([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Nn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Nn([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Nn([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Nn([Rt.common,Rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Nn([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ki.physical={uniforms:Nn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ic={r:0,b:0,g:0},Zy=new Zt,np=new ee;np.set(-1,0,0,0,1,0,0,0,1);function Ky(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,u=0,p=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function d(y){let _=!1,v=f(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let v=f(_);v&&v.isCubeTexture?(c===void 0&&(c=new $t(new on(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,(h!==v||u!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new qe(2,2),new ln({name:"BackgroundMaterial",uniforms:js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,_){y.getRGB(Ic,Ou(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:d,addToRenderList:x,dispose:m}}function Jy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(L,F,z,D,V){let j=!1,A=u(L,D,z,F);r!==A&&(r=A,c(r.object)),j=f(L,D,z,V),j&&d(L,D,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(L,F,z,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,z,D){let V=D.wireframe===!0,j=n[F.id];j===void 0&&(j={},n[F.id]=j);let A=L.isInstancedMesh===!0?L.id:0,W=j[A];W===void 0&&(W={},j[A]=W);let N=W[z.id];N===void 0&&(N={},W[z.id]=N);let q=N[V];return q===void 0&&(q=p(l()),N[V]=q),q}function p(L){let F=[],z=[],D=[];for(let V=0;V<e;V++)F[V]=0,z[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,F,z,D){let V=r.attributes,j=F.attributes,A=0,W=z.getAttributes();for(let N in W)if(W[N].location>=0){let Q=V[N],ht=j[N];if(ht===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),Q===void 0||Q.attribute!==ht||ht&&Q.data!==ht.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function d(L,F,z,D){let V={},j=F.attributes,A=0,W=z.getAttributes();for(let N in W)if(W[N].location>=0){let Q=j[N];Q===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let ht={};ht.attribute=Q,Q&&Q.data&&(ht.data=Q.data),V[N]=ht,A++}r.attributes=V,r.attributesNum=A,r.index=D}function x(){let L=r.newAttributes;for(let F=0,z=L.length;F<z;F++)L[F]=0}function g(L){m(L,0)}function m(L,F){let z=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;z[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),V[L]!==F&&(i.vertexAttribDivisor(L,F),V[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let z=0,D=F.length;z<D;z++)F[z]!==L[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function _(L,F,z,D,V,j,A){A===!0?i.vertexAttribIPointer(L,F,z,V,j):i.vertexAttribPointer(L,F,z,D,V,j)}function v(L,F,z,D){x();let V=D.attributes,j=z.getAttributes(),A=F.defaultAttributeValues;for(let W in j){let N=j[W];if(N.location>=0){let q=V[W];if(q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let Q=q.normalized,ht=q.itemSize,G=t.get(q);if(G===void 0)continue;let k=G.buffer,Z=G.type,tt=G.bytesPerElement,ct=Z===i.INT||Z===i.UNSIGNED_INT||q.gpuType===Yl;if(q.isInterleavedBufferAttribute){let nt=q.data,pt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,re=q.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Nt=0;Nt<N.locationSize;Nt++)m(N.location+Nt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Nt=0;Nt<N.locationSize;Nt++)g(N.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Nt=0;Nt<N.locationSize;Nt++)_(N.location+Nt,ht/N.locationSize,Z,Q,pt*tt,(re+ht/N.locationSize*Nt)*tt,ct)}else{if(q.isInstancedBufferAttribute){for(let nt=0;nt<N.locationSize;nt++)m(N.location+nt,q.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let nt=0;nt<N.locationSize;nt++)g(N.location+nt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let nt=0;nt<N.locationSize;nt++)_(N.location+nt,ht/N.locationSize,Z,Q,ht*tt,ht/N.locationSize*nt*tt,ct)}}else if(A!==void 0){let Q=A[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(N.location,Q);break;case 3:i.vertexAttrib3fv(N.location,Q);break;case 4:i.vertexAttrib4fv(N.location,Q);break;default:i.vertexAttrib1fv(N.location,Q)}}}}y()}function w(){C();for(let L in n){let F=n[L];for(let z in F){let D=F[z];for(let V in D){let j=D[V];for(let A in j)h(j[A].object),delete j[A];delete D[V]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let z in F){let D=F[z];for(let V in D){let j=D[V];for(let A in j)h(j[A].object),delete j[A];delete D[V]}}delete n[L.id]}function b(L){for(let F in n){let z=n[F];for(let D in z){let V=z[D];if(V[L.id]===void 0)continue;let j=V[L.id];for(let A in j)h(j[A].object),delete j[A];delete V[L.id]}}}function S(L){for(let F in n){let z=n[F],D=L.isInstancedMesh===!0?L.id:0,V=z[D];if(V!==void 0){for(let j in V){let A=V[j];for(let W in A)h(A[W].object),delete A[W];delete V[j]}delete z[D],Object.keys(z).length===0&&delete n[F]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function jy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Dn&&b!==oi&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:M}}function tv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=h(d,p,_,f);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=f+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Br=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:qs});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=vn),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},N0=256,ev=3,nv=20,ip=256,sp=16,iv=3,sv=new I,rv=new Bt,zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new $t(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=sv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(rv));let g=new Xs(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(N0,E0(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?N0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=F0(t,!1,!1),n=Math.log2(t)-ev;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=F0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=av());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-iv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function F0(i,t,e){return new Br(i,{minFilter:pi,generateMipmaps:t,type:bn,colorSpace:ho,depthBuffer:e})}function Qo(i,t,e){return new ln({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:_n,blending:qs,depthTest:!1,depthWrite:!1})}function ov(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function av(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function lv(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function U0(){return Qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function k0(){return Qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Xl||f===ql)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let x=new Br(d.height);return x.fromEquirectangularTexture(i,p),t.set(p,x),p.addEventListener("dispose",c),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Xl||f===ql,x=f===Ys||f===Zs;if(d||x){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new zr(i)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let y=p.image;return d&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new zr(i)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,f){return f===Xl?p.mapping=Ys:f===ql&&(p.mapping=Zs),p}function l(p){let f=0,d=6;for(let x=0;x<d;x++)p[x]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oo("WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?yo:xo,v=new _(Math.ceil(y/3)*6,1),w=v.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,C=0;S<y;S+=3){let R=b[S+0],L=b[S+1],F=b[S+2];w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=F,w[C++]=F,w[C++]=R}}else{m=g.version;for(let b=0,S=0;b<y;b+=3){let C=b+0,R=b+1,L=b+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=C}}v.version=m;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function p(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function dv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=p[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*u),b=new po(M,v,w,u);b.type=oi,b.needsUpdate=!0;let S=_*4;for(let R=0;R<u;R++){let L=g[R],F=m[R],z=y[R],D=v*w*4*R;for(let V=0;V<L.count;V++){let j=V*S;f===!0&&(s.fromBufferAttribute(L,V),M[D+j+0]=s.x,M[D+j+1]=s.y,M[D+j+2]=s.z,M[D+j+3]=0),d===!0&&(s.fromBufferAttribute(F,V),M[D+j+4]=s.x,M[D+j+5]=s.y,M[D+j+6]=s.z,M[D+j+7]=0),x===!0&&(s.fromBufferAttribute(z,V),M[D+j+8]=s.x,M[D+j+9]=s.y,M[D+j+10]=s.z,M[D+j+11]=z.itemSize===4?s.w:1)}}p={count:u,texture:b,size:new ut(v,w)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function mv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var gv={[yu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Go]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function xv(i,t,e,n,s,r){let o=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ve;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new $t(h,u),f=new Ei(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,y=null,_=[],v=!1;this.setSize=function(w,M){o.setSize(w,M),a!==null&&a.setSize(w,M),l!==null&&l.setSize(w,M);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){_=w,v=_.length>0&&_[0].isRenderPass===!0;let M=o.width,b=o.height;_.length>0&&a===null&&(a=new $e(M,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(M,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new wi(M,b),r===!0&&(c.format=ji,c.type=Ks)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(M,b),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,M){if(g||w.toneMapping===Fi&&_.length===0)return!1;if(y=M,M!==null){let b=M.width,S=M.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return v===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Fi,!0},this.hasRenderPass=function(){return v},this.end=function(w,M){w.toneMapping=m,g=!0;let b=o,S=a;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(w,S,b,M),R.needsSwap!==!1&&(b=S,S=S===a?l:a))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,u.defines={},ve.getTransfer(d)===Le&&(u.defines.SRGB_TRANSFER="");let C=gv[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(y),w.render(p,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var rp=new zn,op=new wi(1,1),ap=new So(1),lp=new po,cp=new xl,hp=new Mo,O0=[],B0=[],z0=new Float32Array(16),H0=new Float32Array(9),G0=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=O0[s];if(r===void 0&&(r=new Float32Array(s),O0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=B0[t];e===void 0&&(e=new Int32Array(t),B0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),fn(e,n)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;H0.set(n),i.uniformMatrix3fv(this.addr,!1,H0),fn(e,n)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;z0.set(n),i.uniformMatrix4fv(this.addr,!1,z0),fn(e,n)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Fc(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(op):r=rp,e.setTexture2D(t||r,s)}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cp,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(ap):r=hp,e.setTextureCube(t||r,s)}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lp,s)}function kv(i){switch(i){case 5126:return yv;case 35664:return vv;case 35665:return _v;case 35666:return bv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Ov(i,t){i.uniform1fv(this.addr,t)}function Bv(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function zv(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gv(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vv(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wv(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xv(i,t){i.uniform1iv(this.addr,t)}function qv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Yv(i,t){i.uniform4iv(this.addr,t)}function Zv(i,t){i.uniform1uiv(this.addr,t)}function Kv(i,t){i.uniform2uiv(this.addr,t)}function Jv(i,t){i.uniform3uiv(this.addr,t)}function jv(i,t){i.uniform4uiv(this.addr,t)}function Qv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fc(op):o=rp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function t_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cp,r[o])}function e_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fc(ap):o=hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function n_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lp,r[o])}function i_(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return $v;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Kv;case 36295:return Jv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function V0(i,t){i.seq.push(t),i.map[t.id]=t}function s_(i,t,e){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),o=$u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){V0(e,c===void 0?new Zu(a,i,t):new Ku(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ju(a),V0(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);s_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function W0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r_=37297,o_=0;function a_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var X0=new ee;function l_(i){ve._getMatrix(X0,ve.workingColorSpace,i);let t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a_(i.getShaderSource(t),a)}else return r}function c_(i,t){let e=l_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[yu]:"Linear",[vu]:"Reinhard",[_u]:"Cineon",[Go]:"ACESFilmic",[Mu]:"AgX",[Su]:"Neutral",[bu]:"Custom"};function u_(i,t){let e=h_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new I;function d_(){ve.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function p_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jo(i){return i!==""}function $0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(g_,x_)}function x_(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(i){return i.replace(y_,v_)}function v_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var __={[zo]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function b_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M_={[Zs]:"ENVMAP_MODE_REFRACTION"};function S_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function E_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function T_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=b_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(e),u=E_(e),p=f_(e),f=p_(r),d=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jo).join(`
`),g.length>0&&(g+=`
`)):(x=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),g=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?he.tonemapping_pars_fragment:"",e.toneMapping!==Fi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),d_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=ju(o),o=$0(o,e),o=Y0(o,e),a=ju(a),a=$0(a,e),a=Y0(a,e),o=Z0(o),a=Z0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,_=m+g+a,v=W0(s,s.VERTEX_SHADER,y),w=W0(s,s.FRAGMENT_SHADER,_);s.attachShader(d,v),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",F=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(w)||"",D=L.trim(),V=F.trim(),j=z.trim(),A=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,w);else{let N=q0(s,v,"vertex"),q=q0(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+N+`
`+q)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(V===""||j==="")&&(W=!1);W&&(R.diagnostics={runnable:A,programLog:D,vertexShader:{log:V,prefix:x},fragmentShader:{log:j,prefix:g}})}s.deleteShader(v),s.deleteShader(w),b=new Or(s,d),S=m_(s,d)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,r_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=w,this}var A_=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}};function R_(i){return i===bs||i===Yo||i===Zo}function C_(i,t,e,n,s,r){let o=new mo,a=new Qu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,S,C,R,L,F){let z=R.fog,D=L.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,A=t.get(b.envMap||V,j),W=p[b.type],N=n.precision;b.precision!==null&&(N=n.getMaxPrecision(b.precision),N!==b.precision&&qt("WebGLProgram.getParameters:",b.precision,"not supported, using",N,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=q!==void 0?q.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let G,k,Z,tt;if(W){let At=ki[W];G=At.vertexShader,k=At.fragmentShader}else{G=b.vertexShader,k=b.fragmentShader;let At=a.getVertexShaderStage(b),Ne=a.getFragmentShaderStage(b);a.update(b,At,Ne),Z=At.id,tt=Ne.id}let ct=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),pt=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Nt=!!b.map,oe=!!b.matcap,ue=!!A,at=ue&&A.isPMREMTexture===!0,xt=!!b.aoMap,mt=!!b.lightMap,Pt=!!b.bumpMap&&b.wireframe===!1,Tt=!!b.normalMap,se=!!b.displacementMap,Ht=!!b.emissiveMap,pe=!!b.metalnessMap,ge=!!b.roughnessMap,Ee=b.anisotropy>0,B=b.clearcoat>0,nn=b.diffuseRoughness>0,de=b.dispersion>0,Oe=b.retroreflectivity>0,St=b.iridescence>0,tn=b.sheen>0,Xt=b.transmission>0,te=Ee&&!!b.anisotropyMap,P=B&&!!b.clearcoatMap,E=B&&!!b.clearcoatNormalMap,$=B&&!!b.clearcoatRoughnessMap,dt=nn&&!!b.diffuseRoughnessMap,lt=St&&!!b.iridescenceMap,yt=St&&!!b.iridescenceThicknessMap,wt=tn&&!!b.sheenColorMap,it=tn&&!!b.sheenRoughnessMap,st=!!b.specularMap,_t=!!b.specularColorMap,U=!!b.specularIntensityMap,rt=Xt&&!!b.transmissionMap,et=Xt&&!!b.thicknessMap,bt=!!b.gradientMap,gt=!!b.alphaMap,vt=b.alphaTest>0,Gt=!!b.alphaHash,ce=!!b.extensions,ft=Fi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Vt=at?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,ae={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:k,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:N,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:pt,instancingColor:pt&&L.instanceColor!==null,instancingMorph:pt&&L.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Nt,matcap:oe,envMap:ue,envMapMode:ue&&A.mapping,envMapPMREM:at,envMapMaxLod:at?Vt.length-1:null,envMapSize:at?Vt[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Pt,normalMap:Tt,displacementMap:se,emissiveMap:Ht,normalMapObjectSpace:Tt&&b.normalMapType===f0,normalMapTangentSpace:Tt&&b.normalMapType===Ko,packedNormalMap:Tt&&b.normalMapType===Ko&&R_(b.normalMap.format),metalnessMap:pe,roughnessMap:ge,anisotropy:Ee,anisotropyMap:te,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:nn,diffuseRoughnessMap:dt,dispersion:de,retroreflection:Oe,iridescence:St,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:tn,sheenColorMap:wt,sheenRoughnessMap:it,specularMap:st,specularColorMap:_t,specularIntensityMap:U,transmission:Xt,transmissionMap:rt,thicknessMap:et,gradientMap:bt,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:vt,alphaHash:Gt,combine:b.combine,mapUv:Nt&&f(b.map.channel),aoMapUv:xt&&f(b.aoMap.channel),lightMapUv:mt&&f(b.lightMap.channel),bumpMapUv:Pt&&f(b.bumpMap.channel),normalMapUv:Tt&&f(b.normalMap.channel),displacementMapUv:se&&f(b.displacementMap.channel),emissiveMapUv:Ht&&f(b.emissiveMap.channel),metalnessMapUv:pe&&f(b.metalnessMap.channel),roughnessMapUv:ge&&f(b.roughnessMap.channel),anisotropyMapUv:te&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(b.sheenRoughnessMap.channel),specularMapUv:st&&f(b.specularMap.channel),specularColorMapUv:_t&&f(b.specularColorMap.channel),specularIntensityMapUv:U&&f(b.specularIntensityMap.channel),transmissionMapUv:rt&&f(b.transmissionMap.channel),thicknessMapUv:et&&f(b.thicknessMap.channel),alphaMapUv:gt&&f(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Tt||Ee),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Nt||gt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&Tt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Le,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ce&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&b.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let S=p[b.type],C;if(S){let R=ki[S];C=I0.clone(R.uniforms)}else C=b.uniforms;return C}function _(b,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new T_(i,S,b,s),c.push(C),h.set(S,C)),C}function v(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){a.remove(b)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:M}}function P_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function J0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function j0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,x,g,m){let y=i[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:g,group:m},i[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=d,y.materialVariant=o(p),y.groupOrder=x,y.renderOrder=p.renderOrder,y.z=g,y.group=m),t++,y}function l(p,f,d,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=a(p,f,d,x,g,m);d.transmission>0?n.push(_):d.transparent===!0?s.push(_):e.push(_)}function c(p,f,d,x,g,m){let y=a(p,f,d,x,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,f){e.length>1&&e.sort(p||I_),n.length>1&&n.sort(f||J0),s.length>1&&s.sort(f||J0)}function u(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function L_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new j0,i.set(n,[o])):s>=r.length?(o=new j0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k_(i){let t=new D_,e=N_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Zt,o=new Zt;function a(c){let h=0,u=0,p=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,d=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,M=0,b=0,S=0,C=0,R=0;c.sort(U_);for(let F=0,z=c.length;F<z;F++){let D=c[F],V=D.color,j=D.intensity,A=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*j,u+=V.g*j,p+=V.b*j;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],j);R++}else if(D.isSunLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[d]=Q,n.sunShadowMap[d]=W;let ht=q.getViewportCount();for(let G=0;G<ht;G++)n.sunShadowMatrix[x+G]=q.getMatrix(G),n.sunShadowCascade[x+G]=q._cascadeData[G];x+=ht,d++}n.sun[f]=N,f++}else if(D.isDirectionalLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=N,g++}else if(D.isSpotLight){let N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(V).multiplyScalar(j),N.distance=A,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[y]=N;let q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=q.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=W,b++}y++}else if(D.isRectAreaLight){let N=t.get(D);N.color.copy(V).multiplyScalar(j),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=N,_++}else if(D.isPointLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=N,m++}else if(D.isHemisphereLight){let N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(j),N.groundColor.copy(D.groundColor).multiplyScalar(j),n.hemi[v]=N,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==v||L.numSunShadows!==d||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==b||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=v,L.numSunShadows=d,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=b,L.numSpotMaps=S,L.numLightProbes=R,n.version=F_++)}function l(c,h){let u=0,p=0,f=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Q0(i){let t=new k_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Q0(i),t.set(s,[a])):r>=o.length?(a=new Q0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,H_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],G_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],tp=new Zt,Jo=new I,Yu=new I;function V_(i,t,e){let n=new ms,s=new ut,r=new ut,o=new Te,a=new Al,l=new Rl,c={},h=e.maxTextureSize,u={[vs]:_n,[_n]:vs,[un]:un},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ve;d.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Hl&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==this.type;z&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=M.length;D<V;D++){let j=M[D],A=j.shadow;if(A===void 0){qt("WebGLShadowMap:",j,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let W=A.getFrameExtents();s.multiply(W),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,A.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=N,A.map===null||z===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Ur){if(j.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new $e(s.x,s.y,{format:bs,type:bn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),A.map.texture.name=j.name+".shadowMap",A.map.depthTexture=new wi(s.x,s.y,oi),A.map.depthTexture.name=j.name+".shadowMapDepth",A.map.depthTexture.format=Zi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=yn,A.map.depthTexture.magFilter=yn}else j.isPointLight?(A.map=new Br(s.x),A.map.depthTexture=new So(s.x,Ai)):(A.map=new $e(s.x,s.y),A.map.depthTexture=new wi(s.x,s.y,Ai)),A.map.depthTexture.name=j.name+".shadowMap",A.map.depthTexture.format=Zi,this.type===zo?(A.map.depthTexture.compareFunction=N?Lu:Iu,A.map.depthTexture.minFilter=vn,A.map.depthTexture.magFilter=vn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=yn,A.map.depthTexture.magFilter=yn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let q=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();j.isPointLight!==!0&&A.updateMatrices(j,S);let Q=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let ht=0;ht<q;ht++){let G=A.getCamera(ht);if(j.isPointLight){let k=A.camera,Z=A.matrix,tt=j.distance||k.far;tt!==k.far&&(k.far=tt,k.updateProjectionMatrix()),Jo.setFromMatrixPosition(j.matrixWorld),k.position.copy(Jo),Yu.copy(k.position),Yu.add(H_[ht]),k.up.copy(G_[ht]),k.lookAt(Yu),k.updateMatrixWorld(),Z.makeTranslation(-Jo.x,-Jo.y,-Jo.z),tp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),A._frustum.setFromProjectionMatrix(tp,k.coordinateSystem,k.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(A.map),i.clear());let k=A.getViewport(ht);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(o)}n=A.getFrustum(ht),v(b,S,G,j,Q,this.type)}A.isPointLightShadow!==!0&&this.type===Ur&&y(A,S),A.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,L)};function y(M,b){let S=t.update(x);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $e(s.x,s.y,{format:bs,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,p,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,f,x,null)}function _(M,b,S,C){let R=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=R.uuid,z=b.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let V=D[z];V===void 0&&(V=R.clone(),D[z]=V,b.addEventListener("dispose",w)),R=V}if(R.visible=b.visible,R.wireframe=b.wireframe,C===Ur?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function v(M,b,S,C,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),V=M.material;if(Array.isArray(V)){let j=D.groups;for(let A=0,W=j.length;A<W;A++){let N=j[A],q=V[N.materialIndex];if(q&&q.visible){let Q=_(M,q,C,L);M.onBeforeShadow(i,M,b,S,D,Q,N),i.renderBufferDirect(S,null,D,Q,M,N),M.onAfterShadow(i,M,b,S,D,Q,N)}}}else if(V.visible){let j=_(M,V,C,L);M.onBeforeShadow(i,M,b,S,D,j,null),i.renderBufferDirect(S,null,D,j,M,null),M.onAfterShadow(i,M,b,S,D,j,null)}}let z=M.children;for(let D=0,V=z.length;D<V;D++)v(z[D],b,S,C,R,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function W_(i,t){function e(){let U=!1,rt=new Te,et=null,bt=new Te(0,0,0,0);return{setMask:function(gt){et!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),et=gt)},setLocked:function(gt){U=gt},setClear:function(gt,vt,Gt,ce,ft){ft===!0&&(gt*=ce,vt*=ce,Gt*=ce),rt.set(gt,vt,Gt,ce),bt.equals(rt)===!1&&(i.clearColor(gt,vt,Gt,ce),bt.copy(rt))},reset:function(){U=!1,et=null,bt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,et=null,bt=null,gt=null;return{setReversed:function(vt){if(rt!==vt){let Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),rt=vt;let ce=gt;gt=null,this.setClear(ce)}},getReversed:function(){return rt},setTest:function(vt){vt?nt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(vt){et!==vt&&!U&&(i.depthMask(vt),et=vt)},setFunc:function(vt){if(rt&&(vt=w0[vt]),bt!==vt){switch(vt){case rl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){gt!==vt&&(gt=vt,rt&&(vt=1-vt),i.clearDepth(vt))},reset:function(){U=!1,et=null,bt=null,gt=null,rt=!1}}}function s(){let U=!1,rt=null,et=null,bt=null,gt=null,vt=null,Gt=null,ce=null,ft=null;return{setTest:function(Vt){U||(Vt?nt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!U&&(i.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,ae,At){(et!==Vt||bt!==ae||gt!==At)&&(i.stencilFunc(Vt,ae,At),et=Vt,bt=ae,gt=At)},setOp:function(Vt,ae,At){(vt!==Vt||Gt!==ae||ce!==At)&&(i.stencilOp(Vt,ae,At),vt=Vt,Gt=ae,ce=At)},setLocked:function(Vt){U=Vt},setClear:function(Vt){ft!==Vt&&(i.clearStencil(Vt),ft=Vt)},reset:function(){U=!1,rt=null,et=null,bt=null,gt=null,vt=null,Gt=null,ce=null,ft=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],x=null,g=!1,m=null,y=null,_=null,v=null,w=null,M=null,b=null,S=new Bt(0,0,0),C=0,R=!1,L=null,F=null,z=null,D=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,W=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=W>=2);let q=null,Q={},ht=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),k=new Te().fromArray(ht),Z=new Te().fromArray(G);function tt(U,rt,et,bt){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<et;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(rt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(br),Pt(!1),Tt(fu),nt(i.CULL_FACE),xt(qs);function nt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function pt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function re(U,rt){return p[U]!==rt?(i.bindFramebuffer(U,rt),p[U]=rt,U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Nt(U,rt){let et=d,bt=!1;if(U){et=f.get(rt),et===void 0&&(et=[],f.set(rt,et));let gt=U.textures;if(et.length!==gt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Gt=gt.length;vt<Gt;vt++)et[vt]=i.COLOR_ATTACHMENT0+vt;et.length=gt.length,bt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,bt=!0);bt&&i.drawBuffers(et)}function oe(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ue={[$s]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};ue[Zf]=i.MIN,ue[Kf]=i.MAX;let at={[Vl]:i.ZERO,[Jf]:i.ONE,[Wl]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(U,rt,et,bt,gt,vt,Gt,ce,ft,Vt){if(U===qs){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),U!==Gl){if(U!==m||Vt!==R){if((y!==$s||w!==$s)&&(i.blendEquation(i.FUNC_ADD),y=$s,w=$s),Vt)switch(U){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}_=null,v=null,M=null,b=null,S.set(0,0,0),C=0,m=U,R=Vt}return}gt=gt||rt,vt=vt||et,Gt=Gt||bt,(rt!==y||gt!==w)&&(i.blendEquationSeparate(ue[rt],ue[gt]),y=rt,w=gt),(et!==_||bt!==v||vt!==M||Gt!==b)&&(i.blendFuncSeparate(at[et],at[bt],at[vt],at[Gt]),_=et,v=bt,M=vt,b=Gt),(ce.equals(S)===!1||ft!==C)&&(i.blendColor(ce.r,ce.g,ce.b,ft),S.copy(ce),C=ft),m=U,R=!1}function mt(U,rt){U.side===un?pt(i.CULL_FACE):nt(i.CULL_FACE);let et=U.side===_n;rt&&(et=!et),Pt(et),U.blending===_s&&U.transparent===!1?xt(qs):xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;a.setTest(bt),bt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Tt(U){U!==Xf?(nt(i.CULL_FACE),U!==F&&(U===fu?i.cullFace(i.BACK):U===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),F=U}function se(U){U!==z&&(A&&i.lineWidth(U),z=U)}function Ht(U,rt,et){U?(nt(i.POLYGON_OFFSET_FILL),(D!==rt||V!==et)&&(D=rt,V=et,o.getReversed()&&(rt=-rt,et=-et),i.polygonOffset(rt,et))):pt(i.POLYGON_OFFSET_FILL)}function pe(U){U?nt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ge(U){U===void 0&&(U=i.TEXTURE0+j-1),q!==U&&(i.activeTexture(U),q=U)}function Ee(U,rt,et){et===void 0&&(q===null?et=i.TEXTURE0+j-1:et=q);let bt=Q[et];bt===void 0&&(bt={type:void 0,texture:void 0},Q[et]=bt),(bt.type!==U||bt.texture!==rt)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(U,rt||ct[U]),bt.type=U,bt.texture=rt)}function B(){let U=Q[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function St(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function tn(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function te(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function dt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function lt(U,rt){u[U]!==rt&&(i.pixelStorei(U,rt),u[U]=rt)}function yt(U){k.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function wt(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function it(U,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let bt=et.get(U);bt===void 0&&(bt=i.getUniformBlockIndex(rt,U.name),i.uniformBlockBinding(rt,bt,bt),et.set(U,bt))}function st(U,rt,et){let gt=c.get(rt).get(U);l[gt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,et),l[gt]=et)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},p={},l={},f=new WeakMap,d=[],x=null,g=!1,m=null,y=null,_=null,v=null,w=null,M=null,b=null,S=new Bt(0,0,0),C=0,R=!1,L=null,F=null,z=null,D=null,V=null,k.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:re,drawBuffers:Nt,useProgram:oe,setBlending:xt,setMaterial:mt,setFlipSided:Pt,setCullFace:Tt,setLineWidth:se,setPolygonOffset:Ht,setScissorTest:pe,activeTexture:ge,bindTexture:Ee,unbindTexture:B,compressedTexImage2D:nn,compressedTexImage3D:de,texImage2D:E,texImage3D:$,pixelStorei:lt,getParameter:dt,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:te,texStorage3D:P,texSubImage2D:Oe,texSubImage3D:St,compressedTexSubImage2D:tn,compressedTexSubImage3D:Xt,scissor:yt,viewport:wt,reset:_t}}function X_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,x=new FinalizationRegistry(P=>d.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):fo("canvas")}function y(P,E,$){let dt=1,lt=te(P);if((lt.width>$||lt.height>$)&&(dt=$/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(dt*lt.width),wt=Math.floor(dt*lt.height);p===void 0&&(p=m(yt,wt));let it=E?m(yt,wt):p;return it.width=yt,it.height=wt,it.getContext("2d").drawImage(P,0,0,yt,wt),qt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+wt+")."),it}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,$,dt,lt,yt=!1){if(P!==null){if(i[P]!==void 0)return i[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;dt&&(wt=t.get("EXT_texture_norm16"),wt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8),$===i.UNSIGNED_SHORT&&wt&&(it=wt.R16_EXT),$===i.SHORT&&wt&&(it=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),E===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8),$===i.UNSIGNED_SHORT&&wt&&(it=wt.RG16_EXT),$===i.SHORT&&wt&&(it=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&wt&&(it=wt.RGB16_EXT),$===i.SHORT&&wt&&(it=wt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),E===i.RGBA){let st=yt?uo:ve.getTransfer(lt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=st===Le?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&wt&&(it=wt.RGBA16_EXT),$===i.SHORT&&wt&&(it=wt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(P,E){let $;return P?E===null||E===Ai||E===Ks?$=i.DEPTH24_STENCIL8:E===oi?$=i.DEPTH32F_STENCIL8:E===kr&&($=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===Ks?$=i.DEPTH_COMPONENT24:E===oi?$=i.DEPTH_COMPONENT32F:E===kr&&($=i.DEPTH_COMPONENT16),$}function S(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,d.add(E),x.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(d.delete(E),x.unregister(E))}function L(P){z(P.target)}function F(P){D(P.target)}function z(P){P.removeEventListener("dispose",L),R(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",F),R(P),W(P)}function V(){for(let P of d){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):z(E))}d.clear(),u.clear()}function j(P){let E=n.get(P);if(E.__webglInit===void 0)return;let $=P.source,dt=f.get($);if(dt){let lt=dt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(P),Object.keys(dt).length===0&&f.delete($)}n.remove(P)}function A(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let $=P.source,dt=f.get($);delete dt[E.__cacheKey],o.memory.textures--}function W(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&z($),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let yt=0;yt<E.__webglFramebuffer[lt].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[lt][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[lt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=P.textures;for(let lt=0,yt=dt.length;lt<yt;lt++){let wt=n.get(dt[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(dt[lt])}n.remove(P)}let N=0;function q(){N=0}function Q(){return N}function ht(P){N=P}function G(){let P=N;return P>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function k(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Z(P,E){let $=n.get(P);if(P.isVideoTexture&&tn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let dt=P.image;if(dt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt($,P,E);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function tt(P,E){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,E);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function ct(P,E){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function nt(P,E){let $=n.get(P);if(P.version>0&&$.__version!==P.version){Pt($,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let pt={[ps]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},re={[yn]:i.NEAREST,[u0]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[$l]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Nt={[m0]:i.NEVER,[Du]:i.ALWAYS,[g0]:i.LESS,[Iu]:i.LEQUAL,[x0]:i.EQUAL,[Lu]:i.GEQUAL,[y0]:i.GREATER,[v0]:i.NOTEQUAL};function oe(P,E){if(E.type===oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===$l||E.magFilter===Vo||E.magFilter===pi||E.minFilter===vn||E.minFilter===$l||E.minFilter===Vo||E.minFilter===pi)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==Vo&&E.minFilter!==pi||E.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ue(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),C(E));let dt=E.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let yt=k(E);if(yt!==P.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[yt].usedTimes++;let wt=lt[P.__cacheKey];wt!==void 0&&(lt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&A(E)),P.__cacheKey=yt,P.__webglTexture=lt[yt].texture}return $}function at(P,E,$){return Math.floor(Math.floor(P/$)/E)}function xt(P,E,$,dt){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,dt,E.data);else{yt.sort((U,rt)=>U.start-rt.start);let wt=0;for(let U=1;U<yt.length;U++){let rt=yt[wt],et=yt[U],bt=rt.start+rt.count,gt=at(et.start,E.width,4),vt=at(rt.start,E.width,4);et.start<=bt+1&&gt===vt&&at(et.start+et.count-1,E.width,4)===gt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++wt,yt[wt]=et)}yt.length=wt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,rt=yt.length;U<rt;U++){let et=yt[U],bt=Math.floor(et.start/4),gt=Math.ceil(et.count/4),vt=bt%E.width,Gt=Math.floor(bt/E.width),ce=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Gt,ce,ft,$,dt,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function mt(P,E,$){let dt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=ue(P,E),yt=E.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+$);let wt=n.get(yt);if(yt.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=ve.getPrimaries(ve.workingColorSpace),Vt=E.colorSpace===Ri?null:ve.getPrimaries(E.colorSpace),ae=E.colorSpace===Ri||ft===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let st=y(E.image,!1,s.maxTextureSize);st=Xt(E,st);let _t=r.convert(E.format,E.colorSpace),U=r.convert(E.type),rt=M(E.internalFormat,_t,U,E.normalized,E.colorSpace,E.isVideoTexture);oe(dt,E);let et,bt=E.mipmaps,gt=E.isVideoTexture!==!0,vt=wt.__version===void 0||lt===!0,Gt=yt.dataReady,ce=S(E,st);if(E.isDepthTexture)rt=b(E.format===ji,E.type),vt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,_t,U,null));else if(E.isDataTexture)if(bt.length>0){gt&&vt&&e.texStorage2D(i.TEXTURE_2D,ce,rt,bt[0].width,bt[0].height);for(let ft=0,Vt=bt.length;ft<Vt;ft++)et=bt[ft],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,_t,U,et.data):e.texImage2D(i.TEXTURE_2D,ft,rt,et.width,et.height,0,_t,U,et.data);E.generateMipmaps=!1}else gt?(vt&&e.texStorage2D(i.TEXTURE_2D,ce,rt,st.width,st.height),Gt&&xt(E,st,_t,U)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,_t,U,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,rt,bt[0].width,bt[0].height,st.depth);for(let ft=0,Vt=bt.length;ft<Vt;ft++)if(et=bt[ft],E.format!==Zn)if(_t!==null)if(gt){if(Gt)if(E.layerUpdates.size>0){let ae=Hu(et.width,et.height,E.format,E.type);for(let At of E.layerUpdates){let Ne=et.data.subarray(At*ae/et.data.BYTES_PER_ELEMENT,(At+1)*ae/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,et.width,et.height,1,_t,Ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,_t,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,rt,et.width,et.height,st.depth,0,et.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,_t,U,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,rt,et.width,et.height,st.depth,0,_t,U,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&vt&&e.texStorage2D(i.TEXTURE_2D,ce,rt,bt[0].width,bt[0].height);for(let ft=0,Vt=bt.length;ft<Vt;ft++)et=bt[ft],E.format!==Zn?_t!==null?gt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,_t,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,rt,et.width,et.height,0,et.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,_t,U,et.data):e.texImage2D(i.TEXTURE_2D,ft,rt,et.width,et.height,0,_t,U,et.data)}else if(E.isDataArrayTexture)if(gt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,rt,st.width,st.height,st.depth),Gt)if(E.layerUpdates.size>0){let ft=Hu(st.width,st.height,E.format,E.type);for(let Vt of E.layerUpdates){let ae=st.data.subarray(Vt*ft/st.data.BYTES_PER_ELEMENT,(Vt+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,st.width,st.height,1,_t,U,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,U,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,_t,U,st.data);else if(E.isData3DTexture)gt?(vt&&e.texStorage3D(i.TEXTURE_3D,ce,rt,st.width,st.height,st.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,U,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,_t,U,st.data);else if(E.isFramebufferTexture){if(vt)if(gt)e.texStorage2D(i.TEXTURE_2D,ce,rt,st.width,st.height);else{let ft=st.width,Vt=st.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,rt,ft,Vt,0,_t,U,null),ft>>=1,Vt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),st.parentNode!==ft){ft.appendChild(st),u.add(E),ft.onpaint=Vt=>{let ae=Vt.changedElements;for(let At of u)ae.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let ae=i.RGBA,At=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,At,Ne,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&vt){let ft=te(bt[0]);e.texStorage2D(i.TEXTURE_2D,ce,rt,ft.width,ft.height)}for(let ft=0,Vt=bt.length;ft<Vt;ft++)et=bt[ft],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,_t,U,et):e.texImage2D(i.TEXTURE_2D,ft,rt,_t,U,et);E.generateMipmaps=!1}else if(gt){if(vt){let ft=te(st);e.texStorage2D(i.TEXTURE_2D,ce,rt,ft.width,ft.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,U,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,_t,U,st);_(E)&&E.mipmapsAutoUpdate===!0&&v(dt),wt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Pt(P,E,$){if(E.image.length!==6)return;let dt=ue(P,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let yt=n.get(lt);if(lt.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+$);let wt=ve.getPrimaries(ve.workingColorSpace),it=E.colorSpace===Ri?null:ve.getPrimaries(E.colorSpace),st=E.colorSpace===Ri||wt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,rt=[];for(let At=0;At<6;At++)!_t&&!U?rt[At]=y(E.image[At],!0,s.maxCubemapSize):rt[At]=U?E.image[At].image:E.image[At],rt[At]=Xt(E,rt[At]);let et=rt[0],bt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),vt=M(E.internalFormat,bt,gt,E.normalized,E.colorSpace),Gt=E.isVideoTexture!==!0,ce=yt.__version===void 0||dt===!0,ft=lt.dataReady,Vt=S(E,et);oe(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(vt=b(E.format===ji,E.type),ce)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,et.width,et.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,et.width,et.height,0,bt,gt,null)}else if(_t){Gt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,vt,et.width,et.height);for(let At=0;At<6;At++){ae=rt[At].mipmaps;for(let Ne=0;Ne<ae.length;Ne++){let mn=ae[Ne];E.format!==Zn?bt!==null?Gt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne,0,0,mn.width,mn.height,bt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne,vt,mn.width,mn.height,0,mn.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne,0,0,mn.width,mn.height,bt,gt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne,vt,mn.width,mn.height,0,bt,gt,mn.data)}}}else{if(ae=E.mipmaps,Gt&&ce){ae.length>0&&Vt++;let At=te(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,vt,At.width,At.height)}for(let At=0;At<6;At++)if(U){Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt[At].width,rt[At].height,bt,gt,rt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,rt[At].width,rt[At].height,0,bt,gt,rt[At].data);for(let Ne=0;Ne<ae.length;Ne++){let os=ae[Ne].image[At].image;Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne+1,0,0,os.width,os.height,bt,gt,os.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne+1,vt,os.width,os.height,0,bt,gt,os.data)}}else{Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,bt,gt,rt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,bt,gt,rt[At]);for(let Ne=0;Ne<ae.length;Ne++){let mn=ae[Ne];Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne+1,0,0,bt,gt,mn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ne+1,vt,bt,gt,mn.image[At])}}}_(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),yt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,$,dt,lt,yt){let wt=r.convert($.format,$.colorSpace),it=r.convert($.type),st=M($.internalFormat,wt,it,$.normalized,$.colorSpace),_t=n.get(E),U=n.get($);if(U.__renderTarget=E,!_t.__hasExternalTextures){let rt=Math.max(1,E.width>>yt),et=Math.max(1,E.height>>yt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,st,rt,et,E.depth,0,wt,it,null):e.texImage2D(lt,yt,st,rt,et,0,wt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,U.__webglTexture,0,Oe(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,U.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let dt=E.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,yt=b(E.stencilBuffer,lt),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),yt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let dt=E.textures;for(let lt=0;lt<dt.length;lt++){let yt=dt[lt],wt=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),st=M(yt.internalFormat,wt,it,yt.normalized,yt.colorSpace);St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),st,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(P,E,$){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(E.depthTexture);lt.__renderTarget=E;let yt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),dt?nt(E.depthTexture,0):Z(E.depthTexture,0);let wt=lt.__webglTexture,it=Oe(E),st=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,_t=E.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zi)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,wt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,wt,0);else if(E.depthTexture.format===ji)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,wt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(P){let E=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=dt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let dt=0;dt<6;dt++)Ht(E.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?Ht(E.__webglFramebuffer[0],P,0):Ht(E.__webglFramebuffer,P,0);else if($){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=i.createRenderbuffer(),se(E.__webglDepthbuffer[dt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),se(E.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,E,$){let dt=n.get(P);E!==void 0&&Tt(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&pe(P)}function Ee(P){let E=P.texture,$=n.get(P),dt=n.get(E);P.addEventListener("dispose",F),C(P);let lt=P.textures,yt=P.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=E.version,o.memory.textures++),yt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<E.mipmaps.length;st++)$.__webglFramebuffer[it][st]=i.createFramebuffer()}else $.__webglFramebuffer[it]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)$.__webglFramebuffer[it]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(wt)for(let it=0,st=lt.length;it<st;it++){let _t=n.get(lt[it]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let st=lt[it];$.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let _t=r.convert(st.format,st.colorSpace),U=r.convert(st.type),rt=M(st.internalFormat,_t,U,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),et=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,$.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),se($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Tt($.__webglFramebuffer[it][st],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Tt($.__webglFramebuffer[it],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let it=0,st=lt.length;it<st;it++){let _t=lt[it],U=n.get(_t),rt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,U.__webglTexture),oe(rt,_t),Tt($.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+it,rt,0),_(_t)&&v(rt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),oe(it,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Tt($.__webglFramebuffer[st],P,E,i.COLOR_ATTACHMENT0,it,st);else Tt($.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,it,0);_(E)?v(it):E.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&pe(P)}function B(P){let E=P.textures;for(let $=0,dt=E.length;$<dt;$++){let lt=E[$];if(_(lt)&&lt.mipmapsAutoUpdate===!0){let yt=w(P),wt=n.get(lt).__webglTexture;e.bindTexture(yt,wt),v(yt),e.unbindTexture()}}}let nn=[];function de(P){if(P.samples>0){if(St(P)===!1){let E=P.textures,$=P.width,dt=P.height,lt=i.COLOR_BUFFER_BIT,yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),it=E.length>1;if(it)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let U=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,$,dt,0,0,$,dt,lt,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let U=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Oe(P){return Math.min(s.maxSamples,P.samples)}function St(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tn(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Xt(P,E){let $=P.colorSpace,dt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==ho&&$!==Ri&&(ve.getTransfer($)===Le?(dt!==Zn||lt!==Dn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),E}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ht,this.setTexture2D=Z,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=nt,this.rebindTextures=ge,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=St,this.dispose=V}function q_(i,t){function e(n,s=Ri){let r,o=ve.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Tu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Zn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===$o)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===Yo||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===_c||n===bc||n===Mc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===Zo||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:$_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,x=typeof XRWebGLBinding<"u",g=new ed,m={},y=e.getContextAttributes(),_=null,v=null,w=[],M=[],b=new ut,S=null,C=null,R=new je;R.viewport=new Te;let L=new je;L.viewport=new Te;let F=[R,L],z=new Bl,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Z=w[k];return Z===void 0&&(Z=new Er,w[k]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(k){let Z=w[k];return Z===void 0&&(Z=new Er,w[k]=Z),Z.getGripSpace()},this.getHand=function(k){let Z=w[k];return Z===void 0&&(Z=new Er,w[k]=Z),Z.getHandSpace()};function j(k){let Z=M.indexOf(k.inputSource);if(Z===-1)return;let tt=w[Z];tt!==void 0&&(tt.update(k.inputSource,k.frame,c||o),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function A(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",W);for(let k=0;k<w.length;k++){let Z=M[k];Z!==null&&(M[k]=null,w[k].disconnect(Z))}D=null,V=null,g.reset();for(let k in m)delete m[k];if(t.setRenderTarget(_),f=null,p=null,u=null,s=null,v=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",A),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?ji:Zi,ct=y.stencil?Ks:Ai);let pt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(pt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new $e(p.textureWidth,p.textureHeight,{format:Zn,type:Dn,depthTexture:new wi(p.textureWidth,p.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new $e(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(k){for(let Z=0;Z<k.removed.length;Z++){let tt=k.removed[Z],ct=M.indexOf(tt);ct>=0&&(M[ct]=null,w[ct].disconnect(tt))}for(let Z=0;Z<k.added.length;Z++){let tt=k.added[Z],ct=M.indexOf(tt);if(ct===-1){for(let pt=0;pt<w.length;pt++)if(pt>=M.length){M.push(tt),ct=pt;break}else if(M[pt]===null){M[pt]=tt,ct=pt;break}if(ct===-1)break}let nt=w[ct];nt&&nt.connect(tt)}}function N(k,Z){Z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Z=k.near,tt=k.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),z.near=L.near=R.near=Z,z.far=L.far=R.far=tt,(D!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,V=z.far),z.layers.mask=k.layers.mask|6,R.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let ct=k.parent,nt=z.cameras;N(z,ct);for(let pt=0;pt<nt.length;pt++)N(nt[pt],ct);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),q(k,z,ct)};function q(k,Z,tt){tt===null?k.matrix.copy(Z.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply(Z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Z.projectionMatrix),k.projectionMatrixInverse.copy(Z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=pl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(k){return m[k]};let Q=null;function ht(k,Z){if(h=Z.getViewerPose(c||o),d=Z,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ct=!1;tt.length!==z.cameras.length&&(z.cameras.length=0,ct=!0);for(let Nt=0;Nt<tt.length;Nt++){let oe=tt[Nt],ue=null;if(f!==null)ue=f.getViewport(oe);else{let xt=u.getViewSubImage(p,oe);ue=xt.viewport,Nt===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let at=F[Nt];at===void 0&&(at=new je,at.layers.enable(Nt),at.viewport=new Te,F[Nt]=at),at.matrix.fromArray(oe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(oe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ue.x,ue.y,ue.width,ue.height),Nt===0&&(z.matrix.copy(at.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ct===!0&&z.cameras.push(at)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Nt=u.getDepthInformation(tt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<tt.length;Nt++){let oe=tt[Nt].camera;if(oe){let ue=m[oe];ue||(ue=new wo,m[oe]=ue);let at=u.getCameraImage(oe);ue.sourceTexture=at}}}}for(let tt=0;tt<w.length;tt++){let ct=M[tt],nt=w[tt];ct!==null&&nt!==void 0&&nt.update(ct,Z,c||o)}Q&&Q(k,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),d=null}let G=new ep;G.setAnimationLoop(ht),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}},Z_=new Zt,up=new ee;up.set(-1,0,0,0,1,0,0,0,1);function K_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ou(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(up),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J_(i,t,e,n){let s={},r={};function o(y,_){let v=_.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,_){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,b=v.length;M<b;M++){let S=v[M];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],M,C,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,v,w){if(p(y,_,v,w)===!0){let M=y.__offset,b=y.value;if(Array.isArray(b)){let S=0;for(let C=0;C<b.length;C++){let R=b[C],L=x(R,!0);u(R,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function p(y,_,v,w){let M=y.value,b=_+"_"+v;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],C=!1;for(let R=0;R<M.length;R++)f(M[R],S,R)===!0&&(C=!0);return C}return f(M,w,b)}function f(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let w=_[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let _=y.uniforms,v=0,w=16;for(let b=0,S=_.length;b<S;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,L=C.length;R<L;R++){let F=C[R],z=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(_[b])||Array.isArray(F.value),V=v;for(let A=0,W=z.length;A<W;A++){let N=z[A],q=x(N,D),Q=v%w,ht=Q%q.boundary,G=Q+ht;v+=ht,G!==0&&w-G<q.storage&&(v+=w-G),A===0&&(V=v),v+=q.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((v-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let M=v%w;return M>0&&(v+=w-M),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Q_(){return Ui===null&&(Ui=new Cr(j_,16,16,bs,bn),Ui.name="DFG_LUT",Ui.minFilter=vn,Ui.magFilter=vn,Ui.wrapS=Pn,Ui.wrapT=Pn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Dc=class{constructor(t={}){let{canvas:e=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=f,g=new Set([tc,Ql,jl]),m=new Set([Dn,Ai,kr,Ks,Zl,Kl]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,z=null,D=null,V=null;this._outputColorSpace=Je;let j=0,A=0,W=null,N=-1,q=null,Q=new Te,ht=new Te,G=null,k=new Bt(0),Z=0,tt=e.width,ct=e.height,nt=1,pt=null,re=null,Nt=new Te(0,0,tt,ct),oe=new Te(0,0,tt,ct),ue=!1,at=new ms,xt=new yl,mt=!1,Pt=!1,Tt=new Zt,se=new I,Ht=new Te,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ee(){return W===null?nt:1}let B=n;function nn(T,O){return e.getContext(T,O)}let de,Oe,St,tn,Xt,te,P,E,$,dt,lt,yt,wt,it,st,_t,U,rt,et,bt,gt,vt,Gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let O="webgl2";if(B=nn(O,T),B===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Qt("WebGLRenderer: "+T.message),T}function ce(){de=new hv(B),de.init(),gt=new q_(B,de),Oe=new Qy(B,de,t,gt),St=new W_(B,de),Oe.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),z=B.createFramebuffer(),D=B.createFramebuffer(),V=B.createFramebuffer(),tn=new fv(B),Xt=new P_,te=new X_(B,de,St,Xt,Oe,gt,tn),P=new cv(R),E=new mx(B),vt=new Jy(B,E),$=new uv(B,E,tn,vt),dt=new mv(B,$,E,vt,tn),rt=new pv(B,Oe,te),st=new tv(Xt),lt=new C_(R,P,de,Oe,vt,st),yt=new K_(R,Xt),wt=new L_,it=new O_(de),U=new Ky(R,P,St,dt,d,l),_t=new V_(R,dt,Oe),Gt=new J_(B,tn,Oe,St),et=new jy(B,de,tn),bt=new dv(B,de,tn),tn.programs=lt.programs,R.capabilities=Oe,R.extensions=de,R.properties=Xt,R.renderLists=wt,R.shadowMap=_t,R.state=St,R.info=tn}x!==Dn&&(C=new xv(x,e.width,e.height,a,s,r));let ft=new nd(R,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(T){T!==void 0&&(nt=T,this.setSize(tt,ct,!1))},this.getSize=function(T){return T.set(tt,ct)},this.setSize=function(T,O,J=!0){if(ft.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,ct=O,e.width=Math.floor(T*nt),e.height=Math.floor(O*nt),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(tt*nt,ct*nt).floor()},this.setDrawingBufferSize=function(T,O,J){tt=T,ct=O,nt=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Dn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,O,J,X){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,O,J,X),St.viewport(Q.copy(Nt).multiplyScalar(Ee()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,O,J,X){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,O,J,X),St.scissor(ht.copy(oe).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){St.setScissorTest(ue=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let X=0;if(T){let Y=!1;if(W!==null){let Et=W.texture.format;Y=g.has(Et)}if(Y){let Et=W.texture.type,Dt=m.has(Et),Mt=U.getClearColor(),Ct=U.getClearAlpha(),zt=Mt.r,ie=Mt.g,xe=Mt.b;Dt?(y[0]=zt,y[1]=ie,y[2]=xe,y[3]=Ct,B.clearBufferuiv(B.COLOR,0,y)):(_[0]=zt,_[1]=ie,_[2]=xe,_[3]=Ct,B.clearBufferiv(B.COLOR,0,_))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),U.dispose(),wt.dispose(),it.dispose(),te.dispose(),Xt.dispose(),P.dispose(),dt.dispose(),$.dispose(),vt.dispose(),Gt.dispose(),lt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Kd),ft.removeEventListener("sessionend",Jd),Cs.stop()};function Vt(T){T.preventDefault(),Fu("WebGLRenderer: Context Lost."),L=!0}function ae(){Fu("WebGLRenderer: Context Restored."),L=!1;let T=tn.autoReset,O=_t.enabled,J=_t.autoUpdate,X=_t.needsUpdate,Y=_t.type;ce(),tn.autoReset=T,_t.enabled=O,_t.autoUpdate=J,_t.needsUpdate=X,_t.type=Y}function At(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ne(T){let O=T.target;O.removeEventListener("dispose",Ne),mn(O)}function mn(T){os(T),Xt.remove(T)}function os(T){let O=Xt.get(T).programs;O!==void 0&&(O.forEach(function(J){lt.releaseProgram(J)}),T.isShaderMaterial&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,X,Y,Et){O===null&&(O=pe);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=$m(T,O,J,X,Y);St.setMaterial(X,Dt);let Ct=J.index,zt=1;if(X.wireframe===!0){if(Ct=$.getWireframeAttribute(J),Ct===void 0)return;zt=2}let ie=J.drawRange,xe=J.attributes.position,Ft=ie.start*zt,ye=(ie.start+ie.count)*zt;Et!==null&&(Ft=Math.max(Ft,Et.start*zt),ye=Math.min(ye,(Et.start+Et.count)*zt)),Ct!==null?(Ft=Math.max(Ft,0),ye=Math.min(ye,Ct.count)):xe!=null&&(Ft=Math.max(Ft,0),ye=Math.min(ye,xe.count));let sn=ye-Ft;if(sn<0||sn===1/0)return;vt.setup(Y,X,Mt,J,Ct);let Ge,Be=et;if(Ct!==null&&(Ge=E.get(Ct),Be=bt,Be.setIndex(Ge)),Y.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*Ee()),Be.setMode(B.LINES)):Be.setMode(B.TRIANGLES);else if(Y.isLine){let Tn=X.linewidth;Tn===void 0&&(Tn=1),St.setLineWidth(Tn*Ee()),Y.isLineSegments?Be.setMode(B.LINES):Y.isLineLoop?Be.setMode(B.LINE_LOOP):Be.setMode(B.LINE_STRIP)}else Y.isPoints?Be.setMode(B.POINTS):Y.isSprite&&Be.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Tn=Y._multiDrawStarts,Ut=Y._multiDrawCounts,Bn=Y._multiDrawCount,Ae=Ct?E.get(Ct).bytesPerElement:1,Ps=Xt.get(X).currentProgram.getUniforms();for(let An=0;An<Bn;An++)Ps.setValue(B,"_gl_DrawID",An),Be.render(Tn[An]/Ae,Ut[An])}else if(Y.isInstancedMesh)Be.renderInstances(Ft,sn,Y.count);else if(J.isInstancedBufferGeometry){let Tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Tn);Be.renderInstances(Ft,sn,Ut)}else Be.render(Ft,sn)};function Zd(T,O,J,X){F!==null&&T.isNodeMaterial&&F.setObject(X,T),mt===!0&&st.setState(T,J,!1),T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Jr(T,O,X),T.side=vs,T.needsUpdate=!0,Jr(T,O,X),T.side=un):Jr(T,O,X)}this.compile=function(T,O,J=null){J===null&&(J=T),F!==null&&F.renderStart(T,O,J),M=it.get(J),M.init(O),S.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,Pt),mt===!0&&st.setGlobalState(this.clippingPlanes,O),F!==null&&_t.render(M.state.shadowsArray,J,O);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let Mt=Et[Dt];Zd(Mt,J,O,Y),X.add(Mt)}else Zd(Et,J,O,Y),X.add(Et)}),M=S.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(T,O,J=null){let X=this.compile(T,O,J);return new Promise(Y=>{function Et(){if(X.forEach(function(Dt){let Ct=Xt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Dt)}),X.size===0){Y(T);return}setTimeout(Et,10)}de.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Eh=null;function Xm(T){Eh&&Eh(T)}function Kd(){Cs.stop()}function Jd(){Cs.start()}let Cs=new ep;Cs.setAnimationLoop(Xm),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){Eh=T,ft.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},ft.addEventListener("sessionstart",Kd),ft.addEventListener("sessionend",Jd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,O);let J=ft.enabled===!0&&ft.isPresenting===!0,X=C!==null&&(W===null||J)&&C.begin(R,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,W),M=it.get(T,S.length),M.init(O),M.state.textureUnits=te.getTextureUnits(),S.push(M),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?xt.setFromArrayCamera(O):at.setFromProjectionMatrix(Tt,di,O.reversedDepth),Pt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,Pt),w=wt.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&Th(Dt,O,-1/0,R.sortObjects)}Th(T,O,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(pt,re),ge=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ge&&U.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&st.beginShadows();let Y=M.state.shadowsArray;if(_t.render(Y,T,O),mt===!0&&st.endShadows(),(X&&C.hasRenderPass())===!1){let Dt=w.opaque,Mt=w.transmissive;if(M.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(Mt.length>0)for(let zt=0,ie=Ct.length;zt<ie;zt++){let xe=Ct[zt];Qd(Dt,Mt,T,xe)}ge&&U.render(T);for(let zt=0,ie=Ct.length;zt<ie;zt++){let xe=Ct[zt];jd(w,T,xe,xe.viewport)}}else Mt.length>0&&Qd(Dt,Mt,T,O),ge&&U.render(T),jd(w,T,O)}W!==null&&A===0&&(te.updateMultisampleRenderTarget(W),te.updateRenderTargetMipmap(W)),X&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),vt.resetDefaultState(),N=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],te.setTextureUnits(M.state.textureUnits),mt===!0&&st.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,F!==null&&F.renderEnd()};function Th(T,O,J,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Dt=O.isArrayCamera?xt:at;if(!T.frustumCulled||T.intersectsFrustum(Dt)){X&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);let Mt=dt.update(T),Ct=T.material;Ct.visible&&w.push(T,Mt,Ct,J,Ht.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=O.isArrayCamera?xt:at;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let Mt=dt.update(T),Ct=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ht.copy(Mt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ct)){let zt=Mt.groups;for(let ie=0,xe=zt.length;ie<xe;ie++){let Ft=zt[ie],ye=Ct[Ft.materialIndex];ye&&ye.visible&&w.push(T,Mt,ye,J,Ht.z,Ft,O)}}else Ct.visible&&w.push(T,Mt,Ct,J,Ht.z,null,O)}}}let Et=T.children;for(let Dt=0,Mt=Et.length;Dt<Mt;Dt++)Th(Et[Dt],O,J,X)}function jd(T,O,J,X){let{opaque:Y,transmissive:Et,transparent:Dt}=T;M.setupLightsView(J),mt===!0&&st.setGlobalState(R.clippingPlanes,J),X&&St.viewport(Q.copy(X)),Y.length>0&&Ca(Y,O,J),Et.length>0&&Ca(Et,O,J),Dt.length>0&&Ca(Dt,O,J),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Qd(T,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ft=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new $e(1,1,{generateMipmaps:!0,type:Ft?bn:Dn,minFilter:pi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Et=M.state.transmissionRenderTarget[X.id],Dt=X.viewport||Q;Et.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(k),Z=R.getClearAlpha(),Z<1&&R.setClearColor(16777215,.5),R.clear(),ge&&U.render(J);let ie=R.toneMapping;R.toneMapping=Fi;let xe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),mt===!0&&st.setGlobalState(R.clippingPlanes,X),Ca(T,J,X),te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ye=0,sn=O.length;ye<sn;ye++){let Ge=O[ye],{object:Be,geometry:Tn,material:Ut,group:Bn}=Ge;if(Ut.side===un&&Be.layers.test(X.layers)){let Ae=Ut.side;Ut.side=_n,Ut.needsUpdate=!0,tf(Be,J,X,Tn,Ut,Bn),Ut.side=Ae,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et))}R.setRenderTarget(Mt,Ct,zt),R.setClearColor(k,Z),xe!==void 0&&(X.viewport=xe),R.toneMapping=ie}function Ca(T,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Et=T.length;Y<Et;Y++){let Dt=T[Y],{object:Mt,geometry:Ct,group:zt}=Dt,ie=Dt.material;ie.allowOverride===!0&&X!==null&&(ie=X),Mt.layers.test(J.layers)&&tf(Mt,O,J,Ct,ie,zt)}}function tf(T,O,J,X,Y,Et){F!==null&&Y.isNodeMaterial&&F.setObject(T,Y),T.onBeforeRender(R,O,J,X,Y,Et),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,O,J,X,T,Et),Y.transparent===!0&&Y.side===un&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,R.renderBufferDirect(J,O,X,Y,T,Et),Y.side=vs,Y.needsUpdate=!0,R.renderBufferDirect(J,O,X,Y,T,Et),Y.side=un):R.renderBufferDirect(J,O,X,Y,T,Et),T.onAfterRender(R,O,J,X,Y,Et)}function ef(T){let O=0;for(let J of T)J.texture!==null&&O++;return O}function Jr(T,O,J){O.isScene!==!0&&(O=pe);let X=Xt.get(T),Y=M.state.lights,Et=M.state.shadowsArray,Dt=Y.state.version,Mt=lt.getParameters(T,Y.state,Et,O,J,M.state.lightProbeGridArray),Ct=lt.getProgramCacheKey(Mt),zt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=P.get(T.envMap||X.environment,ie),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Ne),zt=new Map,X.programs=zt,X.programVariants=new Map);let xe=zt.get(Ct);if(xe!==void 0){if(X.currentProgram===xe&&X.lightsStateVersion===Dt)return sf(T,Mt),xe}else Mt.uniforms=lt.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,J,Mt),T.onBeforeCompile(Mt,R),xe=lt.acquireProgram(Mt,Ct),zt.set(Ct,xe),X.uniforms=Mt.uniforms;let Ft=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=st.uniform),sf(T,Mt),X.needsLights=Zm(T),X.lightsStateVersion=Dt,X.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.lightProbe.value=Y.state.probe,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=ef(M.state.lightProbeGridArray),X.currentProgram=xe,X.uniformsList=null,xe}function qm(T,O,J,X,Y){let Et=Xt.get(T),Dt=Et.currentProgram.id+","+X+","+Y,Mt=Et.programVariants.get(Dt);return Mt===void 0?(Mt=Jr(T,O,J),Et.programVariants.set(Dt,Mt)):(Et.currentProgram=Mt,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=Y),Mt}function nf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Or.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function sf(T,O){let J=Xt.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function $m(T,O,J,X,Y){O.isScene!==!0&&(O=pe),te.resetTextureUnits();let Et=O.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Mt=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ve.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=P.get(X.envMap||Dt,Ct),ie=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,xe=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,sn=!!J.morphAttributes.color,Ge=Fi;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ge=R.toneMapping);let Be=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Tn=Be!==void 0?Be.length:0,Ut=Xt.get(X),Bn=M.state.lights;if(mt===!0&&(Pt===!0||T!==q)){let Ke=T===q&&X.id===N;st.setState(X,T,Ke)}let Ae=!1,Ps=!1;X.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Bn.state.version||Y.isBatchedMesh&&Ut.batching===!1||!Y.isBatchedMesh&&Ut.batching===!0||Y.isBatchedMesh&&Ut.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ut.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ut.instancing===!1||!Y.isInstancedMesh&&Ut.instancing===!0||Y.isSkinnedMesh&&Ut.skinning===!1||!Y.isSkinnedMesh&&Ut.skinning===!0||Y.isInstancedMesh&&Ut.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ut.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ut.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ut.instancingMorph===!1&&Y.morphTexture!==null||Ut.envMap!==zt||X.fog===!0&&Ut.fog!==Et||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==st.numPlanes||Ut.numIntersection!==st.numIntersection)||Ut.vertexAlphas!==ie||Ut.vertexTangents!==xe||Ut.morphTargets!==Ft||Ut.morphNormals!==ye||Ut.morphColors!==sn||Ut.morphTargetsCount!==Tn||Ut.numLightProbeGrids!==ef(M.state.lightProbeGridArray)?Ae=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Ge)&&(Ps=!0):(Ae=!0,Ut.__version=X.version);let An=Ut.currentProgram;(Ae===!0||Ps===!0)&&(An=Ps===!0?qm(X,O,Y,Mt,Ge):Jr(X,O,Y),F&&X.isNodeMaterial&&F.onUpdateProgram(X,An,Ut));let Pa=!1,as=!1,Is=!1,Se=An.getUniforms(),Sn=Ut.uniforms;if(St.useProgram(An.program)&&(Pa=!0,as=!0,Is=!0),X.id!==N&&(N=X.id,as=!0),Pa||q!==T){St.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(B,"projectionMatrix",T.projectionMatrix),Se.setValue(B,"viewMatrix",T.matrixWorldInverse);let gn=Se.map.cameraPosition;gn!==void 0&&gn.setValue(B,se.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&Se.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,as=!0,Is=!0)}if(Ut.needsLights&&(Bn.state.sunShadowMap.length>0&&Se.setValue(B,"sunShadowMap",Bn.state.sunShadowMap,te),Bn.state.directionalShadowMap.length>0&&Se.setValue(B,"directionalShadowMap",Bn.state.directionalShadowMap,te),Bn.state.spotShadowMap.length>0&&Se.setValue(B,"spotShadowMap",Bn.state.spotShadowMap,te),Bn.state.pointShadowMap.length>0&&Se.setValue(B,"pointShadowMap",Bn.state.pointShadowMap,te)),Y.isSkinnedMesh){Se.setOptional(B,Y,"bindMatrix"),Se.setOptional(B,Y,"bindMatrixInverse");let Ke=Y.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Se.setValue(B,"boneTexture",Ke.boneTexture,te))}Y.isBatchedMesh&&(Se.setOptional(B,Y,"batchingTexture"),Se.setValue(B,"batchingTexture",Y._matricesTexture,te),Se.setOptional(B,Y,"batchingIdTexture"),Se.setValue(B,"batchingIdTexture",Y._indirectTexture,te),Se.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Se.setValue(B,"batchingColorTexture",Y._colorsTexture,te));let vi=J.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&rt.update(Y,J,An),(as||Ut.receiveShadow!==Y.receiveShadow)&&(Ut.receiveShadow=Y.receiveShadow,Se.setValue(B,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Q_()),as){if(Se.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&Ym(Sn,Is),Et&&X.fog===!0&&yt.refreshFogUniforms(Sn,Et),yt.refreshMaterialUniforms(Sn,X,nt,ct,M.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ke=v,gn=0;for(let Gi of M.state.lightProbeGridArray)Gi.texture!==null&&(Ke.textures[gn]=Gi.texture,Ke.min[gn]=Gi.boundingBox.min,Ke.max[gn]=Gi.boundingBox.max,Ke.resolution[gn]=Gi.resolution,gn++);for(let Gi in Ke)Ke[Gi].length=gn;Sn.probesSH.value=Ke.textures,Sn.probesMin.value=Ke.min,Sn.probesMax.value=Ke.max,Sn.probesResolution.value=Ke.resolution}Or.upload(B,nf(Ut),Sn,te)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Or.upload(B,nf(Ut),Sn,te),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(B,"center",Y.center),Se.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Se.setValue(B,"normalMatrix",Y.normalMatrix),Se.setValue(B,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ke=X.uniformsGroups;for(let gn=0,Gi=Ke.length;gn<Gi;gn++){let of=Ke[gn];Gt.update(of,An),Gt.bind(of,An)}}return An}function Ym(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Zm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,O,J){let X=Xt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=O,Xt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=Xt.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){W=T,j=O,A=J;let X=null,Y=!1,Et=!1;if(T){let Mt=Xt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),Q.copy(T.viewport),ht.copy(T.scissor),G=T.scissorTest,St.viewport(Q),St.scissor(ht),St.setScissorTest(G),N=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(Mt.__hasExternalTextures)te.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(Mt.__boundDepthTexture!==ie){if(ie!==null&&Xt.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);let zt=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?X=zt[O][J]:X=zt[O],Y=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?X=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[J]:X=zt,Q.copy(T.viewport),ht.copy(T.scissor),G=T.scissorTest}else Q.copy(Nt).multiplyScalar(nt).floor(),ht.copy(oe).multiplyScalar(nt).floor(),G=ue;if(J!==0&&(X=z),St.bindFramebuffer(B.FRAMEBUFFER,X)&&St.drawBuffers(T,X),St.viewport(Q),St.scissor(ht),St.setScissorTest(G),Y){let Mt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,J)}else if(Et){let Mt=O;for(let Ct=0;Ct<T.textures.length;Ct++){let zt=Xt.get(T.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,J,Mt)}}else if(T!==null&&J!==0){let Mt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,J)}N=-1};function rf(T){let O=Xt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Oe.textureFormatReadable(T.format),O.__typeReadable=Oe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,X,Y,Et,Dt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){St.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let zt=T.textures[Mt],ie=zt.format,xe=zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ft=rf(zt);if(Ft.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y&&B.readPixels(O,J,X,Y,gt.convert(ie),gt.convert(xe),Et)}finally{let zt=W!==null?Xt.get(W).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,X,Y,Et,Dt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y){St.bindFramebuffer(B.FRAMEBUFFER,Ct);let zt=T.textures[Mt],ie=zt.format,xe=zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ft=rf(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(O,J,X,Y,gt.convert(ie),gt.convert(xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let sn=W!==null?Xt.get(W).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,sn);let Ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await S0(B,Ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ye),B.deleteSync(Ge),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(T.image.width*X),Et=Math.floor(T.image.height*X),Dt=O!==null?O.x:0,Mt=O!==null?O.y:0;te.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Dt,Mt,Y,Et),St.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,X=null,Y=0,Et=0){let Dt,Mt,Ct,zt,ie,xe,Ft,ye,sn,Ge=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(J!==null)Dt=J.max.x-J.min.x,Mt=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,ie=J.min.y,xe=J.isBox3?J.min.z:0;else{let Se=Math.pow(2,-Y);Dt=Math.floor(Ge.width*Se),Mt=Math.floor(Ge.height*Se),T.isDataArrayTexture?Ct=Ge.depth:T.isData3DTexture?Ct=Math.floor(Ge.depth*Se):Ct=1,zt=0,ie=0,xe=0}X!==null?(Ft=X.x,ye=X.y,sn=X.z):(Ft=0,ye=0,sn=0);let Be=gt.convert(O.format),Tn=gt.convert(O.type),Ut;O.isData3DTexture?(te.setTexture3D(O,0),Ut=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Ut=B.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Ut=B.TEXTURE_2D),St.activeTexture(B.TEXTURE0),St.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),St.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),St.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Bn=St.getParameter(B.UNPACK_ROW_LENGTH),Ae=St.getParameter(B.UNPACK_IMAGE_HEIGHT),Ps=St.getParameter(B.UNPACK_SKIP_PIXELS),An=St.getParameter(B.UNPACK_SKIP_ROWS),Pa=St.getParameter(B.UNPACK_SKIP_IMAGES);St.pixelStorei(B.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),St.pixelStorei(B.UNPACK_SKIP_ROWS,ie),St.pixelStorei(B.UNPACK_SKIP_IMAGES,xe);let as=T.isDataArrayTexture||T.isData3DTexture,Is=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Se=Xt.get(T),Sn=Xt.get(O),vi=Xt.get(Se.__renderTarget),Ke=Xt.get(Sn.__renderTarget);St.bindFramebuffer(B.READ_FRAMEBUFFER,vi.__webglFramebuffer),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let gn=0;gn<Ct;gn++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,Y,xe+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,Et,sn+gn)),B.blitFramebuffer(zt,ie,zt+Dt,ie+Mt,Ft,ye,Ft+Dt,ye+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Xt.has(T)){let Se=Xt.get(T),Sn=Xt.get(O);St.bindFramebuffer(B.READ_FRAMEBUFFER,D),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let vi=0;vi<Ct;vi++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.__webglTexture,Y,xe+vi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,Y),Is?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Et,sn+vi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Et),Y!==0?B.blitFramebuffer(zt,ie,zt+Dt,ie+Mt,Ft,ye,Ft+Dt,ye+Mt,B.COLOR_BUFFER_BIT,B.NEAREST):Is?B.copyTexSubImage3D(Ut,Et,Ft,ye,sn+vi,zt,ie,Dt,Mt):B.copyTexSubImage2D(Ut,Et,Ft,ye,zt,ie,Dt,Mt);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ut,Et,Ft,ye,sn,Dt,Mt,Ct,Be,Tn,Ge.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,Et,Ft,ye,sn,Dt,Mt,Ct,Be,Ge.data):B.texSubImage3D(Ut,Et,Ft,ye,sn,Dt,Mt,Ct,Be,Tn,Ge):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Ft,ye,Dt,Mt,Be,Tn,Ge.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Ft,ye,Ge.width,Ge.height,Be,Ge.data):B.texSubImage2D(B.TEXTURE_2D,Et,Ft,ye,Dt,Mt,Be,Tn,Ge);St.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),St.pixelStorei(B.UNPACK_SKIP_PIXELS,Ps),St.pixelStorei(B.UNPACK_SKIP_ROWS,An),St.pixelStorei(B.UNPACK_SKIP_IMAGES,Pa),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ut),St.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){j=0,A=0,W=null,St.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ai=new Set,be={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Kn=new Set,id=null,dp=()=>{};function fp(i){dp=i}function pp(i){id=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ai.has(t.code)||Kn.add(t.code),ai.add(t.code),dp(t))}),addEventListener("keyup",t=>ai.delete(t.code)),addEventListener("blur",()=>{ai.clear(),be.down=be.right=!1}),addEventListener("mousemove",t=>{be.locked&&(be.dx+=t.movementX,be.dy+=t.movementY)}),addEventListener("mousedown",t=>{be.locked&&(t.button===0&&(be.down=!0,be.pressed=!0),t.button===2&&(be.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(be.down=!1),t.button===2&&(be.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{be.locked=document.pointerLockElement===id,be.locked||(be.down=be.right=!1)})}function sd(){try{let i=id.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function rd(){document.pointerLockElement&&document.exitPointerLock()}function mp(){be.dx=be.dy=0,be.pressed=!1,Kn.clear()}var Qi=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Jt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u5B50\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0},a556:{name:"5.56 \u5B50\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1},a12:{name:"12 \u53F7\u9730\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0},a762:{name:"7.62 \u5B50\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40,cut:.3}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70,cut:.5}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100,cut:.62}},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},Ms={solstice:{id:"solstice",name:"\u81F3\u65E5\u9152\u5E97 \xB7 47F \u7A7A\u4E2D\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},Gn={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},gp={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},ta={body:.1,head:.16,pause:.08},xp=6,ea={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,bag2:2}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},yp={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},vp={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",loot:{a9:30,band:16,medkit:10,cash:10,watch:2},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",loot:{a556:30,medkit:14,ssd:8,goldbar:2,stim:6},color:5906196}},_p=["p9","vesper","breaker","halcyon","marrow","a9","a12","a556","a762","vest1","vest2","vest3","bag1","bag2","bag3","band","medkit","stim"],na=1,bp=900,Mp=[2,2],Sp=[4,1];var t2=Date.now()%1e6,e2=()=>"i"+(t2++).toString(36);function pn(i,t={}){let e=Jt[i];if(!e)throw new Error("unknown item "+i);let n={id:e2(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mag=Gn[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur),Object.assign(n,t)}var Ue=i=>Jt[i.key],ts=i=>i.rot?Ue(i).h:Ue(i).w,Qs=i=>i.rot?Ue(i).w:Ue(i).h;function Ci(i){let t=Ue(i),e=t.value;return t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),Math.round(e)}function Oi(i,t){return{w:i,h:t,items:[]}}function ia(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let o of i.items){if(o.item===r)continue;let a=ts(o.item),l=Qs(o.item);if(n<o.x+a&&n+t>o.x&&s<o.y+l&&s+e>o.y)return!1}return!0}function sa(i,t,e,n){i.items.push({item:t,x:e,y:n})}function li(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function wp(i,t){return i.items.find(e=>e.item===t)}function n2(i,t){for(let e of[t.rot,!t.rot]){let n=Ue(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let o=0;o<=i.h-r;o++)for(let a=0;a<=i.w-s;a++)if(ia(i,s,r,a,o))return{x:a,y:o,rot:e}}return null}function Fe(i,t){let e=Ue(t);if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let o=Math.min(r,t.qty);if(s.item.qty+=o,t.qty-=o,t.qty<=0)return!0}let n=n2(i,t);return n?(t.rot=n.rot,sa(i,t,n.x,n.y),!0):!1}function Pi(i){return i.items.reduce((t,e)=>t+Ci(e.item),0)}function Uc(i,t){let e=0;for(let n of i)for(let s of n.items){let r=Ue(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function Ep(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){let o=Ue(r.item);if(o.type!=="ammo"||o.caliber!==t)continue;let a=Math.min(e-n,r.item.qty);if(r.item.qty-=a,n+=a,r.item.qty<=0&&li(s,r.item),n>=e)return n}return n}function Tp(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function Ap(i,t=Math.random,e=0){let n=ea[i],s=Oi(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let o=0;o<r;o++){let a=Tp(n.table,t),l=pn(a);Jt[a].stack&&(l.qty=Math.max(1,Math.round(Jt[a].stack*(.25+t()*.5)))),Jt[a].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Jt[a].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),Fe(s,l)}return s}function Rp(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=Tp(i,e),o=pn(r);Jt[r].stack&&(o.qty=Math.max(1,Math.round(Jt[r].stack*(.2+e()*.5)))),n.push(o)}return n}var Cp="gh-extract-save-v1",i2=10,od=30;function ad(){return{primary:null,sidearm:null,armor:null,backpack:null,pockets:Oi(...Sp),secure:Oi(...Mp)}}function En(i){return i?(i.grid||(i.grid=Oi(...Jt[i.key].grid)),i.grid):null}function s2(){let i={money:25e3,stash:Oi(i2,od),loadout:ad(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=pn("p9"),i.loadout.backpack=pn("bag1");let t=pn("a9");t.qty=45,Fe(i.loadout.pockets,t),Fe(i.loadout.pockets,pn("band")),Fe(i.stash,pn("vesper"));let e=pn("a9");return Fe(i.stash,e),Fe(i.stash,pn("medkit")),i}var tr=null;function Pp(){try{let i=localStorage.getItem(Cp);if(i)return tr=JSON.parse(i),r2(tr),tr}catch{}return tr||(tr=s2()),tr}function Ss(i){tr=i;try{localStorage.setItem(Cp,JSON.stringify(i))}catch{}}function r2(i){let t=e=>{e&&(e.items=e.items.filter(n=>Jt[n.item.key]))};t(i.stash),t(i.loadout.pockets),t(i.loadout.secure);for(let e of["primary","sidearm","armor","backpack"])i.loadout[e]&&!Jt[i.loadout[e].key]&&(i.loadout[e]=null);i.loadout.backpack&&t(En(i.loadout.backpack)),i.stash.h<od&&(i.stash.h=od)}function Ip(i){let t=i.loadout;t.sidearm||(t.sidearm=pn("p9"));let e=pn("a9");e.qty=30,Fe(t.pockets,e),Fe(t.pockets,pn("band"))}function o2(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ld={lobby:{name:"\u7A7A\u4E2D\u5927\u5802",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function kc(i,t="solstice"){let e=t==="matrix",n=o2(i),s=(A,W)=>A+Math.floor(n()*(W-A+1)),r=new Uint8Array(2116).fill(1),o=(A,W)=>A<0||W<0||A>=46||W>=46?1:r[W*46+A],a=(A,W,N)=>{A>0&&W>0&&A<45&&W<45&&(r[W*46+A]=N)},l=new Uint32Array(2116).fill(e?1713190:8006434),c=new Uint8Array(2116).fill(e?2:0),h=[];(function A(W,N,q,Q,ht){let G=q>=14,k=Q>=14;if(ht>4||!G&&!k||ht>2&&n()<.18){h.push({x:W,y:N,w:q,h:Q});return}if(G&&(!k||q>Q?!0:n()<.5)){let tt=s(6,q-7);A(W,N,tt,Q,ht+1),A(W+tt,N,q-tt,Q,ht+1)}else{let tt=s(6,Q-7);A(W,N,q,tt,ht+1),A(W,N+tt,q,Q-tt,ht+1)}})(1,1,44,44,0);let u=h.map((A,W)=>{let N=Math.max(4,A.w-s(2,3)),q=Math.max(4,A.h-s(2,3)),Q=A.x+1+Math.floor(n()*Math.max(1,A.w-N-1)),ht=A.y+1+Math.floor(n()*Math.max(1,A.h-q-1));return{id:W,x:Q,y:ht,w:N,h:q,cx:Q+N/2,cy:ht+q/2}});for(let A of u)for(let W=A.y;W<A.y+A.h;W++)for(let N=A.x;N<A.x+A.w;N++)a(N,W,0);let p=(A,W)=>{let N=Math.floor(A.cx),q=Math.floor(A.cy),Q=Math.floor(W.cx),ht=Math.floor(W.cy),G=n()<.5,k=(Z,tt)=>{for(let ct=0;ct<2;ct++)for(let nt=0;nt<2;nt++)o(Z+nt,tt+ct)===1&&(a(Z+nt,tt+ct,0),l[(tt+ct)*46+Z+nt]=e?1713190:8006434,c[(tt+ct)*46+Z+nt]=e?2:0)};if(G){for(;N!==Q;)k(N,q),N+=Math.sign(Q-N);for(;q!==ht;)k(N,q),q+=Math.sign(ht-q)}else{for(;q!==ht;)k(N,q),q+=Math.sign(ht-q);for(;N!==Q;)k(N,q),N+=Math.sign(Q-N)}k(N,q)},f=[...u].sort((A,W)=>A.cx+A.cy*.7-(W.cx+W.cy*.7));for(let A=1;A<f.length;A++)p(f[A-1],f[A]);for(let A=0;A<3;A++){let W=u[s(0,u.length-1)],N=u[s(0,u.length-1)];W!==N&&p(W,N)}let d=[...u].sort((A,W)=>W.w*W.h-A.w*A.h);d[0].type=e?"dome":"lobby";let x=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],g=d.slice(1);g.sort((A,W)=>A.w*A.h-W.w*W.h),g[0].type="vault";for(let A of g.slice(1))A.type=x.length>1&&n()<.7?x.splice(s(0,x.length-2),1)[0]:e?"bridge":"room";let m={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let A of u){A.type||(A.type=e?"bridge":"room"),A.type==="vault"&&A!==g[0]&&(A.type=e?"server":"room"),A.name=e&&m[A.type]||ld[A.type].name;for(let W=A.y;W<A.y+A.h;W++)for(let N=A.x;N<A.x+A.w;N++)l[W*46+N]=ld[A.type].floor,c[W*46+N]=ld[A.type].hard??(e?2:0)}let y=[],_=[],v=A=>{let W=[];for(let N=A.y;N<A.y+A.h;N++)for(let q=A.x;q<A.x+A.w;q++){if(o(q,N)!==0)continue;let Q=o(q,N-1)===1,ht=o(q,N+1)===1,G=o(q-1,N)===1,k=o(q+1,N)===1;if(!(Q||ht||G||k))continue;let Z=!1;for(let tt=-1;tt<=1;tt++)for(let ct=-1;ct<=1;ct++){let nt=q+ct,pt=N+tt;(nt<A.x||pt<A.y||nt>=A.x+A.w||pt>=A.y+A.h)&&o(nt,pt)===0&&(Z=!0)}Z||W.push({x:q,y:N,face:Q?0:ht?2:G?3:1})}return W},w=A=>A.length?A.splice(s(0,A.length-1),1)[0]:null,M=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},b=e?{dome:["pillar","plinth","bench","serverbank","holo","coolpod"],server:["serverbank","coolpod","coolpod","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["robotarm","robotarm","coolpod","holo","locker"],gallery:["plinth","plinth","bench","holo"],office:["desk","serverbank","robotarm"],security:["desk","locker"],vault:["pillar","plinth","serverbank","coolpod"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]};for(let A of u){let W=v(A),N=Math.min(M[A.type].length,1+Math.floor(A.w*A.h/22));for(let Q=0;Q<N;Q++){let ht=w(W);if(!ht)break;a(ht.x,ht.y,3),_.push({x:ht.x,y:ht.y,face:ht.face,kind:M[A.type][Q%M[A.type].length],room:A.id})}let q=Math.floor(A.w*A.h/16);for(let Q=0;Q<q;Q++){let ht=b[A.type][s(0,b[A.type].length-1)],G=ht==="pillar"||ht==="shelf"||ht==="locker"||ht==="serverbank"||ht==="coolpod",k;if(ht==="pillar"||ht==="plinth"||ht==="table"||ht==="sofa"||ht==="stool"||ht==="planter"||ht==="holo"){let Z=s(A.x+1,A.x+A.w-2),tt=s(A.y+1,A.y+A.h-2);if(o(Z,tt)!==0)continue;k={x:Z,y:tt,face:s(0,3)}}else k=w(W);k&&(a(k.x,k.y,G?2:3),y.push({x:k.x,y:k.y,face:k.face,kind:ht,tall:G}))}}a2(r,y,_,o);let S=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u897F\u4FA7\u6D88\u9632\u68AF","\u8D27\u8FD0\u7535\u68AF","\u5C4B\u9876\u76F4\u5347\u673A\u576A","\u540E\u53A8\u5783\u573E\u901A\u9053","\u89C2\u666F\u53F0\u7EF3\u964D\u70B9"],C=[];for(let A=1;A<45;A++)for(let W=1;W<45;W++)o(W,A)===0&&C.push({x:W,y:A});let R=A=>Math.min(A.x,A.y,45-A.x,45-A.y),L=C.filter(A=>R(A)<7&&o(A.x+1,A.y)===0&&o(A.x,A.y+1)===0&&o(A.x+1,A.y+1)===0),F=[];for(let A=0;A<4&&L.length;A++){let W=null,N=-1;for(let q=0;q<60;q++){let Q=L[s(0,L.length-1)],ht=99;for(let G of F)ht=Math.min(ht,Math.hypot(G.x-Q.x,G.y-Q.y));ht>N&&(N=ht,W=Q)}F.push({x:W.x+1,y:W.y+1,name:S[A],active:!0})}let z=[...F].sort(()=>n()-.5).slice(0,Math.max(0,F.length-2));for(let A of z)A.active=!1;let D=F.filter(A=>A.active),V=null,j=-1;for(let A=0;A<200;A++){let W=C[s(0,C.length-1)],N=99;for(let q of D)N=Math.min(N,Math.hypot(q.x-W.x,q.y-W.y));N>j&&o(W.x,W.y)===0&&(j=N,V=W)}return{seed:i,theme:t,g:r,at:o,floorCol:l,floorHard:c,rooms:u,props:y,containers:_,extracts:F,spawn:V,floorCells:C,rng:n}}function a2(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let a=0;a<2116;a++)if(i[a]===0){r=a;break}let o=()=>{let a=0;for(let l=0;l<2116;l++)i[l]===0&&a++;return a};for(let a=0;a<6;a++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let u=l.pop(),p=u%46,f=u/46|0;for(let[d,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=(f+x)*46+p+d;!s[g]&&i[g]===0&&(s[g]=1,c++,l.push(g))}}if(c===o())return;let h=!1;for(let u=t.length-1;u>=0;u--){let p=t[u],f=p.y*46+p.x,d=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(p.y+m)*46+p.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[f]=0,t.splice(u,1),h=!0)}if(!h)for(let u=e.length-1;u>=0;u--){let p=e[u],f=p.y*46+p.x,d=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(p.y+m)*46+p.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[f]=0,e.splice(u,1),h=!0)}if(!h)return}}var ci=i=>i!==0;function l2(i,t,e,n,s,r,o,a){let l=-1/0,c=1/0;for(let[h,u,p,f]of[[i,e,s,o],[t,n,r,a]]){if(Math.abs(u)<1e-9){if(h<p||h>f)return-1;continue}let d=(p-h)/u,x=(f-h)/u;if(d>x&&([d,x]=[x,d]),l=Math.max(l,d),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function cd(i,t,e,n,s,r){let o=Math.floor(t/2),a=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,h=Math.abs(2/(n||1e-9)),u=Math.abs(2/(s||1e-9)),p=(n>0?(o+1)*2-t:t-o*2)/Math.abs(n||1e-9),f=(s>0?(a+1)*2-e:e-a*2)/Math.abs(s||1e-9),d=0,x=r,g=(m,y)=>{let _=i.colGrid&&m>=0&&y>=0&&m<46&&y<46?i.colGrid[y*46+m]:null;if(_)for(let v of _){if(!v.tall)continue;let w=l2(t,e,n,s,v.x0,v.z0,v.x1,v.z1);w>=0&&w<x&&(x=w)}};for(i.at(o,a)===2&&g(o,a);d<x&&(p<f?(d=p,p+=h,o+=l):(d=f,f+=u,a+=c),!(d>=x));){let m=i.at(o,a);if(m===1)return Math.min(d,x);if(m===2){if(!i.colGrid)return Math.min(d,x);g(o,a)}}return x}function ra(i,t,e,n,s){let r=n-t,o=s-e,a=Math.hypot(r,o);return a<.01?!0:cd(i,t,e,r/a,o/a,a)>=a-.05}function Lp(i,t,e,n,s){if(ci(i.at(n,s))){let x=null,g=1e9;for(let m=-2;m<=2;m++)for(let y=-2;y<=2;y++)if(!ci(i.at(n+y,s+m))){let _=y*y+m*m;_<g&&(g=_,x=[n+y,s+m])}if(!x)return null;[n,s]=x}let r=[],o=new Float32Array(2116).fill(1e9),a=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,h=s*46+n;o[c]=0;let u=x=>{let g=x%46,m=x/46|0,y=Math.abs(g-n),_=Math.abs(m-s);return Math.max(y,_)+.41*Math.min(y,_)};r.push([u(c),c]);let p=0;for(;r.length&&p++<4e3;){let x=0;for(let _=1;_<r.length;_++)r[_][0]<r[x][0]&&(x=_);let[,g]=r.splice(x,1)[0];if(g===h)break;if(l[g])continue;l[g]=1;let m=g%46,y=g/46|0;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){if(!v&&!_)continue;let w=m+v,M=y+_;if(ci(i.at(w,M))||v&&_&&(ci(i.at(m+v,y))||ci(i.at(m,y+_))))continue;let b=M*46+w,S=o[g]+(v&&_?1.414:1);S<o[b]&&(o[b]=S,a[b]=g,r.push([S+u(b),b]))}}if(a[h]<0&&c!==h)return null;let f=[],d=h;for(;d!==c&&d>=0;)f.push([(d%46+.5)*2,((d/46|0)+.5)*2]),d=a[d];return f.reverse()}function oa(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function er(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let d=Dp(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Dp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let d=0;d<e;d++){let x=h.getComponent(p,d);a.setComponent(p+u,d,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var aa=new I;function gi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(t),aa[n]=0,aa.normalize();let c=.5*o/(o+a),h=1-aa.angleTo(i)/l;return Math.sign(aa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ws=class i extends on{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,x=new I,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/d)){case 0:x.set(1,0,0),f[y+0]=gi(x,c,"z","y",r,n),f[y+1]=1-gi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-gi(x,c,"z","y",r,n),f[y+1]=1-gi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-gi(x,c,"x","z",r,t),f[y+1]=gi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-gi(x,c,"x","z",r,t),f[y+1]=1-gi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-gi(x,c,"x","y",r,t),f[y+1]=1-gi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=gi(x,c,"x","y",r,t),f[y+1]=1-gi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Jn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let p=0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++)p+=r[(h+f+i)%i*i+(u+d+i)%i];c[h*i+u]=p/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let o=1e9,a=-1e9;for(let l of r)l<o&&(o=l),l>a&&(a=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-o)/(a-o||1);return r}function Np(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),o=r.createImageData(i,i);for(let a=0;a<i*i;a++){let l=t(a);o.data[a*4]=l[0],o.data[a*4+1]=l[1],o.data[a*4+2]=l[2],o.data[a*4+3]=255}return r.putImageData(o,0,0),jn(s,e,n)}function jn(i,t=1,e=!1){let n=new Yn(i);return n.wrapS=n.wrapT=ps,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=Je),n}function Vn(i,t,e=2,n=1){return Np(t,s=>{let r=s%t,o=s/t|0,a=i[o*t+(r+1)%t]-i[o*t+(r-1+t)%t],l=i[(o+1)%t*t+r]-i[(o-1+t)%t*t+r],c=-a*e,h=-l*e,u=Math.hypot(c,h,1);return[(c/u*.5+.5)*255,(h/u*.5+.5)*255,(1/u*.5+.5)*255]},n)}function Es(i,t,e,n,s=1){return Np(t,r=>{let o=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[o,o,o]},s)}function Ts(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),jn(s,n,!0)}var Un=ut,Oc=null;function gd(){if(Oc)return Oc;let i=128,t=Jn(i,{blur:1}),e=Jn(i,{blur:1,dots:2600}),n=Jn(i,{blur:0,fn:(m,y)=>(Math.sin(m*Math.PI/2)*.5+.5)*(Math.sin(y*Math.PI/2+(m>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Vn(t,i,.7,30),r=Es(t,i,.55,.16,30),o=Vn(e,i,3,26),a=Es(e,i,.8,.2,26),l=Vn(n,i,2.2,40),c=Ts(256,256,(m,y,_)=>{m.fillStyle="#5b3420",m.fillRect(0,0,y,_);for(let v=0;v<90;v++){let w=Math.random()*_,M=2+Math.random()*5,b=.01+Math.random()*.02,S=Math.random()*6;m.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,m.lineWidth=.6+Math.random()*1.8,m.beginPath();for(let C=0;C<=y;C+=4)m.lineTo(C,w+Math.sin(C*b+S)*M);m.stroke()}},7),h=Ts(256,256,(m,y,_)=>{m.fillStyle="#272d35",m.fillRect(0,0,y,_);let v=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let w=0;w<80;w++){m.fillStyle=v[w%v.length],m.globalAlpha=.88,m.beginPath();let M=Math.random()*y,b=Math.random()*_,S=8+Math.random()*22;for(let C=0;C<9;C++){let R=C/9*6.283,L=S*(.5+Math.random()*.6);m.lineTo(M+Math.cos(R)*L*1.4,b+Math.sin(R)*L)}m.fill()}m.globalAlpha=1},5),u=Ts(256,256,(m,y,_)=>{m.fillStyle="#4e5258",m.fillRect(0,0,y,_),m.strokeStyle="rgba(20,22,25,0.35)",m.lineWidth=2;for(let v=0;v<_;v+=64)m.beginPath(),m.moveTo(0,v),m.lineTo(y,v),m.stroke();for(let v=0;v<y;v+=64)m.beginPath(),m.moveTo(v,0),m.lineTo(v,_),m.stroke();m.strokeStyle="#c4c9cf",m.lineWidth=2,m.setLineDash([7,5]);for(let v=14;v<_;v+=64)m.beginPath(),m.moveTo(4,v),m.lineTo(y-4,v),m.stroke();for(let v=14;v<y;v+=64)m.beginPath(),m.moveTo(v,4),m.lineTo(v,_-4),m.stroke();m.setLineDash([])},6),p=Ts(128,128,(m,y,_)=>{m.fillStyle="#040a0b",m.fillRect(0,0,y,_),m.strokeStyle="#44e6d2",m.lineWidth=2.2,m.beginPath(),m.arc(64,64,54,0,7),m.stroke(),m.strokeStyle="rgba(68,230,210,0.28)",m.lineWidth=1.2,m.beginPath(),m.arc(64,64,42,0,7),m.stroke();for(let v=0;v<12;v++){let w=v*Math.PI/6;m.strokeStyle=v%3===0?"#7ef2e2":"#257a72",m.lineWidth=v%3===0?2.2:1.2,m.beginPath(),m.moveTo(64+Math.cos(w)*44,64+Math.sin(w)*44),m.lineTo(64+Math.cos(w)*51,64+Math.sin(w)*51),m.stroke()}m.strokeStyle="#8af5e6",m.lineWidth=2.5,m.lineCap="round",m.beginPath(),m.moveTo(64,64),m.lineTo(64,34),m.stroke(),m.beginPath(),m.moveTo(64,64),m.lineTo(88,76),m.stroke(),m.fillStyle="#44e6d2",m.beginPath(),m.arc(64,64,3.5,0,7),m.fill()},1);p.wrapS=p.wrapT=Pn,p.repeat.set(1,1);let f=Ts(128,64,(m,y,_)=>{m.fillStyle="#1e2024",m.fillRect(0,0,y,_),m.strokeStyle="#363a42",m.lineWidth=2,m.strokeRect(2,2,y-4,_-4),m.fillStyle="#e2e6ec",m.font="bold 20px sans-serif",m.textAlign="center",m.fillText("GH-HOLO",y/2,30),m.font="bold 13px monospace",m.fillStyle="#aeb6c2",m.fillText("UP \u25B8  |  R \u25B8",y/2,50)},1);f.wrapS=f.wrapT=Pn,f.repeat.set(1,1);let d=Ts(128,32,(m,y,_)=>{m.clearRect(0,0,y,_),m.font="bold 18px monospace",m.fillStyle="rgba(190,200,206,0.75)",m.textBaseline="middle",m.fillText("P9 \xB7 GH-0417",4,_/2)},1);d.wrapS=d.wrapT=Pn,d.repeat.set(1,1);let x=m=>new hn(m),g=m=>x({color:m,metalness:.05,roughness:.88,roughnessMap:a,normalMap:o,normalScale:new Un(.45,.45)});return Oc={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Un(.25,.25)}),alum:x({color:2895926,metalness:.78,roughness:.56,roughnessMap:r,normalMap:s,normalScale:new Un(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:un}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new Un(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new Un(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:o,normalScale:new Un(1.4,1.4)}),stipTan:x({color:8153679,metalness:.05,roughness:.95,normalMap:o,normalScale:new Un(1.6,1.6)}),stipOdg:x({color:4475445,metalness:.05,roughness:.95,normalMap:o,normalScale:new Un(1.6,1.6)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:d,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Un(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:u,color:11580602,roughness:.88,normalMap:l,normalScale:new Un(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new Un(.35,.35)}),sleeve:x({map:h,roughness:.94,normalMap:l,normalScale:new Un(.65,.65)}),lcd:x({map:p,emissiveMap:p,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:f,roughness:.45,metalness:.5}),dot:new Ce({color:16722458}),trit:new Ce({color:11075440})},Oc}function ze(i,t,e=.0025,n=null,s=6){let r=new zs(i.map(l=>new Un(l[0],l[1])));if(n)for(let l of n)r.holes.push(new Bs(l.map(c=>new Un(c[0],c[1]))));let o=Math.max(5e-4,t-2*e),a=new Nr(r,{depth:o,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return a.rotateY(Math.PI/2),a.translate(-o/2,0,0),a}function Wt(i,t,e=16,n=i){let s=new Hn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function la(i,t=24){let e=new Gs(i.map(n=>new Un(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function Fp(i,t,e=.001){let n=new Nr(new zs(i.map(s=>new Un(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var kt=(i,t,e)=>new on(i,t,e),De=(i,t,e,n=.004)=>new ws(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),c2=(i,t)=>new ks(i,t,4,10);function Wn(i,t,e,n,s,r=.0032){return H(i,Wt(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function hd(i,t,e,n){H(i,De(.024,.009,.028,.002),t.alum,0,n,e),H(i,De(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),H(i,kt(.008,.004,.006),t.bore,0,n+.008,e-.006)}function H(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new $t(t,e);return c.position.set(n,s,-r),c.rotation.set(o,a,l),i.add(c),c}function Ii(i,t,e,n,s){let r=new I(t[0],t[1],-t[2]),a=new I(e[0],e[1],-e[2]).clone().sub(r),l=a.length(),c=new $t(c2(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new I(0,1,0),a.normalize()),i.add(c),c}function ca(i,t,e,n,s,r=.021){H(i,kt(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let o=e+.004;o<n-.003;o+=.01)H(i,kt(r,.0035,.0052),t.alum,0,s+.0062,o)}function Up(i,t,e,n,s,r=8){let o=[],a=[];for(let l=0;l<=r;l++){let c=l/r,h=s*c*c;o.push([i+h,e-n*c]),a.push([t+h*.9,e-n*c*.985])}return[...o,...a.reverse()]}function ha(i,t,e,n,s,r,o){let a=[[n,r],[s,r],[s+.002,r-.006],[s-.004,o],[n-.004,o],[n-.006,o+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,o+.005],[n,o+.005]];H(i,ze(a,.009,.0015,[l]),e),H(i,kt(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function h2(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),o=Math.abs(e.getY(s)),a=Math.abs(e.getZ(s)),l,c;r>=o&&r>=a?(l=t.getZ(s),c=t.getY(s)):o>=a?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Re(n,2))}function xd(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);h2(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&xd(e);for(let[e,n]of t){let s=er(n);n.forEach(r=>r.dispose()),i.add(new $t(s,e))}}var xi=(i,t,e)=>{let n=new we;return n.name=t,i.add(n),e[t]=n,n},ud={};function u2(i){if(ud[i])return ud[i];let t=Ts(256,32,(e,n,s)=>{e.clearRect(0,0,n,s),e.font="bold 17px monospace",e.fillStyle="rgba(190,200,206,0.75)",e.textBaseline="middle",e.fillText(i,4,s/2)},1);return t.wrapS=t.wrapT=Pn,t.repeat.set(1,1),ud[i]=new hn({map:t,transparent:!0,roughness:.5,metalness:.4})}function Fn(i,t,e,n,s,r,o=.0011){for(let a of[-1,1])H(i,kt(8e-4,o,r-s),t.bore,a*e,n,(s+r)/2),H(i,kt(6e-4,5e-4,r-s),t.edge,a*e,n-o*.5-25e-5,(s+r)/2)}function dd(i,t,e,n,s,r,o=.0011){for(let a of[-1,1])H(i,kt(8e-4,s-n,o),t.bore,a*e,(n+s)/2,r),H(i,kt(6e-4,s-n,5e-4),t.edge,a*e,(n+s)/2,r+o*.5+25e-5)}function Bc(i,t,e,n,s,r){for(let o of[-1,1])H(i,kt(7e-4,7e-4,r-s),t.edge,o*e,n,(s+r)/2)}function nr(i,t,e,n,s,r=.0022){for(let o of[-1,1])H(i,Wt(r,.003,10),t.edge,o*e+.0015,n,s,0,Math.PI/2),H(i,kt(8e-4,r*1.5,6e-4),t.bore,o*(e+.0016),n,s,.6)}function fd(i,t,e,n,s,r,o,a){let l=e*Math.cos(Math.PI/8),c=l*Math.SQRT1_2;for(let h=0;h<r;h++){let u=s+h*o;for(let p of[-1,1])H(i,De(.0016,.0062,a,.0016),t.bore,p*l,n,u),h%2===0&&H(i,De(.0016,.0055,a*.8,.0016),t.bore,p*c,n-c,u,0,0,-p*Math.PI/4);H(i,De(.0062,.0016,a,.0016),t.bore,0,n-l,u)}H(i,Wt(e*1.01,.004,8),t.edge,0,n,s+(r-1)*o+a,0,0,Math.PI/8)}function zc(i,t,e,n,s=t.stip){for(let r of[-1,1])H(i,ze(e,.0016,5e-4),s,r*n,0,0)}function ua(i,t,e,n,s,r,o,a=!1){let l=H(i,new qe(r,o),u2(t),a?-e:e,n,s,0,a?-Math.PI/2:Math.PI/2);return l.userData.keep=!0,l}function pd(i,t,e,n,s,r,o,a=16){for(let l=0;l<r;l++)H(i,Wt(e,o*.4,a),t.bore,0,n,s+l*o)}function kp(i,t,e,n,s){H(i,new an(.0055,.0012,6,16),t.steel,e,n,s,0,Math.PI/2)}function da(i,t,e,n,s,r){let o=new I(t[0],t[1],-t[2]),a=new I(e[0],e[1],-e[2]),l=s.isObject3D?s:new $t(s,r);return l.position.lerpVectors(o,a,n),l.quaternion.setFromUnitVectors(new I(0,0,1),a.sub(o).normalize()),i.add(l),l}function yd(i,t,e,n,s){let r=new I(e[0],e[1],-e[2]),a=new I(n[0],n[1],-n[2]).clone().sub(r),l=a.length(),c=new Hn(s*1.18,s*.88,l,18,16,!1),h=c.attributes.position;for(let p=0;p<h.count;p++){let f=h.getX(p),d=h.getY(p),x=h.getZ(p),g=(d+l*.5)/l;if(Math.hypot(f,x)>1e-4){let y=Math.atan2(x,f),_=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),w=1+(Math.sin(y*2+g*13)*.08+Math.sin(y*3-g*9)*.045)*_;h.setX(p,f*w),h.setZ(p,x*w)}}c.computeVertexNormals();let u=new $t(c,t.sleeve);u.position.copy(r).addScaledVector(a,.5),u.quaternion.setFromUnitVectors(new I(0,1,0),a.normalize()),i.add(u),da(i,e,n,.08,new an(s*.94,s*.22,6,16),t.sleeve)}function Op(i,t,e,n){let s=da(i,e,n,.11,new we,null);s.add(new $t(new an(.032,.0055,6,18),t.rubber));for(let h of[-.008,.008]){let u=new $t(new an(.0335,.0022,5,16),t.rubber);u.position.z=h,s.add(u)}let r=new we;s.add(r);let o=new $t(new Hn(.022,.023,.011,24),t.alum);o.position.y=.036,r.add(o);let a=new $t(new an(.0195,.0026,8,24),t.steel);a.rotation.x=Math.PI/2,a.position.y=.0415,r.add(a);for(let h of[-.022,.022]){let u=new $t(kt(.004,.005,.007),t.steel);u.position.set(h,.036,.007),r.add(u)}let l=new $t(new Os(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new $t(new Os(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function d2(i,t,[e,n],s=.32,r=-.035){let o=new we;o.position.set(0,n,-e),o.rotation.x=-s,i.add(o),H(o,De(.022,.09,.07,.007),t.glove,.024,0,.004);for(let a=0;a<3;a++)Ii(o,[.026,-.008-a*.022,.03],[-.02,-.008-a*.022,.036],.0095,t.glove);Ii(o,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Ii(o,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Ii(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),H(o,De(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let a=0;a<3;a++)H(o,De(.006,.014,.012,.002),t.gloveD,.031,-.008-a*.022,-.03);yd(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Ii(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),da(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new an(.031,.007,6,14),t.gloveD)}function f2(i,t,[e,n],s=.024){H(i,De(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Ii(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Ii(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),H(i,De(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),yd(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Ii(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),da(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new an(.029,.0065,6,14),t.gloveD),Op(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function p2(i,t,[e,n],s=.3){let r=new we;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),H(r,De(.02,.082,.064,.006),t.glove,-.024,-.006,.01),H(r,De(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let o=0;o<4;o++)Ii(r,[-.024,.014-o*.019,.036],[.022,.01-o*.019,.044],.0085,t.glove);for(let o=0;o<3;o++)H(r,De(.006,.013,.011,.002),t.gloveD,-.03,.008-o*.019,.03);Ii(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Ii(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),da(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new an(.029,.0065,6,14),t.gloveD),yd(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),Op(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var vd={p9(i,t,e){let n=xi(i,"slide",e);H(n,Fp([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),H(n,Fp([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),H(n,De(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let o=0;o<9;o++)H(n,kt(.0014,.019,.0017),t.bore,r*.0124,0,-.058+o*.0042,.16);for(let o=0;o<5;o++)H(n,kt(.0014,.016,.0017),t.bore,r*.0124,.001,.088+o*.0042,-.16);H(n,kt(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),H(n,kt(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),H(n,kt(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),H(n,kt(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}H(n,kt(.006,.0012,.17),t.edge,0,.0208,.03),H(n,kt(.0026,.01,.036),t.bore,.0121,.009,.022),H(n,kt(.0095,.0014,.036),t.bore,.0044,.0207,.022),H(n,De(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)H(n,kt(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);H(n,De(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])H(n,kt(.0052,.0028,.008),t.steel,r,.0278,-.056),H(n,new Ye(.0011,6,4),t.trit,r,.0276,-.0518);H(n,De(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),H(n,new Ye(.0012,6,4),t.trit,0,.0274,.1128),H(i,Wt(.0066,.006),t.steel,0,.002,.123),H(i,Wt(.0045,.002),t.bore,0,.002,.128),H(i,la([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),H(i,kt(.0098,.0075,.034),t.brassD,0,.0132,.022),H(i,ze([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)H(i,kt(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])H(i,kt(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),H(i,kt(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);H(i,De(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),H(i,De(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),H(i,De(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),H(i,De(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),Wn(i,t,-.0125,-.019,.012,.0022),Wn(i,t,.0125,-.019,.012,.0022),Wn(i,t,-.0135,-.022,-.052,.0022),Wn(i,t,.0135,-.022,-.052,.0022),H(i,new qe(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,H(i,ze([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),H(i,ze([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])H(i,ze([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),H(i,ze([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)H(i,kt(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);ha(i,t,t.poly,-.012,.036,-.028,-.054);let s=xi(i,"mag",e);return H(s,kt(.024,.006,.046),t.steel,0,-.1225,-.058,.12),H(s,De(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),H(s,kt(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){H(i,ze([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.cera),H(i,ze([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),H(i,ze([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),ha(i,t,t.poly,-.028,.03,-.044,-.07),H(i,ze([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=xi(i,"mag",e);H(n,ze([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),H(n,kt(.028,.01,.055),t.poly,0,-.209,.079,.07),H(i,Wt(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8),H(i,Wt(.008,.06),t.steel,0,0,.29),H(i,Wt(.012,.036),t.steel,0,0,.35),H(i,Wt(.0048,.002),t.bore,0,0,.386),ca(i,t,-.11,.165,.03),H(i,kt(.018,.016,.03),t.alum,0,.047,.025);let s=H(i,new qe(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,H(i,la([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),H(i,Wt(.006,.012),t.alum,0,.087,.022,Math.PI/2),H(i,Wt(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=H(i,Wt(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let o=H(i,new Ye(7e-4,8,6),t.dot,0,.065,.049);o.userData.keep=!0,hd(i,t,-.088,.037);for(let l of[-.0215,.0215])Wn(i,t,l,-.018,-.015),Wn(i,t,l,-.018,.045);for(let l of[.012,-.02])H(i,Wt(.005,.19),t.alum,0,l,-.31);H(i,ze([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),H(i,Wt(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),H(i,kt(.002,.016,.036),t.bore,.0212,.008,.03);let a=xi(i,"bolt",e);H(a,kt(.002,.011,.03),t.steel,.0205,.008,.03),Bc(i,t,.0192,.0302,-.11,.16),Fn(i,t,.0211,.019,-.118,.158),Fn(i,t,.0211,-.024,-.118,.02),dd(i,t,.0211,-.028,.026,.125),dd(i,t,.0211,-.028,.026,-.098),nr(i,t,.0205,.012,-.108),nr(i,t,.0205,-.014,.155),ua(i,"VESPER 9MM GH-1182",.0213,-.012,.085,.05,.0062,!0),Fn(i,t,.0181,-.039,-.075,.028),Fn(i,t,.0171,-.05,.042,.094),H(i,De(.003,.005,.016,.0012),t.steel,-.019,-.036,-.03,.3);for(let l=0;l<3;l++)H(i,kt(8e-4,.0016,.0016),t.edge,-.0186,-.031,-.041+l*.008);zc(i,t,[[-.042,-.05],[-.052,-.12],[-.088,-.116],[-.08,-.064]],.0155),fd(i,t,.024,-.004,.19,4,.027,.016),H(i,Wt(.0123,.002),t.bore,0,0,.352);for(let l of[0,Math.PI/2])H(i,kt(.0255,.0024,.018),t.bore,0,0,.377,0,0,l);for(let l=0;l<5;l++)H(n,Wt(.0018,.003,8),t.bore,.0135,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);for(let l=0;l<5;l++)H(n,Wt(.0018,.003,8),t.bore,-.0105,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);kp(i,t,-.019,-.055,-.322);for(let l=0;l<8;l++)H(i,kt(.035,.0012,.002),t.bore,0,-.06+l*.012,-.3392);return{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.092,-.142,-.37]}},halcyon(i,t,e){H(i,ze([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),H(i,ze([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),H(i,ze([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),ha(i,t,t.alum,-.025,.03,-.038,-.062);let n=xi(i,"mag",e);H(n,ze(Up(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)H(n,kt(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);H(i,Wt(.015,.17),t.alum,0,.004,-.27),H(i,ze([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),H(i,kt(.042,.118,.012),t.rubber,0,-.017,-.36),H(i,Wt(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8),fd(i,t,.025,.002,.15,6,.046,.024),ca(i,t,-.1,.125,.03),ca(i,t,.13,.42,.024),H(i,Wt(.0085,.08),t.steel,0,0,.42),H(i,Wt(.0155,.145,18),t.alum,0,0,.5),H(i,Wt(.016,.016,18),t.steel,0,0,.5),H(i,Wt(.0065,.002),t.bore,0,0,.646),hd(i,t,.405,.03),H(i,De(.048,.007,.016,.002),t.steel,0,.027,-.098),H(i,Wt(.006,.026),t.steel,.019,.012,-.08),H(i,kt(.002,.016,.04),t.bore,.0152,.01,.02);let s=xi(i,"bolt",e);H(s,kt(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])Wn(i,t,c,-.014,-.085),Wn(i,t,c,-.014,.025),Wn(i,t,c,-.026,-.025),Wn(i,t,c,-.026,.005);H(i,De(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),H(i,De(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),H(i,ze([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])H(i,ze([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);H(i,De(.044,.006,.048,.0025),t.alum,0,.099,.032),H(i,Wt(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),H(i,kt(.012,.008,.018),t.alum,0,.056,-.012),H(i,kt(.002,.005,.012),t.brass,-.0225,.068,.022);let r=H(i,new qe(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,hd(i,t,-.075,.037);let o=H(i,kt(.033,.042,.002),t.clear,0,.074,.056);o.userData.keep=!0;let a=H(i,new an(.0045,35e-5,6,32),t.dot,0,.074,.055);a.userData.keep=!0;let l=H(i,new Ye(6e-4,6,4),t.dot,0,.074,.055);l.userData.keep=!0,Bc(i,t,.0136,.0302,-.098,.122),Fn(i,t,.0152,-.0062,-.09,.108,.0011),Fn(i,t,.0152,.022,-.095,.12),Fn(i,t,.0142,-.064,.04,.095),H(i,De(.008,.009,.022,.003),t.alum,.0172,.013,-.055),H(i,Wt(.0042,.004,12),t.edge,.0172,.013,-.07),H(i,Wt(.0012,.05,8),t.steel,.0157,-.0015,-.005);for(let c=0;c<3;c++)H(i,kt(8e-4,.0016,.0016),t.edge,-.0152,-.013,-.066+c*.011);ua(i,"HALCYON 5.56 GH-2290",.0143,-.048,.066,.046,.0056,!0),nr(i,t,.0225,.045,.066,.0018),zc(i,t,[[-.036,-.052],[-.047,-.118],[-.08,-.114],[-.07,-.062]],.0155,t.stipTan),H(i,Wt(.0175,.006,12),t.steel,0,.004,-.118);for(let c of[Math.PI/4,-Math.PI/4])H(i,kt(.036,.003,.0065),t.bore,0,.004,-.115,0,0,c);return Fn(i,t,.0201,.016,-.34,-.215),Fn(i,t,.0201,-.03,-.33,-.25),H(i,kt(.041,.004,.018),t.bore,0,-.052,-.33),kp(i,t,-.0165,-.01,-.125),pd(i,t,.0158,0,.53,7,.012,18),H(i,la([[.0156,0],[.0156,.001],[.012,.002],[.0065,.002]],18),t.edge,0,0,.645),H(n,De(.028,.008,.066,.002),t.poly,0,-.243,.117,.04),{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.646,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){H(i,ze([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),H(i,Wt(.0115,.44),t.steel,0,.012,.12),H(i,Wt(.0085,.002),t.bore,0,.012,.561),H(i,Wt(.011,.37),t.steel,0,-.016,.12),H(i,Wt(.0125,.016),t.steel,0,-.016,.49),H(i,kt(.012,.03,.012),t.steel,0,-.002,.47),H(i,new Ye(.0028,8,6),t.brass,0,.0255,.552),H(i,kt(.034,.004,.18),t.steel,0,.0255,.2);let n=xi(i,"pump",e);H(n,Wt(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)H(n,Wt(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);H(i,ze([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),H(i,kt(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),ha(i,t,t.steel,-.02,.035,-.028,-.054),H(i,kt(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let o=-.02+r*.022;H(i,Wt(.0105,.044,12),t.hull,-.031,-.012,o,Math.PI/2),H(i,Wt(.011,.011,12),t.brass,-.031,-.023,o,Math.PI/2)}H(i,kt(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])Wn(i,t,r,-.01,-.04),Wn(i,t,r,-.01,.03);Bc(i,t,.0152,.0315,-.066,.098),Fn(i,t,.0171,.02,-.08,.115),Fn(i,t,.0171,-.022,-.085,.115),dd(i,t,.0171,-.028,.03,.108),H(i,kt(.002,.017,.05),t.bore,.0171,.006,.045),H(i,kt(.0015,.015,.02),t.edge,.0166,.006,.03),H(i,Wt(.0035,.04,10),t.steel,.02,-.026,0,0,Math.PI/2),H(i,Wt(.0037,.003,10),t.hull,.0205,-.026,0,0,Math.PI/2),nr(i,t,.017,-.016,-.065),nr(i,t,.017,-.016,.098),ua(i,"BREAKER 12GA GH-0731",.0172,-.014,.05,.06,.0065);for(let r of[.2,.346])H(n,Wt(.0228,.004,20),t.steel,0,-.008,r).scale.set(1,.92,1);pd(i,t,.0128,-.016,.493,3,.005,12),nr(i,t,.006,-.002,.464,.0016),zc(i,t,[[-.095,.012],[-.095,-.026],[-.15,-.045],[-.16,.006]],.0183),H(i,new an(.0055,.0012,6,16),t.steel,0,-.106,-.33,0,Math.PI/2);for(let r=0;r<8;r++)H(i,kt(.002,.0012,.006),t.bore,0,.0275,.13+r*.024);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){H(i,ze([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),H(i,ze([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),H(i,ze([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),ha(i,t,t.alum,-.028,.032,-.043,-.068);let n=xi(i,"mag",e);H(n,ze(Up(.11,.046,-.07,.13,.016),.028,.003),t.steel),H(n,kt(.032,.01,.072),t.poly,0,-.2,.094),H(i,Wt(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8),fd(i,t,.028,.003,.17,6,.05,.026),ca(i,t,-.115,.14,.034),ca(i,t,.145,.49,.029),H(i,Wt(.0095,.12),t.steel,0,0,.5),H(i,Wt(.015,.065),t.steel,0,0,.62);for(let a=0;a<3;a++)for(let l of[-.0152,.0152])H(i,kt(.003,.016,.009),t.bore,l,0,.634+a*.016);H(i,Wt(.0055,.002),t.bore,0,0,.686),H(i,Wt(.016,.19),t.alum,0,.004,-.31),H(i,ze([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),H(i,kt(.047,.138,.012),t.rubber,0,-.032,-.41),H(i,kt(.046,.006,.016),t.alum,0,.031,-.112),H(i,kt(.002,.017,.045),t.bore,.0167,.012,.02);let s=xi(i,"bolt",e);H(s,kt(.002,.012,.04),t.steel,.016,.012,.02);for(let a of[-.016,.016])Wn(i,t,a,-.015,-.095),Wn(i,t,a,-.015,.03),Wn(i,t,a,-.028,-.028);for(let a of[-.03,.085])H(i,kt(.03,.026,.016),t.alum,0,.05,a),H(i,la([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,a);H(i,la([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),H(i,Wt(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),H(i,Wt(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),H(i,Wt(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),H(i,Wt(.0225,.001,28),t.glass,0,.074,.209);let r=xi(i,"lens",e),o=H(r,new Os(.0172,32),t.glass,0,.074,-.114);o.userData.keep=!0,Bc(i,t,.0148,.0342,-.11,.135),Fn(i,t,.0167,-.0082,-.105,.12,.0011),Fn(i,t,.0167,.025,-.112,.135),Fn(i,t,.0157,-.066,.045,.11),H(i,De(.008,.009,.022,.003),t.alum,.019,.016,-.062),H(i,Wt(.0042,.004,12),t.edge,.019,.016,-.077),ua(i,"MARROW 7.62 GH-3355",.0157,-.05,.078,.046,.0056,!0),nr(i,t,.0165,.02,.12),zc(i,t,[[-.038,-.056],[-.05,-.122],[-.086,-.118],[-.076,-.066]],.016,t.stipOdg);for(let a of[-.24,-.33])H(i,Wt(.0045,.006,12),t.edge,.0285,.047,a,0,Math.PI/2);Fn(i,t,.0226,.036,-.395,-.2),Fn(i,t,.0226,-.06,-.39,-.23),H(i,Wt(.005,.003,12),t.bore,.0242,-.08,-.38,0,Math.PI/2),pd(i,t,.0218,.074,-.108,7,.006,24);for(let a of[.1,.104,.108])H(i,Wt(.0113,.0012,20),t.bore,0,a,.035,Math.PI/2);for(let a of[.0126,.0166,.0206])H(i,Wt(.0113,.0012,20),t.bore,a,.074,.035,0,Math.PI/2);for(let a=0;a<10;a++){let l=a/10*Math.PI*2;H(i,kt(8e-4,.004,.0012),t.edge,Math.cos(l)*.0114,.106,.035+Math.sin(l)*.0114,0,-l)}return H(i,kt(.0012,.0016,.004),t.edge,0,.0962,-.085),ua(i,"GH 3-12x44",.0158,.074,.03,.034,.0045,!0),{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},md={};function Bp(i){if(md[i])return md[i];let t=gd(),e=new we,n=vd[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);for(let u of Object.keys(a.attributes))u!=="position"&&u!=="normal"&&a.deleteAttribute(u);let l=o.material.color||new Bt(.2,.2,.2),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);a.setAttribute("color",new Re(h,3)),a.setAttribute("uv",new Re(new Float32Array(c*2),2)),s.push(a),o.geometry.dispose()});let r=er(s);return s.forEach(o=>o.dispose()),r.rotateY(Math.PI),md[i]={geo:r,meta:n}}function zp(i){let t=gd(),e=new we;return vd[i](e,t,{}),xd(e),e}function Hp(i){let t=gd(),e=new we,n={},s=vd[i](e,t,n);return d2(e,t,s.grip,s.tilt,s.trigV),s.fore?f2(xi(e,"lh",n),t,s.fore,s.foreR):p2(xi(e,"lh",n),t,s.grip,s.tilt),xd(e),s.ads=[0,-s.sightH,s.eyeU-s.eyeDist],{group:e,meta:s,parts:n}}function Hc(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var en={tRefl:{value:null},uReflMat:{value:new Zt},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},fa=new I,Gc=new I,Vc=new I,_d=new Zt,pa=new ni,Gp=new Te,es=new Te,Xc=class{constructor(){this.rt=new $e(4,4,{type:bn,generateMipmaps:!0,minFilter:pi}),this.cam=new je,this.hide=[],this.scale=.5,this.on=!0,en.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(en.uReflOn.value=this.on?1:0,en.tRefl.value=this.rt.texture,!this.on)return;let s=this.cam;n.updateMatrixWorld(),fa.setFromMatrixPosition(n.matrixWorld),_d.extractRotation(n.matrixWorld),Gc.set(0,0,-1).applyMatrix4(_d).add(fa),Vc.set(0,1,0).applyMatrix4(_d),s.position.set(fa.x,-fa.y,fa.z),s.up.set(Vc.x,-Vc.y,Vc.z),s.lookAt(Gc.x,-Gc.y,Gc.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,en.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),pa.set(new I(0,1,0),0).applyMatrix4(s.matrixWorldInverse),es.set(pa.normal.x,pa.normal.y,pa.normal.z,pa.constant);let o=r.elements;Gp.set((Math.sign(es.x)+o[8])/o[0],(Math.sign(es.y)+o[9])/o[5],-1,(1+o[10])/o[14]),es.multiplyScalar(2/es.dot(Gp)),o[2]=es.x,o[6]=es.y,o[10]=es.z+1-.003,o[14]=es.w,s.projectionMatrixInverse.copy(r).invert();for(let l of this.hide)l.visible=!1;let a=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(a);for(let l of this.hide)l.visible=!0}dispose(){this.rt.dispose(),en.tRefl.value===this.rt.texture&&(en.tRefl.value=null)}},Wp=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function Xp(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,en,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Wp),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;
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
  if (uReflOn > 0.5) {
    vec2 ruv = vLkR.xy / vLkR.w + (normal.xy - nonPerturbedNormal.xy) * 0.035;
    float rr = roughnessFactor;
    vec3 rc = min(textureLod(tRefl, ruv, min(rr * 6.0, 2.5)).rgb, vec3(1.6)); // \u9650\u4EAE\uFF0C\u907F\u514D\u7B52\u706F\u5012\u5F71\u53D8\u6210\u523A\u773C\u65B9\u5757
    if (any(isnan(rc)) || any(isinf(rc))) rc = vec3(0.0);
    float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 4.0);
    float s = uReflK * (1.0 - rr) * (1.0 - rr) * mix(0.16, 1.0, fr) * mix(0.55, 1.0, lkAO) * (1.0 - lkSeam * 0.7);
    outgoingLight = outgoingLight * (1.0 - s * 0.5) + rc * s;
  }
  outgoingLight += vec3(0.12, 1.3, 1.15) * (lkFlow * 1.6 + lkSeam * 0.02 * step(0.001, uSeam)); // \u6BCF\u6761\u7F1D\u90FD\u6709\u6697\u9752\u8272\u706F\u5E26\uFF0C\u90E8\u5206\u7F1D\u91CC\u518D\u8DD1\u5149\u8109\u51B2
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function qp(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=en.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Wp),e.fragmentShader=`varying vec3 vLkW;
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
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function $p(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function Yp(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let a=0;a<46;a++)for(let l=0;l<46;l++)i.at(l,a)===1&&s.fillRect(l*8-1.5,a*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let a of i.colliders||[])a.y1>.25&&s.fillRect(a.x0*r-1,a.z0*r-1,(a.x1-a.x0)*r+2,(a.z1-a.z0)*r+2);s.filter="none";let o=new Yn(n);return o.colorSpace=Ri,o.flipY=!1,o.minFilter=vn,o.generateMipmaps=!1,en.tAO.value&&en.tAO.value.dispose(),en.tAO.value=o,en.uWorld.value=92,o}var Vp={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},m2=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,g2=`
uniform float uTime, uRain, uLit, uFogK; uniform vec3 uTop, uHor, uHaze, uBld, uWin, uWin2, uAcc, uSunC, uSun;
varying vec3 vW, vN, vT; varying vec2 vUv;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
  float top = mix(hmin, hmax, pow(h1(id + sd), 1.7));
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
  c += uHaze * 0.04 * pow(1.0 - abs(dot(rd, vN)), 3.0);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,Wc=[];function Zp(i="solstice"){let t=Vp[i]||Vp.solstice,e=s=>new I(...s),n=new ln({uniforms:{uTime:{value:0},uRain:{value:t.rain},uLit:{value:t.lit},uFogK:{value:t.fog},uTop:{value:e(t.top)},uHor:{value:e(t.hor)},uHaze:{value:e(t.haze)},uBld:{value:e(t.bld)},uWin:{value:e(t.win)},uWin2:{value:e(t.win2)},uAcc:{value:e(t.acc)},uSunC:{value:e(t.sun)},uSun:{value:new I(-40,7,-25).normalize()}},vertexShader:m2,fragmentShader:g2});return Wc.push(n),Wc.length>3&&Wc.shift(),n}function Kp(i){en.uTime.value+=i;for(let t of Wc)t.uniforms.uTime.value+=i;for(let t of qc)t(en.uTime.value)}function Jp(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=en.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var qc=[],bd=[],jp=i=>bd.push(i),Qp=()=>bd.splice(0);function tm(){qc.length=0,bd.length=0}function ma(i=4583644,t=.6,e=1,n=!1){return new ln({defines:n?{LAND:1}:{},uniforms:{uTime:en.uTime,uCol:{value:new Bt(i).multiplyScalar(e)},uSpin:{value:t}},vertexShader:`uniform float uTime, uSpin; varying vec3 vWP, vWN, vLP;
void main() {
  vLP = position;
  float a = uTime * uSpin, c = cos(a), s = sin(a);
  vec3 p = position; p.xz = mat2(c, -s, s, c) * p.xz; p.y += sin(uTime * 1.3) * 0.025 * step(0.001, abs(uSpin));
  vec3 n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  vec4 w = modelMatrix * vec4(p, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`uniform float uTime; uniform vec3 uCol; varying vec3 vWP, vWN, vLP;
void main() {
  vec3 v = normalize(cameraPosition - vWP);
  float fr = pow(1.0 - abs(dot(normalize(vWN), v)), 2.0);
  float scan = 0.55 + 0.45 * step(0.45, fract(vWP.y * 38.0 - uTime * 1.6));
  float fl = 0.82 + 0.18 * sin(uTime * 31.0 + sin(uTime * 2.7) * 6.0);
  float glitch = step(0.985, fract(sin(floor(uTime * 9.0) * 12.9898) * 43758.5)) * 0.6;
  float k = 0.22 + fr * 1.5;
#ifdef LAND
  // \u7A0B\u5E8F\u5316\u201C\u5927\u9646\u201D\uFF1A\u7403\u9762\u4E0A\u4F4E\u9891\u566A\u58F0\u53D6\u9608\u503C\uFF0C\u5927\u9646\u66F4\u4EAE\uFF0C\u6D77\u6D0B\u51E0\u4E4E\u900F\u660E
  vec3 q = normalize(vLP) * 2.3;
  float n = sin(q.x * 1.7 + sin(q.y * 2.3)) * sin(q.y * 1.9 + sin(q.z * 1.6)) * sin(q.z * 1.4 + sin(q.x * 2.1) + 0.7);
  k = 0.05 + fr * 1.2 + smoothstep(0.02, 0.12, n) * 0.9;
#endif
  gl_FragColor = vec4(uCol * k * scan * (fl - glitch), 1.0);
}`,transparent:!0,blending:ri,depthWrite:!1,side:un})}function em(){return new ln({uniforms:{uTime:en.uTime},vertexShader:"varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vL, vWP, vWN;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  float ang = atan(vL.z, vL.x) / 6.2832 + 0.5;
  vec2 g = vec2(ang * 18.0, vL.y * 9.0 - uTime * (0.9 + 0.5 * h2(vec2(floor(ang * 18.0), 1.0)))), gi = floor(g), gf = fract(g) - 0.5;
  float r = h2(gi) * 0.2, b = smoothstep(r, r - 0.06, length(gf + (vec2(h2(gi + 2.3), h2(gi + 5.1)) - 0.5) * 0.4)) * step(0.55, h2(gi + 9.0));
  float y = clamp(vL.y / 1.6 + 0.5, 0.0, 1.0);
  vec3 c = mix(vec3(0.015, 0.2, 0.22), vec3(0.04, 0.5, 0.48), y) * (0.7 + 0.3 * sin(vL.y * 6.0 + uTime * 1.5));
  float fr = pow(1.0 - abs(dot(normalize(vWN), normalize(cameraPosition - vWP))), 2.0);
  c += vec3(0.5, 1.2, 1.1) * b * 0.9 + vec3(0.1, 0.6, 0.55) * fr * 0.4;
  gl_FragColor = vec4(c, 0.35 + b * 0.5 + fr * 0.3);
  #include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1})}function nm(i=.9){return new ln({uniforms:{uTime:en.uTime,tRefl:en.tRefl,uReflMat:en.uReflMat,uReflOn:en.uReflOn,uDepth:{value:i}},vertexShader:"uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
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
  vec3 pipeC = vec3(0.03, 0.045, 0.05) * (0.3 + sh) + vec3(0.12, 0.2, 0.2) * pow(sh, 12.0) + vec3(0.1, 0.9, 0.8) * band * 0.5;
  vec3 bot = mix(liq, pipeC, pin);
  vec3 c = bot * exp(-t * 0.5) + vec3(0.004, 0.02, 0.022) * (1.0 - exp(-t * 0.5));
  // \u73BB\u7483\u9762\u677F\u5206\u683C\uFF081 \u7C73\uFF09
  vec2 sd = abs(fract(vWP.xz + 0.5) - 0.5); float seam = 1.0 - smoothstep(0.004, 0.012, min(sd.x, sd.y));
  float fr = 0.06 + 0.9 * pow(1.0 - max(-V.y, 0.0), 5.0);
  if (uReflOn > 0.5) c = mix(c, min(texture2D(tRefl, vR.xy / vR.w + wav * 0.004).rgb, vec3(1.6)), fr);
  c = mix(c, vec3(0.01, 0.015, 0.016), seam * 0.85);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`})}var Ot=Math.random,Xn=ut,Pe=i=>new hn(i),As=(i,t,e)=>new Ce({color:new Bt(i,t,e)});function cn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function x2(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function ns(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let o=(Ot()-.5)*n;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}i.putImageData(s,0,0)}function ya(i,t,e,n,s,r){let o=x2(e);return{map:jn(t,r,!0),normalMap:Vn(o,i,s,r),roughnessMap:n?jn(n,r):null}}function y2(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let h=-20;h<=20;h++){let u=c*128+h*32,p=-c*128+h*32;for(let f of[[u,p,128,32],[u+128,p+32-128,32,128]]){let d=(f[0]%512+512)%512,x=(f[1]%512+512)%512,g=d+","+x+","+f[2];n.has(g)||(n.add(g),s.push([d,x,f[2],f[3]]))}}let r=(c,h)=>{for(let u of s)for(let p of[0,-512])for(let f of[0,-512])h(c,u[0]+p,u[1]+f,u[2],u[3])},o=cn(512,512,c=>{for(let h of s)h.c=`hsl(${24+Ot()*9},${38+Ot()*16}%,${25+Ot()*13}%)`;r(c,(h,u,p,f,d)=>{let x=s.find(m=>(m[0]-u)%512===0&&(m[1]-p)%512===0&&m[2]===f);h.fillStyle=x.c,h.fillRect(u,p,f,d),h.save(),h.beginPath(),h.rect(u,p,f,d),h.clip();let g=f>d;for(let m=0;m<7;m++){h.strokeStyle=`rgba(${Ot()<.5?"35,18,8":"120,72,38"},${.12+Ot()*.18})`,h.lineWidth=.6+Ot()*1.4,h.beginPath();let y=Ot()*(g?d:f),_=.02+Ot()*.05,v=1+Ot()*2,w=Ot()*6;for(let M=0;M<=(g?f:d);M+=4)g?h.lineTo(u+M,p+y+Math.sin(M*_+w)*v):h.lineTo(u+y+Math.sin(M*_+w)*v,p+M);h.stroke()}h.restore(),h.strokeStyle="rgba(18,9,4,.75)",h.lineWidth=1.5,h.strokeRect(u+.5,p+.5,f-1,d-1)}),ns(c,512,512,10)}),a=cn(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(h,u,p,f,d)=>{h.fillStyle=`rgb(${215+Ot()*40|0},0,0)`,h.strokeStyle="#000",h.lineWidth=2.5,h.strokeRect(u,p,f,d)})}),l=cn(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(h,u,p,f,d)=>{h.strokeStyle="rgb(220,220,220)",h.lineWidth=2,h.strokeRect(u,p,f,d)}),ns(c,512,512,30)});return ya(512,o,a,l,3,1)}function Md(i="solstice"){let n=i==="matrix",s=(l,c,h)=>{let u=n?6:4;for(let p=0;p<u;p++){let f=c+Ot()*256,d=h+Ot()*256,x=Ot()*6.28,g=[];for(let y=0;y<70;y++)g.push([f,d]),x+=(Ot()-.5)*.5,f+=Math.cos(x)*6,d+=Math.sin(x)*6;let m=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[y,_]of m)l.lineWidth=y*(.5+Ot()),l.strokeStyle=_,l.beginPath(),g.forEach(v=>l.lineTo(v[0],v[1])),l.stroke()}},r=cn(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=c*256,p=h*256,f=l.createLinearGradient(u,p,u+256,p+256);if(n){let d=26+Ot()*10;f.addColorStop(0,`rgb(${d},${d+5},${d+7})`),f.addColorStop(1,`rgb(${d-6},${d-1},${d+1})`)}else{let d=222+Ot()*10;f.addColorStop(0,`rgb(${d},${d-8},${d-18})`),f.addColorStop(1,`rgb(${d-12},${d-20},${d-32})`)}l.fillStyle=f,l.fillRect(u,p,256,256),l.save(),l.beginPath(),l.rect(u,p,256,256),l.clip(),l.filter="blur(3px)";for(let d=0;d<4;d++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+Ot()*35|0},${145+Ot()*30|0},${100+Ot()*25|0},0.08)`,l.beginPath(),l.ellipse(u+Ot()*256,p+Ot()*256,28+Ot()*55,16+Ot()*38,Ot()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,u,p),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();ns(l,512,512,4)}),o=cn(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),a=cn(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=(n?42:32)+(Ot()*(n?16:24)|0);l.fillStyle=`rgb(${u},${u},${u})`,l.fillRect(c*256,h*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(Ot()*512,Ot()*512,30+Ot()*75,16+Ot()*40,Ot()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();ns(l,512,512,n?12:10)});return ya(512,r,o,a,n?2.6:2,1)}function v2(){let t=cn(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,o,a)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,o),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,a*.55,a*.18,a*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,o,a*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,o,a*.14,0,7),n.fill()};s(128,128,44);for(let[r,o]of[[0,0],[256,0],[0,256],[256,256]])s(r,o,30);n.fillStyle="#ababab";for(let[r,o]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,o,6,0,7),n.fill();ns(n,256,256,34)}),e=Jn(256,{blur:0});return{map:jn(t,2,!0),normalMap:Vn(e,256,2.2,2),roughnessMap:null}}function _2(){let e=cn(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32){let l=228+Ot()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(a+1.5,o+1.5,29,29)}ns(r,256,256,6)}),n=cn(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)r.fillRect(a+2,o+2,28,28)}),s=cn(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)r.fillRect(a+2,o+2,28,28)});return ya(256,e,n,s,2,1)}var $c={};function rm(i="solstice"){if($c[i])return $c[i];let t=i==="matrix",e=v2(),n=y2(),s=Md(i),r=_2();return $c[i]=[Pe({...e,roughness:.97,normalScale:new Xn(.7,.7)}),Pe({...n,roughness:1,normalScale:new Xn(.6,.6),envMapIntensity:1.15}),Pe({...s,roughness:1,normalScale:new Xn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Pe({...r,color:t?new Bt(2239534):new Bt(16777215),roughness:t?.5:1,normalScale:new Xn(.6,.6),envMapIntensity:t?1.4:.8})],$c[i]}var Yc={};function om(i="solstice"){if(Yc[i])return Yc[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,o=Math.round(e-1*n),a=o+12,l=e-22,c=(d,x,g)=>{d.save(),d.translate(x,g),d.scale(1,s),d.beginPath();for(let m of[1,-1])d.moveTo(0,-46),d.bezierCurveTo(m*34,-34,m*38,2,m*10,12),d.bezierCurveTo(m*34,20,m*22,44,0,50);d.fill(),d.beginPath(),d.arc(0,-56,6,0,7),d.fill(),d.lineWidth=3;for(let m of[1,-1])d.beginPath(),d.arc(m*30,-6,10,.5,5.6),d.stroke(),d.beginPath(),d.moveTo(m*8,54),d.quadraticCurveTo(m*30,64,m*44,52),d.stroke();d.restore()},h=(d,x,g,m,y,_,v,w)=>{if(d.fillStyle=x,d.fillRect(0,0,e,o),w){d.save(),d.beginPath(),d.rect(0,r,e,o-r),d.clip();for(let M=0;M<8;M++)for(let b=-1;b<5;b++)w(d,b*128+M%2*64+64,r+30+M*128*s);d.restore()}d.fillStyle=g,d.fillRect(0,0,e,r),d.fillStyle=m,d.fillRect(0,o,e,a-o),d.fillStyle=y,d.fillRect(0,a,e,l-a);for(let M of[18,e/2+10])d.fillStyle=_,d.fillRect(M,a+14,e/2-28,l-a-28);d.fillStyle=v,d.fillRect(0,l,e,e-l)},u=cn(e,e,d=>{if(t){h(d,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),d.save(),d.beginPath(),d.rect(0,r,e,o-r),d.clip();for(let m=0;m<14;m++){let y=Ot()*e,_=r+Ot()*(o-r),v=Math.PI*.48+(Ot()-.5)*.6;d.strokeStyle=m%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",d.lineWidth=1.2+Ot()*2.8,d.beginPath();for(let w=0;w<45;w++)d.lineTo(y,_),v+=(Ot()-.5)*.4,y+=Math.cos(v)*6,_+=Math.sin(v)*6;d.stroke()}d.restore(),d.fillStyle="rgba(6,10,11,0.55)";for(let m=0;m<e;m+=128)d.fillRect(m,r,2,o-r);d.fillStyle="rgba(130,114,78,0.28)",d.fillRect(0,r,e,2),d.fillRect(0,o+2,e,2)}else{h(d,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(m,y,_)=>{m.fillStyle="rgba(155,115,62,.14)",m.strokeStyle="rgba(155,115,62,.14)",c(m,y,_)}),d.fillStyle="rgba(110,82,52,.14)";for(let m=0;m<e;m+=128)d.fillRect(m,r,2,o-r);d.fillStyle="#c89e52",d.fillRect(0,r,e,3),d.fillStyle="#2c180c",d.fillRect(0,o-3,e,3),d.fillRect(0,a-2,e,3),d.fillStyle="rgba(255,220,160,.28)",d.fillRect(0,o+2,e,2)}let x=d.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),d.fillStyle=x,d.fillRect(0,0,e,72);let g=d.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),d.fillStyle=g,d.fillRect(0,e-56,e,56),ns(d,e,e,6)}),p=cn(e,e,d=>h(d,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,m)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,m)})),f=cn(e,e,d=>h(d,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Yc[i]=Pe({...ya(e,u,p,f,5,1),roughness:1,normalScale:new Xn(.8,.8),envMapIntensity:t?1.25:.9}),Yc[i]}var Zc={};function am(i="solstice"){if(Zc[i])return Zc[i];let t=i==="matrix",e=256,n=26,s=cn(e,e,o=>{o.fillStyle=t?"#131a1c":"#efe5d2",o.fillRect(0,0,e,e);let a=o.createLinearGradient(0,n,0,e-n);t?(a.addColorStop(0,"#0c1113"),a.addColorStop(.2,"#182124"),a.addColorStop(1,"#131a1c")):(a.addColorStop(0,"#bfa98c"),a.addColorStop(.16,"#f2e8d4"),a.addColorStop(1,"#e6dac4")),o.fillStyle=a,o.fillRect(n,n,e-2*n,e-2*n),o.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",o.lineWidth=2.5,o.strokeRect(n,n,e-2*n,e-2*n),o.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),ns(o,e,e,5)}),r=cn(e,e,o=>{o.fillStyle="#fff",o.fillRect(0,0,e,e),o.fillStyle="#555",o.fillRect(n,n,e-2*n,e-2*n),o.fillStyle="#888",o.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return Zc[i]=Pe({...ya(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Xn(.7,.7)}),Zc[i]}var Kc=null;function Sd(){if(Kc)return Kc;let i=(d,x)=>cn(256,256,(g,m,y)=>{g.fillStyle=d,g.fillRect(0,0,m,y);for(let _=0;_<80;_++){let v=Ot()*y,w=2+Ot()*6,M=.01+Ot()*.03,b=Ot()*6;g.strokeStyle=`rgba(${Ot()<.6?x:"160,110,70"},${.12+Ot()*.25})`,g.lineWidth=.6+Ot()*2,g.beginPath();for(let S=0;S<=m;S+=4)g.lineTo(S,v+Math.sin(S*M+b)*w);g.stroke()}ns(g,m,y,8)}),t=Jn(128,{blur:1}),e=Jn(128,{blur:0}),n=Vn(t,128,1.5,3),s=Vn(e,128,2.5,12),r=Es(t,128,.5,.25,3),o=d=>(d.userData.box=!0,d),a=o(Pe({map:jn(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Xn(.2,.2),envMapIntensity:1.1})),l=o(Pe({map:jn(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Xn(.2,.2)})),c=d=>o(Pe({color:d,roughness:.95,normalMap:s,normalScale:new Xn(.5,.5)})),h=Md(),u=Md("matrix"),p=jn(cn(512,512,(d,x,g)=>{d.fillStyle="#0b1012",d.fillRect(0,0,x,g);for(let m=0;m<16;m++){let y=m*32+2;d.fillStyle=m%3===0?"#141c1f":"#101618",d.fillRect(8,y,x-16,28),d.strokeStyle="#222e32",d.lineWidth=1,d.strokeRect(8,y,x-16,28),d.fillStyle="#070a0b";for(let _=22;_<x-110;_+=14)d.fillRect(_,y+7,8,14);for(let _=0;_<4;_++){let v=x-92+_*18,w=Ot();d.fillStyle=w<.55?"#4ce8d8":w<.8?"#58e078":"#e8a848",d.fillRect(v,y+11,5,5)}}}),1,!0),f=jn(cn(256,192,(d,x,g)=>{d.fillStyle="#081416",d.fillRect(0,0,x,g),d.strokeStyle="#2b7a74",d.lineWidth=2,d.strokeRect(6,6,x-12,g-12),d.fillStyle="#4ce0cf",d.fillRect(14,14,x-28,18),d.fillStyle="#081416",d.font="bold 11px monospace",d.fillText("MATRIX // NODE_60F",20,27),d.fillStyle="rgba(76,224,207,0.75)";for(let m=0;m<6;m++)d.fillRect(16,44+m*16,80+m*53%110,6);d.strokeStyle="#6cf5e6",d.lineWidth=2,d.beginPath();for(let m=16;m<x-16;m+=6)d.lineTo(m,158+Math.sin(m*.08)*12);d.stroke()}),1,!0);return Kc={wood:a,oak:l,dark:o(Pe({map:a.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Xn(.2,.2)})),leather:o(Pe({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Xn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:o(Pe({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Xn(.3,.3)})),darkMarble:o(Pe({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,roughness:1,normalScale:new Xn(.4,.4),envMapIntensity:1.3})),darkMetal:Pe({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Xn(.18,.18)}),rackFace:Pe({map:p,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Pe({map:f,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Pe({color:13936212,metalness:.95,roughness:.24}),steel:Pe({color:9409947,metalness:.85,roughness:.35}),black:Pe({color:1908257,metalness:.6,roughness:.45}),ceramic:Pe({color:1710620,roughness:.25}),white:Pe({color:16052714,roughness:.3}),plant:Pe({color:2905128,roughness:.7}),green:Pe({color:4147770,roughness:.7}),red:Pe({color:9053216,roughness:.5}),amber:Pe({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Pe({color:1853988,roughness:.08,emissive:666128}),bottleC:Pe({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:$p(Pe({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:As(2.2,1.45,.8),bulb:As(3.6,2.6,1.6),led:As(2.1,1.4,.85),cyanLed:As(.45,2.05,1.95),whiteLed:As(1.85,2.15,2.2),back:As(1.1,.62,.32),candle:As(3,1.6,.6),screen:As(.4,1.4,2.6)},Kc}var He=(i,t,e,n=.04)=>new ws(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),It=(i,t,e)=>new on(i,t,e),me=(i,t,e=16,n=i,s=!1)=>new Hn(n,i,t,e,1,s),ga=(i,t=20)=>new Gs(i.map(e=>new Xn(e[0],e[1])),t);function K(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,u=1){let p=new $t(t,e);return p.position.set(n,s,r),p.rotation.set(o,a,l),p.scale.set(c,h,u),i.add(p),p}function xa(i,t,e,n){let s=new we;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function b2(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),o=Math.abs(e.getY(s)),a=Math.abs(e.getZ(s));n[s*2]=r>=o&&r>=a?t.getZ(s):t.getX(s),n[s*2+1]=o>r&&o>a?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Re(n,2))}function wd(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[],r=[],o=new Set;i.traverse(a=>{a.userData.dyn&&(r.push(a),a.traverse(l=>o.add(l)))}),i.traverse(a=>{if(!a.isMesh||o.has(a))return;let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();l.applyMatrix4(a.matrixWorld);for(let c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);(a.material.userData.box||!l.attributes.uv)&&b2(l),n.has(a.material)||n.set(a.material,[]),n.get(a.material).push(l),s.push(a.geometry)});for(let[a,l]of n){let c=er(l);l.forEach(u=>u.dispose());let h=new $t(c,a);h.receiveShadow=!0,h.castShadow=e,t.add(h)}s.forEach(a=>a.dispose());for(let a of r)a.matrixWorld.decompose(a.position,a.quaternion,a.scale),t.add(a)}function im(i,t,e,n,s){let r=xa(i,e,n,s);K(r,He(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[o,a]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])K(r,me(.018,.44,8),t.wood,o,.22,a);K(r,He(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),K(r,It(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),K(r,It(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var M2=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],Jc=null;function sm(){if(Jc)return Jc;let i=ma(4583644,.35,.7);return i.wireframe=!0,Jc={wire:i,globe:ma(4583644,.35,.4,!0),ring:ma(8059135,-.25,1),cone:ma(4583644,0,.18),liquid:em()},Jc}var Ed={bed:(i,t)=>{K(i,He(1.85,.3,2,.03),t.wood,0,.15,.02),K(i,He(1.74,.24,1.9,.07),t.cloth,0,.42,.02),K(i,He(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])K(i,He(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);K(i,He(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)K(i,new Ye(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{K(i,He(1.9,.3,.86,.05),t.leather,0,.25,0),K(i,He(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])K(i,He(.18,.56,.86,.07),t.leather,e*.86,.38,0),K(i,He(.8,.14,.64,.06),t.leather,e*.41,.46,.06),K(i,He(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])K(i,me(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{K(i,me(.3,.03,24),t.black,0,.015,0),K(i,me(.06,.72,12),t.black,0,.37,0),K(i,me(.55,.04,32),t.oak,0,.74,0),K(i,me(.585,.02,32),t.cloth,0,.77,0),K(i,me(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])K(i,me(.11,.012,20),t.white,e,.787,0),K(i,me(.025,.1,10,.03),t.glass,e*.6,.83,.25);K(i,me(.035,.07,10),t.candle,0,.82,0),K(i,ga([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),im(i,t,-.74,0,Math.PI/2),im(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{K(i,me(.2,.02,20),t.brass,0,.01,0),K(i,me(.025,.68,10),t.brass,0,.35,0),K(i,new an(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),K(i,He(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{K(i,ga([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),K(i,me(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;K(i,new Ye(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+Ot()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){K(i,He(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),K(i,It(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),K(i,He(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])K(i,It(.045,3.4-.44,.045),t.black,n,3.4/2,s),K(i,It(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}K(i,He(1.52,.14,1.52,.025),t.dark,0,.07,0),K(i,He(1.42,.22,1.42,.02),t.brass,0,.24,0),K(i,It(1.22,3.4-.56,1.22),t.wood,0,3.4/2,0),K(i,He(1.42,.22,1.42,.02),t.brass,0,3.4-.22,0),K(i,He(1.5,.12,1.5,.02),t.dark,0,3.4-.06,0);for(let n of[.38,1.15,3.4-.36])K(i,It(1.27,.032,1.27),t.brass,0,n,0)},shelf:(i,t)=>{for(let s of[-1,1])K(i,It(.06,2.3,.46),t.wood,s*.9,1.15,-.74);K(i,It(1.76,2.3,.03),t.back,0,1.15,-.96),K(i,It(1.84,.5,.46),t.wood,0,.25,-.74),K(i,It(1.9,.08,.5),t.wood,0,2.34,-.74);let e=ga(M2,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){K(i,It(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+Ot()*.08)if(Ot()<.8){let o=.8+Ot()*.45;K(i,e,n[Ot()*3|0],r,s+.013,-.74+(Ot()-.5)*.12,0,0,0,o,o,o)}}K(i,It(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{K(i,It(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])K(i,It(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)K(i,It(.3,.012,.012),t.black,e,1.78+n*.05,-.345);K(i,It(.02,.14,.03),t.black,e+.18,1.1,-.34)}K(i,It(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{K(i,It(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])K(i,He(.54,.62,.04,.015),t.wood,e,.52,-.06);K(i,He(2,.06,.86,.02),t.marble,0,1.01,-.4),K(i,It(1.9,.015,.02),t.led,0,.975,.01),K(i,me(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])K(i,It(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])K(i,ga([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{K(i,He(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){K(i,It(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)K(i,It(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}K(i,me(.08,.02,14),t.brass,.55,.785,-.62),K(i,me(.01,.36,6),t.brass,.55,.96,-.62),K(i,me(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),K(i,It(.34,.015,.24),t.black,-.15,.785,-.36),K(i,It(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){K(i,It(.9,.92,.9),t.darkMarble,0,.46,0),K(i,It(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])K(i,It(.025,.88,.025),t.darkMetal,n,1.38,s);K(i,It(.84,.88,.84),t.glass,0,1.38,0),K(i,It(.9,.06,.9),t.darkMetal,0,1.82,0),K(i,It(.72,.02,.72),t.whiteLed,0,1.78,0),K(i,new Fr(.14,.04,80,10),t.steel,0,1.26,0,.4,Ot()*3,0),K(i,new Vs(.09),t.cyanLed,0,1.26,0);return}K(i,It(.9,1.1,.9),t.marble,0,.55,0),K(i,It(.96,.03,.96),t.brass,0,1.115,0),K(i,new Fr(.15,.045,80,10),t.brass,0,1.42,0,.4,Ot()*3,0)},bench:(i,t)=>{K(i,He(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])K(i,It(.08,.3,.56),t.darkMetal,e,.15,0);K(i,It(1.6,.03,.06),t.steel,0,.28,0)},holo:(i,t)=>{let e=sm();K(i,me(.34,.1,8),t.darkMetal,0,.05,0),K(i,me(.2,.82,8,.17),t.darkMetal,0,.5,0);for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8;K(i,It(.03,.7,.04),t.steel,Math.cos(r)*.19,.5,Math.sin(r)*.19,0,-r)}K(i,me(.27,.1,8),t.darkMetal,0,.96,0),K(i,new an(.235,.012,6,40),t.cyanLed,0,1.012,0,Math.PI/2),K(i,new an(.205,.008,6,40),t.cyanLed,0,.3,0,Math.PI/2),K(i,me(.08,.04,16),t.whiteLed,0,1.03,0);let n=new we;n.userData.dyn=!0,i.add(n),K(n,me(.06,.42,28,.42,!0),e.cone,0,1.24,0),K(n,new Ye(.44,28,18),e.wire,0,1.82,0),K(n,new Ye(.42,32,20),e.globe,0,1.82,0);for(let[s,r,o]of[[1.35,.2,.62],[1.1,-.5,.68],[1.7,.7,.58]])K(n,new an(o,.005,4,72),e.ring,0,1.82,0,s,0,r)},coolpod:(i,t)=>{let e=sm(),n=-.45,s=2.35;K(i,me(.64,.24,8),t.darkMetal,0,.12,n,0,Math.PI/8),K(i,me(.64,.26,8),t.darkMetal,0,s+.13,n,0,Math.PI/8);for(let o of[.27,s-.02])K(i,me(.62,.05,8),t.steel,0,o,n,0,Math.PI/8);K(i,It(.62,s-.3,.5),t.darkMetal,0,s/2+.12,n),K(i,It(.56,s-.45,.012),t.rackFace,0,s/2+.12,n+.252);for(let o=0;o<9;o++)K(i,It(.5,.012,.012),t.cyanLed,0,.45+o*.2,n+.26);let r=new we;r.userData.dyn=!0,i.add(r),K(r,me(.55,s-.3,8,.55,!0),e.liquid,0,s/2+.12,n,0,Math.PI/8),K(i,me(.6,s-.28,8,.6,!0),t.glass,0,s/2+.12,n,0,Math.PI/8);for(let o=0;o<8;o++){let a=o/8*Math.PI*2;K(i,It(.035,s-.28,.035),t.darkMetal,Math.cos(a)*.6,s/2+.12,n+Math.sin(a)*.6,0,-a)}for(let o of[-.25,.25])K(i,me(.05,3.4-s-.26,12),t.steel,o,(3.4+s+.26)/2,n-.2);K(i,It(.2,.05,.02),t.screen,.3,.14,n+.6)},robotarm:(i,t)=>{K(i,He(1.7,.08,.8,.015),t.darkMetal,0,.88,-.55);for(let c of[-1,1])K(i,It(.08,.84,.7),t.darkMetal,c*.78,.42,-.55);K(i,It(1.6,.02,.02),t.cyanLed,0,.85,-.16),K(i,He(.3,.12,.22,.02),t.steel,-.35,.98,-.5),K(i,It(.2,.02,.14),t.screen,-.35,1.045,-.5),K(i,me(.16,.08,20),t.darkMetal,.42,.96,-.6);let e=new we;e.position.set(.42,1,-.6),e.scale.setScalar(1.45),e.userData.dyn=!0,i.add(e),K(e,me(.11,.16,18),t.steel,0,.08,0);let n=new we;n.position.y=.18,e.add(n),K(n,new Ye(.075,14,10),t.darkMetal,0,0,0),K(n,He(.09,.5,.09,.02),t.steel,0,.25,0),K(n,It(.012,.4,.012),t.cyanLed,.047,.25,0);let s=new we;s.position.y=.5,n.add(s),K(s,new Ye(.06,12,8),t.darkMetal,0,0,0),K(s,He(.07,.42,.07,.015),t.steel,0,.21,0);let r=new we;r.position.y=.42,s.add(r),K(r,me(.045,.08,14),t.darkMetal,0,.02,0),K(r,new an(.046,.008,6,18),t.cyanLed,0,.05,0,Math.PI/2);for(let c of[-1,1])K(r,It(.015,.09,.03),t.steel,c*.025,.1,0);let o=[],a=new Ce({color:new Bt(3.2,2.2,1.1),fog:!1});for(let c=0;c<7;c++){let h=K(r,It(.004,.004,.05),a,0,.16,0);o.push(h)}let l=Ot()*6;qc.push(c=>{let h=Math.sin(c*3.1+l)>.2;for(let u=0;u<o.length;u++){let p=o[u],f=(c*7+u*.37)%1;if(p.visible=h,h){let d=u*2.4+Math.floor(c*7+u*.37)*1.7;p.position.set(Math.cos(d)*f*.14,.16+f*.08-f*f*.2,Math.sin(d)*f*.14),p.rotation.set(d,d*1.3,0),p.scale.setScalar(1-f)}}e.rotation.y=-.5+Math.sin(c*.45+l)*.9,n.rotation.x=.55+Math.sin(c*.6+l)*.3,s.rotation.x=1.45+Math.sin(c*.8+l*1.3)*.35,r.rotation.y=c*1.2})},serverbank:(i,t)=>{K(i,It(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),K(i,It(1.12,2.08,.03),t.rackFace,0,1.16,-.095),K(i,It(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])K(i,It(.025,.45,.03),t.black,e,1.16,-.055)}};function lm(i,t,e,n){let s=Sd(),r=new we,o=t.theme==="matrix",a=o?s.darkMetal:s.led,l=Pe({color:o?1449761:15260872,roughness:.85,emissive:o?198664:1840142}),c=[],h=.32,u=.55,p=3.4-h;for(let _ of t.rooms){let v=_.x*2,w=(_.x+_.w)*2,M=_.y*2,b=(_.y+_.h)*2,S=(v+w)/2,C=(M+b)/2,R=w-v,L=b-M;if(!(R<5||L<5)){for(let[F,z,D,V]of[[S,M+u/2,R,u],[S,b-u/2,R,u],[v+u/2,C,u,L-2*u],[w-u/2,C,u,L-2*u]])K(r,It(D,h,V),l,F,3.4-h/2,z);for(let[F,z,D,V]of[[S,M+u,R-2*u,.03],[S,b-u,R-2*u,.03],[v+u,C,.03,L-2*u],[w-u,C,.03,L-2*u]])K(r,It(D,.03,V),a,F,p+.02,z);if(R>=10)for(let F=v+6;F<w-4;F+=6){K(r,It(.36,h,L-2*u),l,F,3.4-h/2,C);for(let z of[-.19,.19])K(r,It(.025,.025,L-2*u),a,F+z,p+.02,C)}if(L>=10)for(let F=M+6;F<b-4;F+=6){K(r,It(R-2*u,h,.36),l,S,3.4-h/2,F);for(let z of[-.19,.19])K(r,It(R-2*u,.025,.025),a,S,p+.02,F+z)}for(let F=v+1.2;F<w-.6;F+=2.4)c.push([F,p,M+u/2],[F,p,b-u/2]);if(!o&&(_.type==="bar"||_.type==="lobby"||_.type==="suite"||_.type==="gallery")){let F=Math.max(1,Math.floor(R/5));for(let z=0;z<F;z++){let D=v+R*(z+.5)/F,V=2.35;K(r,me(.006,3.4-V,4),s.black,D,(3.4+V)/2,C),K(r,ga([[.012,.3],[.08,.27],[.2,.15],[.29,0],[.28,-.01],[.19,.13],[.07,.25],[.01,.28]],24),s.brass,D,V-.3+.01,C),K(r,new Ye(.07,10,8),s.bulb,D,V-.27,C)}}else for(let F=v+2;F<w-1;F+=3)for(let z=M+2;z<b-1;z+=3)c.push([F,3.4,z])}}for(let _=0;_<46;_+=2)for(let v=0;v<46;v+=2)t.at(v,_)===0&&!t.rooms.some(w=>v>=w.x&&_>=w.y&&v<w.x+w.w&&_<w.y+w.h)&&c.push([(v+.5)*2,3.4,(_+.5)*2]);let f=me(.075,.02,14),d=new $n(f,o?s.whiteLed:s.bulb,c.length),x=new Zt;c.forEach((_,v)=>{x.makeTranslation(_[0],_[1]-.008,_[2]),d.setMatrixAt(v,x)}),i.add(d);let g=jn(cn(128,96,(_,v,w)=>{let M=_.createLinearGradient(0,0,v,w);o?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),_.fillStyle=M,_.fillRect(0,0,v,w),_.fillStyle=o?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",_.beginPath(),_.arc(v*.65,w*.42,22,0,7),_.fill(),_.fillStyle="rgba(12,14,16,0.65)",_.fillRect(0,w*.66,v,w*.34)}),1,!0),m=Pe({map:g,roughness:.45}),y=[];for(let[_,v]of e)for(let[w,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(_+w,v+M))continue;let b=_-w,S=v-M,C=!0;for(;b>=0&&S>=0&&b<46&&S<46;){if(t.at(b,S)!==1){C=!1;break}b-=w,S-=M}let R=(_+.5+w*.5)*2,L=(v+.5+M*.5)*2,F=Math.atan2(w,M);if(o&&(_*3+v*5)%3===0){let z=xa(r,R,L,F),D=2/2-.02;K(z,It(.14,3.4-.1,C?.1:.05),s.darkMetal,D,3.4/2,C?.04:.02),K(z,It(.028,3.4-.5,.03),s.cyanLed,D,3.4/2,C?.1:.05)}if(!C){if((_*7+v*3)%4===0){let z=xa(r,R,L,F);o?(K(z,It(.08,.65,.03),s.darkMetal,0,1.85,.015),K(z,It(.022,.54,.02),s.cyanLed,0,1.85,.03)):(K(z,It(.1,.22,.03),s.brass,0,1.85,.015),K(z,me(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),K(z,me(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let D=new Xe;D.position.set(R+w*.025,1.88,L+M*.025),D.rotation.y=F,D.updateMatrix(),y.push(D.matrix)}else if((_*5+v*11)%6===0&&t.at(_+w,v+M)===0){let z=xa(r,R,L,F);K(z,It(1.15,.85,.04),o?s.ceramic:s.wood,0,1.88,.02),K(z,It(1.06,.76,.045),o?s.steel:s.brass,0,1.88,.022),K(z,It(1,.7,.05),m,0,1.88,.025)}}}if(y.length){let _=jn(cn(64,128,(w,M,b)=>{let S=w.createRadialGradient(M/2,b/2,2,M/2,b/2,b*.5);o?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),w.fillStyle=S,w.fillRect(0,0,M,b)}),1,!0),v=new $n(new qe(1.1,2.1),new Ce({map:_,transparent:!0,opacity:o?.22:.36,blending:ri,depthWrite:!1,fog:!1}),y.length);y.forEach((w,M)=>v.setMatrixAt(M,w)),i.add(v)}o&&S2(i,r,t,s),wd(r,i)}function S2(i,t,e,n){let s=(l,c)=>e.rooms.find(h=>l>=h.x&&c>=h.y&&l<h.x+h.w&&c<h.y+h.h),r=Pe({color:790032,roughness:.7}),o=(l,c,h,u,p)=>{let f=xa(t,l,c,u==="x"?0:Math.PI/2);K(f,It(h,.012,.34),n.darkMetal,0,p,0);for(let d of[-.17,.17])K(f,It(h,.07,.012),n.darkMetal,0,p+.035,d);for(let d=-h/2+.06;d<h/2;d+=.12)K(f,It(.012,.014,.34),n.black,d,p+.008,0);for(let d of[-h/2+.2,h/2-.2])for(let x of[-.16,.16])K(f,me(.007,3.4-p,5),n.steel,d,(3.4+p)/2,x);for(let[d,x]of[[-.09,.032],[0,.026],[.08,.036]])K(f,me(x,h,8),r,0,p+.012+x,d,0,0,Math.PI/2)};for(let l=0;l<46;l++)for(let c=0;c<46;c++){if(e.at(c,l)===1||s(c,l))continue;let h=e.at(c-1,l)!==1||e.at(c+1,l)!==1,u=(c+.5)*2,p=(l+.5)*2;h?o(u,p+.55,2,"x",3.4-.2):o(u+.55,p,2,"z",3.4-.2)}let a=(l,c,h,u,p,f)=>{let d=[];for(let x=0;x<=12;x++){let g=x/12;d.push(new I(l+(h-l)*g,p-Math.sin(g*Math.PI)*f,c+(u-c)*g))}K(t,new No(new Lr(d),16,.022,6),r)};for(let l of e.rooms){if(l.w<4||l.h<4)continue;let c=l.w>=l.h,h=l.x*2,u=l.y*2,p=l.w*2,f=l.h*2,d=3.4-.34,x=(c?p:f)-1.6,g=Math.max(1,Math.floor((c?f:p)/4));for(let m=0;m<g;m++){let y=(c?f:p)*(m+.5)/g,_=c?h+p/2:h+y,v=c?u+y:u+f/2;if(o(_,v,x,c?"x":"z",d),Ot()<.7){let w=(Ot()-.5)*x*.6,M=1.4+Ot()*1.2;c?a(_+w,v+.12,_+w+M,v+.12,d,.35+Ot()*.5):a(_+.12,v+w,_+.12,v+w+M,d,.35+Ot()*.5)}}}for(let l of e.rooms){if(l.type!=="dome"&&l.type!=="lab"&&l.type!=="server")continue;let c=null;for(let x=0;x<40&&!c;x++){let g=l.x+1+Math.floor(Ot()*Math.max(1,l.w-4)),m=l.y+1+Math.floor(Ot()*Math.max(1,l.h-3)),y=g+3<=l.x+l.w-1&&m+2<=l.y+l.h-1;for(let _=m-1;y&&_<m+3;_++)for(let v=g-1;v<g+4;v++)e.at(v,_)!==0&&(y=!1);y&&(c={x:g,y:m})}if(!c)continue;let h=c.x*2+.15,u=c.y*2+.15,p=6-.3,f=4-.3,d=new $t(new qe(p,f),nm());d.rotation.x=-Math.PI/2,d.position.set(h+p/2,.004,u+f/2),d.material.polygonOffset=!0,d.material.polygonOffsetFactor=-2,i.add(d),jp(d);for(let[x,g,m,y]of[[h+p/2,u,p+.12,.08],[h+p/2,u+f,p+.12,.08],[h,u+f/2,.08,f],[h+p,u+f/2,.08,f]])K(t,It(m,.022,y),n.darkMetal,x,.011,g),K(t,It(m>y?m:.012,.006,m>y?.012:y),n.cyanLed,x+(m>y?0:x<h+p/2?.03:-.03),.024,g+(m>y?g<u+f/2?.03:-.03:0));if(l.type!=="dome")break}}var w2=-.62,jc={};function Gr(i,t="solstice"){if(jc[t])return jc[t];let e=t==="matrix",n=new fi,s=(l,c=1)=>new Ce({color:new Bt(l).multiplyScalar(c),side:_n}),r=new $t(new on(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let o=(l,c,h,u,p,f,d,x=0,g=0)=>{let m=new $t(new qe(l,c),new Ce({color:new Bt(h).multiplyScalar(u),side:un}));m.position.set(p,f,d),m.rotation.set(g,x,0),n.add(m)};if(e){for(let l of[-6,-2,2,6])o(3.4,4.4,6191744,1.2,l,3.2,-9.9);o(18,.25,10273992,1.6,0,1.2,-9.85),o(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])o(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])o(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);o(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{o(18,4,16761976,4.2,0,3,-9.9),o(18,1.2,16770744,6,0,1.2,-9.85),o(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])o(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);o(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let a=new zr(i);return jc[t]=a.fromScene(n,.03).texture,a.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),jc[t]}var Qc=null;function E2(){if(Qc)return Qc;let i=128,t=Jn(i,{blur:2}),e=Jn(i,{blur:0});return Qc={nFine:Vn(t,i,1.2,2),rHard:Es(t,i,.38,.3,2),nFib:Vn(e,i,2.5,3),rWall:Es(t,i,.82,.2,2)},Qc}function cm(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Yn(s);return r.wrapS=r.wrapT=ps,r.repeat.set(n,n),r.colorSpace=Je,r.anisotropy=4,r}function th(i,t){tm();let e=i.theme||"solstice",n=e==="matrix",s=new fi;s.background=new Bt(n?857367:2628114),s.fog=n?new go(3953238,.03):new Tr(3810584,18,74);let r=92;s.environment=Gr(t,e),s.environmentIntensity=n?1.1:.9;let o=new Ki(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(o);let a=new Ti(n?11718354:16756312,n?1.55:1.75);a.position.set(r/2-58,12,r/2-34),a.target.position.set(r/2,0,r/2),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-5e-4,a.shadow.normalBias=.04,Object.assign(a.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(a,a.target),s.add(new Bo(n?2900036:4862500,n?.65:.16));let l=E2(),c=[],h=new Xc,u={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:o,hemiBase:o.intensity,refl:h};i.colliders=[],i.colGrid=Array.from({length:2116},()=>null);let p=[],f=(G,k,Z,tt,ct,nt)=>{let pt={x0:G,z0:k,x1:Z,z1:tt,y1:ct,tall:nt};i.colliders.push(pt);let re=Math.max(0,Math.floor(G/2)),Nt=Math.min(45,Math.floor(Z/2)),oe=Math.max(0,Math.floor(k/2)),ue=Math.min(45,Math.floor(tt/2));for(let xt=oe;xt<=ue;xt++)for(let mt=re;mt<=Nt;mt++){let Pt=xt*46+mt;i.colGrid[Pt]||(i.colGrid[Pt]=[]),i.colGrid[Pt].push(pt)}let at=new Zt;at.compose(new I((G+Z)*.5,.006,(k+tt)*.5),new wn().setFromEuler(new In(-Math.PI/2,0,0)),new I(Math.max(.4,(Z-G)*1.28),Math.max(.4,(tt-k)*1.28),1)),p.push(at)},d=new qe(2,2);d.rotateX(-Math.PI/2);let x=new Zt,g=new Bt,m=new Bt(1,1,1),y=rm(e);for(let G=0;G<4;G++){let k=pt=>i.floorHard?i.floorHard[pt]:0,Z=0;for(let pt=0;pt<2116;pt++)i.g[pt]!==1&&k(pt)===G&&Z++;if(!Z)continue;let tt=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];Xp(y[G],tt[G][0],tt[G][1],n&&G===2?1:0);let ct=new $n(d,y[G],Z);h.hide.push(ct),ct.receiveShadow=!0;let nt=0;for(let pt=0;pt<46;pt++)for(let re=0;re<46;re++){let Nt=pt*46+re;i.g[Nt]===1||k(Nt)!==G||(x.makeTranslation((re+.5)*2,0,(pt+.5)*2),ct.setMatrixAt(nt,x),g.setHex(i.floorCol[Nt]),G===0?g.multiplyScalar(1.15):G===1||n&&G===2?g.copy(m):n&&G===3?g.setHex(14213346):g.lerp(m,.3).multiplyScalar(.85),g.multiplyScalar(.95+(re*7+pt*13)%5*.012),ct.setColorAt(nt,g),nt++)}s.add(ct)}let _=new $t(new qe(r,r),am(e));_.rotation.x=Math.PI/2,_.position.set(r/2,3.4,r/2),_.receiveShadow=!0,_.castShadow=!0,s.add(_);let v=(G,k)=>i.at(G,k)!==1,w=[];for(let G=0;G<46;G++)for(let k=0;k<46;k++)i.at(k,G)===1&&(v(k+1,G)||v(k-1,G)||v(k,G+1)||v(k,G-1))&&w.push([k,G]);let M=(G,k,Z,tt)=>{let ct=G,nt=k;for(;ct>=0&&nt>=0&&ct<46&&nt<46;){if(i.at(ct,nt)!==1)return!1;ct+=Z,nt+=tt}return!0},b=Zp(e),S=new qe(2,3.4-.75),C=[],R=[],L=[],F=new Set;for(let[G,k]of w)for(let[Z,tt,ct]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!v(G+Z,k+tt)||!M(G-Z,k-tt,-Z,-tt))continue;F.add(k*46+G);let nt=new Xe;nt.position.set((G+.5+Z*.502)*2,.4+(3.4-.75)/2,(k+.5+tt*.502)*2),nt.rotation.y=ct,nt.updateMatrix(),C.push(nt.matrix);let pt=new Xe;if(pt.position.set((G+.5+Z*.505-tt*.5)*2,(3.4-.35)/2+.2,(k+.5+tt*.505+Z*.5)*2),pt.updateMatrix(),L.push(pt.matrix),(G*3+k)%5===0&&c.push({x:(G+.5+Z*1.2)*2,y:2.2,z:(k+.5+tt*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(G+k)%2===0){let re=new Xe;if(re.position.set((G+.5+Z*1.45)*2,1.55,(k+.5+tt*1.45)*2),re.rotation.set(0,ct,0),re.rotateX(-.62),re.updateMatrix(),R.push(re.matrix),n){let Nt=new Xe;Nt.position.set((G+.5+Z*1.2)*2,1.6,(k+.5+tt*1.2)*2),Nt.rotation.set(0,ct+Math.PI/2,0),Nt.rotateZ(w2),Nt.updateMatrix(),R.push(Nt.matrix)}}}let z=w.filter(([G,k])=>!F.has(k*46+G)),D=w.filter(([G,k])=>F.has(k*46+G)),V=new on(2,3.4,2);V.translate(0,3.4/2,0);let j=qp(om(e),n);if(z.length){let G=new $n(V,j,z.length);G.castShadow=!0,G.receiveShadow=!0,z.forEach(([k,Z],tt)=>{x.makeTranslation((k+.5)*2,0,(Z+.5)*2),G.setMatrixAt(tt,x)}),s.add(G)}if(D.length){let G=new $n(V,j,D.length);G.castShadow=!1,G.receiveShadow=!0,D.forEach(([k,Z],tt)=>{x.makeTranslation((k+.5)*2,0,(Z+.5)*2),G.setMatrixAt(tt,x)}),s.add(G)}if(L.length){let G=new $n(new on(.14,3.4-.35,.14),new hn({color:1446416,roughness:.4,metalness:.65}),L.length);G.castShadow=!0,G.receiveShadow=!0,L.forEach((k,Z)=>G.setMatrixAt(Z,k)),s.add(G)}if(C.length){let G=new $n(S,b,C.length);C.forEach((k,Z)=>G.setMatrixAt(Z,k)),s.add(G)}if(R.length){let G=cm(64,128,(Z,tt,ct)=>{let nt=Z.createLinearGradient(0,0,0,ct);n?(nt.addColorStop(0,"rgba(175,212,216,0)"),nt.addColorStop(.22,"rgba(175,212,216,0.82)"),nt.addColorStop(.7,"rgba(120,168,174,0.32)"),nt.addColorStop(1,"rgba(80,125,130,0)")):(nt.addColorStop(0,"rgba(255,214,138,0)"),nt.addColorStop(.22,"rgba(255,214,138,0.85)"),nt.addColorStop(.7,"rgba(255,196,112,0.35)"),nt.addColorStop(1,"rgba(255,180,96,0)")),Z.fillStyle=nt,Z.fillRect(0,0,tt,ct),Z.globalCompositeOperation="destination-in";let pt=Z.createLinearGradient(0,0,tt,0);pt.addColorStop(0,"rgba(0,0,0,0)"),pt.addColorStop(.3,"rgba(0,0,0,1)"),pt.addColorStop(.7,"rgba(0,0,0,1)"),pt.addColorStop(1,"rgba(0,0,0,0)"),Z.fillStyle=pt,Z.fillRect(0,0,tt,ct),Z.globalCompositeOperation="source-over"}),k=new $n(new qe(1.75,3.8),Jp(new Ce({map:G,transparent:!0,opacity:n?.16:.12,blending:ri,depthWrite:!1,side:un,fog:!1})),R.length);R.forEach((Z,tt)=>k.setMatrixAt(tt,Z)),s.add(k)}for(let G of i.rooms){let k=Math.max(1,Math.floor(G.w*G.h/30));for(let Z=0;Z<k;Z++){let tt=(G.x+G.w*(Z+.5)/k)*2,ct=(G.y+G.h/2)*2;c.push({x:tt,y:3,z:ct,c:n?12769500:16763024,i:n?2.1:3.2,d:n?17:14,k:n?1.4:1.15})}}lm(s,i,w,v);for(let G of Qp())h.hide.push(G);let A=Sd(),W=(G,k=.8,Z=0)=>new hn({color:G,roughness:k,metalness:Z}),N=(G,k,Z,tt,ct=0,nt=0,pt=0)=>{let re=new $t(new on(G,k,Z),tt);return re.position.set(ct,nt+k/2,pt),re},q=new we;for(let G of i.props){let k=new we;(Ed[G.kind]||Ed.table)(k,A,e);let Z=(G.x+.5)*2,tt=(G.y+.5)*2;k.position.set(Z,0,tt),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][G.face]??0,k.updateMatrixWorld(!0);let ct=new Ln().setFromObject(k);if(G.kind==="planter")f(Z-.36,tt-.36,Z+.36,tt+.36,ct.max.y,!!G.tall);else{let nt=ct.max.x-ct.min.x>.4?.02:0,pt=ct.max.z-ct.min.z>.4?.02:0;f(ct.min.x+nt,ct.min.z+pt,ct.max.x-nt,ct.max.z-pt,ct.max.y,!!G.tall)}q.add(k)}wd(q,s,!0);let Q={drawer:()=>[N(1.3,.9,.7,A.wood,0,0,-.55),N(1.1,.04,.02,A.brass,0,.6,-.19)],suitcase:()=>[N(.9,.35,.6,A.red,0,0,-.3),N(.3,.06,.06,A.dark,0,.35,-.3)],minibar:()=>[N(.8,1,.7,A.dark,0,0,-.55),N(.7,.85,.02,W(4872796),0,.08,-.19)],medbox:()=>[N(.9,.6,.5,A.cream,0,.6,-.7),N(.3,.1,.02,A.red,0,.85,-.44)],weaponcase:()=>[N(1.5,.45,.7,W(4147770),0,0,-.45),N(1.5,.04,.72,A.steel,0,.45,-.45)],pc:()=>[N(.5,.9,.9,A.dark,0,0,-.45),N(.04,.5,.6,W(2797823),.26,.2,-.45)],safe:()=>[N(1,1.1,.9,W(3815996),0,0,-.45),N(.18,.18,.04,A.brass,.15,.6,0)],gallery:()=>[N(1,.9,1,A.marble,0,0,-.3),N(.9,.8,.9,A.glass,0,.9,-.3)],serverrack:()=>[N(1.25,2.25,.72,A.darkMetal,0,0,-.46),N(1.08,2.02,.03,A.rackFace,0,.11,-.095),N(1.12,2.08,.025,A.glass,0,.1,-.075),N(.025,.42,.03,A.black,-.5,.95,-.055),N(.025,.42,.03,A.black,.5,.95,-.055)],cybercase:()=>[N(.96,.88,.96,A.darkMarble,0,0,-.32),N(.86,.9,.86,A.glass,0,.88,-.32),N(.9,.06,.9,A.darkMetal,0,1.78,-.32),N(.78,.02,.78,A.whiteLed,0,1.75,-.32),N(.32,.24,.32,A.steel,0,1.18,-.32),N(.14,.14,.14,A.cyanLed,0,1.23,-.32)],terminal:()=>[N(.68,1.05,.56,A.darkMetal,0,0,-.42),N(.56,.4,.03,A.termScreen,0,1.05,-.3)]},ht=new Vs(.16);for(let G of i.containers){let k=new we;(Q[G.kind]||Q.drawer)().forEach(nt=>k.add(nt)),k.position.set((G.x+.5)*2,0,(G.y+.5)*2),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][G.face]??0,k.traverse(nt=>{nt.isMesh&&(nt.castShadow=!0,nt.receiveShadow=!0)}),s.add(k),k.updateMatrixWorld(!0);let Z=new Ln().setFromObject(k),tt=G.kind==="serverrack"||G.kind==="cybercase";tt&&(i.g[G.y*46+G.x]=2),f(Z.min.x,Z.min.z,Z.max.x,Z.max.z,Z.max.y,tt);let ct=new $t(ht,new Ce({color:n?6092768:16757596,fog:!1}));ct.position.set((G.x+.5)*2,tt?2.45:1.9,(G.y+.5)*2),s.add(ct),G.mesh=k,G.marker=ct}if(p.length){let G=cm(64,64,(Z,tt,ct)=>{let nt=Z.createRadialGradient(tt/2,ct/2,tt*.12,tt/2,ct/2,tt*.5);nt.addColorStop(0,"rgba(14,8,4,0.52)"),nt.addColorStop(.55,"rgba(14,8,4,0.24)"),nt.addColorStop(1,"rgba(14,8,4,0)"),Z.fillStyle=nt,Z.fillRect(0,0,tt,ct)}),k=new $n(new qe(1,1),new Ce({map:G,transparent:!0,depthWrite:!1}),p.length);p.forEach((Z,tt)=>k.setMatrixAt(tt,Z)),s.add(k)}for(let G of i.extracts){if(!G.active)continue;let k=G.x*2,Z=G.y*2,tt=new $t(new Do(2.3,2.6,48),new Ce({color:8380559,transparent:!0,opacity:.8,side:un,fog:!1}));tt.rotation.x=-Math.PI/2,tt.position.set(k,.03,Z),s.add(tt);let ct=new $t(new Hn(2.5,2.5,3.4,40,1,!0),new Ce({color:8380559,transparent:!0,opacity:.09,side:un,depthWrite:!1,fog:!1}));ct.position.set(k,3.4/2,Z),s.add(ct),c.push({x:k,y:1.5,z:Z,c:8380559,i:8,d:8,k:1.4}),G.ring=tt,G.col=ct}return Yp(i),t.shadowMap.needsUpdate=!0,u}function eh(i,t,e){let n=[];for(let o=0;o<e;o++){let a=new Ji(16763024,0,10,1.2);i.add(a),n.push(a)}let s=t.map(()=>0),r=t.map((o,a)=>a);return{pool:n,update(o,a){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-o,t[c].z-a);r.sort((c,h)=>s[c]-s[h]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,h)=>{let u=t[r[h]];if(!u){c.intensity=0;return}c.position.set(u.x,u.y,u.z),c.color.setHex(u.c),c.distance=u.d,c.decay=u.k,c.intensity=u.i*Math.min(1,(l-s[r[h]])/3)})},dispose(){n.forEach(o=>i.remove(o))}}}var sh={},ih=new Uint8Array(256);for(let i=0;i<256;i++)ih[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function hm(i){if(sh.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new fi;e.environment=Gr(i),e.environmentIntensity=1.3,e.add(new Ki(16771276,2501174,1));let n=new Ti(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new Ti(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),o=i.getClearColor(new Bt),a=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let h=Jt[c],u=h.w*112,p=h.h*112,f=zp(c);f.rotation.set(.08,Math.PI/2-.14,-.04),f.updateMatrixWorld(!0);let d=new Ln().setFromObject(f),x=d.getCenter(new I),g=d.getSize(new I);f.position.sub(x),e.add(f);let m=u/p,y=Math.max(g.y*.5,g.x*.5/m)*1.14,_=y*m,v=new Ei(-_,_,y,-y,.05,10);v.position.set(0,0,3),v.lookAt(0,0,0);let w=new $e(u,p,{format:Zn,type:Dn,depthBuffer:!0});i.setRenderTarget(w),i.clear(!0,!0,!0),i.render(e,v);let M=new Uint8Array(u*p*4);i.readRenderTargetPixels(w,0,0,u,p,M);let b=document.createElement("canvas");b.width=u,b.height=p;let S=b.getContext("2d"),C=S.createImageData(u,p),R=C.data;for(let L=0;L<p;L++){let F=p-1-L;for(let z=0;z<u;z++){let D=(F*u+z)*4,V=(L*u+z)*4;R[V]=ih[M[D]],R[V+1]=ih[M[D+1]],R[V+2]=ih[M[D+2]],R[V+3]=M[D+3]}}S.putImageData(C,0,0),sh[c]=b.toDataURL("image/png"),e.remove(f),Hc(f),w.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(o,a),i.shadowMap.enabled=l}}var Me=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,le=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([o,a])=>`<stop offset="${o}" stop-color="${a}"/>`).join("")}</linearGradient>`,nh=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,o])=>`<stop offset="${r}" stop-color="${o}"/>`).join("")}</radialGradient>`,T2={a9:Me("0 0 64 64",le("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+le("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:Me("0 0 64 64",le("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+le("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:Me("0 0 64 64",le("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+le("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:Me("0 0 64 64",le("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+le("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:Me("0 0 64 64",le("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:Me("0 0 64 64",le("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:Me("0 0 64 64",le("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+le("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:Me("0 0 64 64",le("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:Me("0 0 64 64",le("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:Me("0 0 64 84",le("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:Me("0 0 64 64",le("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:Me("0 0 64 112",le("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:Me("0 0 64 64",le("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:Me("0 0 64 64",le("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:Me("0 0 64 64",le("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:Me("0 0 64 64",le("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:Me("0 0 64 112",le("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:Me("0 0 64 112",le("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+le("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:Me("0 0 112 64",le("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:Me("0 0 64 64",le("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:Me("0 0 64 64",le("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:Me("0 0 64 64",le("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:Me("0 0 64 64",le("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:Me("0 0 112 64",le("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:Me("0 0 64 64",le("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+nh("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:Me("0 0 64 64",le("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:Me("0 0 64 168",le("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:Me("0 0 64 96",le("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:Me("0 0 64 64",le("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+le("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:Me("0 0 64 64",nh("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:Me("0 0 64 64",le("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+le("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:Me("0 0 64 64",le("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+le("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:Me("0 0 64 64",le("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+nh("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:Me("0 0 64 64",nh("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)};function um(i){return sh[i]?`<img src="${sh[i]}" alt="" draggable="false">`:T2[i]||""}var _a=new Map,Ad=()=>{},Td=()=>[],va=()=>{};function dm(i){i.refresh&&(Ad=i.refresh),i.menu&&(Td=i.menu),i.toast&&(va=i.toast)}function Rd(){_a.clear()}var Mn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function Wr(i,t){let e=Ue(i),n=Qi[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${ts(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Qs(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${Gn[e.weapon].mag}`:e.type==="armor"?r=`${Math.ceil(i.dur)}/${e.armor.dur}`:e.type==="backpack"&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let o=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${o}>${um(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function Xr(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",_a.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=Wr(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||mm(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function fm(i,t,e,n,s,r){i.innerHTML="";let o=document.createElement("div");o.className="slot-box",o.dataset.drop="1";let a=e();if(o.innerHTML=`<span class="sl-k">${t}</span>`,a){let l=Wr(a);l.classList.add("in-slot"),l.style.width="",l.style.height="",mm(l,a,{kind:"slot",get:e,set:n,owner:r}),o.appendChild(l)}_a.set(o,{kind:"slot",get:e,set:n,accept:s,owner:r,el:o}),i.appendChild(o)}function pm(i,t){_a.set(i,{kind:"eater",fn:t,el:i})}var ne=null;function mm(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),ir();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/ts(t);ne={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),ir(),P2(n.clientX,n.clientY,Td(t,e))}),i.addEventListener("pointerenter",n=>I2(t,i)),i.addEventListener("pointerleave",ir),i.addEventListener("dblclick",()=>{let n=Td(t,e);n[0]&&n[0].fn()})}addEventListener("pointermove",i=>{if(ne&&!(!ne.moved&&Math.hypot(i.clientX-ne.sx,i.clientY-ne.sy)<5)){if(!ne.moved){ne.moved=!0,ne.ghost=Wr(ne.item),ne.ghost.classList.add("drag-ghost"),document.body.appendChild(ne.ghost),ne.el.classList.add("dragging");let t=ne.el.getBoundingClientRect();ne.cellPx=t.width/ts(ne.item)}ne.ghost.style.left=i.clientX-ne.ox+"px",ne.ghost.style.top=i.clientY-ne.oy+"px",A2(i)}});addEventListener("keydown",i=>{if(ne&&ne.moved&&i.code==="KeyR"){let t=Ue(ne.item);if(t.w===t.h)return;ne.item.rot=!ne.item.rot;let e=Wr(ne.item);e.classList.add("drag-ghost"),e.style.left=ne.ghost.style.left,e.style.top=ne.ghost.style.top,ne.ghost.replaceWith(e),ne.ghost=e,[ne.ox,ne.oy]=[ne.oy,ne.ox]}});function gm(i,t=ne){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?_a.get(e):null}function xm(i,t,e=ne){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var hi=null;function A2(i){hi&&(hi.remove(),hi=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=gm(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(ne.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=xm(t,i),s=!t.readonly&&ia(t.grid,ts(ne.item),Qs(ne.item),e,n,ne.item)&&ym(ne.item,t);hi=document.createElement("div"),hi.className="drop-hl "+(s?"ok":"no"),hi.style.left=`calc(${e} * var(--cell))`,hi.style.top=`calc(${n} * var(--cell))`,hi.style.width=`calc(${ts(ne.item)} * var(--cell))`,hi.style.height=`calc(${Qs(ne.item)} * var(--cell))`,t.el.appendChild(hi)}function ym(i,t){let e=Ue(i);return!(e.type==="backpack"&&i.grid&&i.grid.items.length||e.type==="backpack"&&i.grid===t.grid)}addEventListener("pointerup",i=>{if(!ne)return;let t=ne;if(ne=null,hi&&(hi.remove(),hi=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=gm(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&R2(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),Ad()});function rh(i,t){if(t.kind==="grid"){let n=wp(t.grid,i);return li(t.grid,i),()=>sa(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function R2(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(rh(i,t),!0):!1;if(e.kind==="slot"){if(!e.accept(i))return va("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=rh(i,t);if(l){if(Ue(l).type==="backpack"&&l.grid&&l.grid.items.length)return c(),va("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305"),!1;if(t.kind==="grid"){let h={x:0,y:0},u=C2(t.grid,l);if(!u)return c(),va("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=u.rot,sa(t.grid,l,u.x,u.y)}else if(t.accept?t.accept(l):Ue(l).slot===Ue(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!ym(i,e))return va("\u5148\u6E05\u7A7A\u80CC\u5305\u91CC\u7684\u4E1C\u897F"),!1;let[r,o]=xm(e,n,s),a=Ue(i);if(a.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&o>=l.y&&r<l.x+ts(l.item)&&o<l.y+Qs(l.item)){let c=a.stack-l.item.qty;if(c<=0)return!1;let h=Math.min(c,i.qty);return l.item.qty+=h,i.qty-=h,i.qty<=0&&rh(i,t),!0}}return ia(e.grid,ts(i),Qs(i),r,o,i)?(rh(i,t),sa(e.grid,i,r,o),!0):!1}function C2(i,t){for(let e of[!1,!0]){let n=Ue(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let o=0;o<=i.h-r;o++)for(let a=0;a<=i.w-s;a++)if(ia(i,s,r,a,o))return{x:a,y:o,rot:e}}return null}var yi=null;function P2(i,t,e){if(Vr(),!e.length)return;yi=document.createElement("div"),yi.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{Vr(),s.fn(),Ad()},yi.appendChild(r)}document.body.appendChild(yi);let n=yi.getBoundingClientRect();yi.style.left=Math.min(i,innerWidth-n.width-8)+"px",yi.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function Vr(){yi&&(yi.remove(),yi=null)}addEventListener("pointerdown",i=>{yi&&!yi.contains(i.target)&&Vr()},!0);var Bi=null;function I2(i,t){if(ne)return;ir();let e=Ue(i),n=Qi[e.rarity],s="";if(e.type==="weapon"){let l=Gn[e.weapon];s=`<div class="tl">\u4F24\u5BB3 <b>${l.dmg}${l.pellets>1?"\xD7"+l.pellets:""}</b></div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 \u53E3\u5F84 ${Jt[Object.keys(Jt).find(c=>Jt[c].caliber===l.caliber)].short}</div>`}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 \u51CF\u4F24 <b>${Math.round(e.armor.cut*100)}%</b></div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${e.armor.dur}</b></div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Bi=document.createElement("div"),Bi.className="tip",Bi.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${Mn(Ci(i))}</b></div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Bi);let r=t.getBoundingClientRect(),o=Bi.getBoundingClientRect(),a=r.right+8;a+o.width>innerWidth-8&&(a=r.left-o.width-8),Bi.style.left=Math.max(8,a)+"px",Bi.style.top=Math.max(8,Math.min(r.top,innerHeight-o.height-8))+"px"}function ir(){Bi&&(Bi.remove(),Bi=null)}var Cd=(i,t=document)=>t.querySelector(i),L2={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},oh=class{constructor(t){this.root=t,t.innerHTML=`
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
      <div id="h-weapon"><div class="wn" id="h-wname"></div><div class="wa"><svg id="h-wsil" viewBox="0 0 120 40"><path></path></svg><span id="h-mag">0</span><span id="h-res">0</span></div><div id="h-wrule"><i id="h-wrel"></i></div><div class="wk"><kbd>1</kbd> \u4E3B\u6B66\u5668 <kbd>2</kbd> \u624B\u67AA <kbd>4</kbd> \u6CBB\u7597 <kbd>Tab</kbd> \u80CC\u5305</div></div>
      <div id="h-loot">\u80CC\u5305\u4EF7\u503C <b id="h-lootv">\xA50</b></div>
      <div id="h-bigmap" class="hidden"><canvas></canvas><div class="bm-legend"><span><i class="ex"></i>\u5F00\u653E\u64A4\u79BB\u70B9</span><span><i class="exo"></i>\u5DF2\u5173\u95ED</span><span><i class="ct"></i>\u672A\u641C\u7D22\u5BB9\u5668</span><span><i class="me"></i>\u4F60</span></div></div>
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=Cd("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=Cd("#h-mm canvas",t),this.big=Cd("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let o=t.at(r,s);if(o===0)n.fillStyle="rgba(200,180,150,.42)";else if(o===3)n.fillStyle="rgba(200,180,150,.26)";else if(o===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,o,a)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,h=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=h);let u=r.getContext("2d");u.clearRect(0,0,c,h),u.save();let p=a?c/96:Math.min(c,h)/184;a?(u.translate(c/2,h/2),u.rotate(e.yaw),u.scale(p,p),u.translate(-e.x/2*4,-e.z/2*4)):(u.translate((c-184*p)/2,(h-184*p)/2),u.scale(p,p)),u.drawImage(this.base,0,0);for(let d of t.containers)d.opened||(u.fillStyle="#ffb35c",u.fillRect(d.x*4+1,d.y*4+1,2,2));for(let d of n.extracts)u.beginPath(),u.arc(d.x*4,d.y*4,a?5:6,0,7),u.strokeStyle=d.active?"#7fe08f":"rgba(255,90,60,.7)",u.lineWidth=2,u.stroke(),a||(u.fillStyle=d.active?"#7fe08f":"rgba(255,120,90,.8)",u.font="bold 8px sans-serif",u.textAlign="center",u.fillText(d.name+(d.active?"":"\uFF08\u5173\u95ED\uFF09"),d.x*4,d.y*4-9));for(let d of t.enemies)!d.dead&&d.spotted>0&&(u.fillStyle=`rgba(255,67,38,${Math.min(1,d.spotted)})`,u.beginPath(),u.arc(d.x/2*4,d.z/2*4,2.2,0,7),u.fill());u.restore(),u.save(),a?u.translate(c/2,h/2):(u.translate((c-184*p)/2+e.x/2*4*p,(h-184*p)/2+e.z/2*4*p),u.rotate(-e.yaw));let f=a?7*l:8*l;u.fillStyle="#fff",u.strokeStyle="#000",u.lineWidth=1.5,u.beginPath(),u.moveTo(0,-f),u.lineTo(f*.7,f*.8),u.lineTo(0,f*.35),u.lineTo(-f*.7,f*.8),u.closePath(),u.fill(),u.stroke(),u.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let o=t.zoneName();s["h-zone"].textContent=o;let a=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(a+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor;s["h-armor"].innerHTML=c?`\u26E8 ${Math.ceil(c.dur)}`:"",s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let h=t.curWeapon(),u=h?h.item.key:"";u!==this.silKey&&(this.silKey=u,this.sil.setAttribute("d",L2[h?Jt[u].weapon:""]||"")),h?(s["h-wname"].textContent=t.itemName(h.item),s["h-mag"].textContent=h.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=h.item.mag===0?"empty":h.item.mag<=h.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let p=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,p)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=Mn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let f=this.dmgInds.length-1;f>=0;f--){let d=this.dmgInds[f];if(d.t+=e,d.t>=d.dur){d.el.remove(),this.dmgInds.splice(f,1);continue}let x=-Math.atan2(d.x-n.x,d.z-n.z)+n.yaw+Math.PI,g=d.t/d.dur,m=g<.35?1:Math.pow(1-(g-.35)/.65,1.4),y=d.t<.12?1.12-d.t/.12*.12:1;d.el.style.transform=`rotate(${x}rad) scale(${y})`,d.el.style.opacity=m.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var qr={high:{name:"\u9AD8",lights:6,samples:2,bloom:!0,scale:1,maxDpr:1.5,refl:1,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.5,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.8,maxDpr:1,refl:0,ssao:!1}},Pd=["low","mid","high"],ba=i=>qr[i.quality]||qr.mid;var Ie=(i,t=document)=>t.querySelector(i),D2=[["primary","\u4E3B\u6B66\u5668"],["sidearm","\u624B\u67AA"],["armor","\u62A4\u7532"],["backpack","\u80CC\u5305"]],ah=class{constructor(t){this.app=t,this.root=Ie("#ui"),this.mode=null,this.tab="stash",dm({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,ir(),Vr(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),Rd(),ir(),Vr()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){Rd(),this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult()}gearPanel(t,e){t.innerHTML='<div class="gp-slots"></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div><div class="gp-sec"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div>';let n=Ie(".gp-slots",t);for(let[r,o]of D2){let a=document.createElement("div");a.className="gp-slot s-"+r,n.appendChild(a),fm(a,o,()=>this.lo[r],l=>{this.lo[r]=l,e==="raid"&&(r==="primary"||r==="sidearm")&&this.app.raid?.onGearChanged()},l=>Ue(l).slot===r,e)}Xr(Ie(".g-pockets",t),this.lo.pockets,{owner:e});let s=En(this.lo.backpack);s?(Xr(Ie(".g-bag",t),s,{owner:e}),Ie(".bagv",t).textContent=Mn(Pi(s))):Ie(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',Xr(Ie(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${Mn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Ie(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(a=>Ue(a.item).type==="loot"),r=s.reduce((a,l)=>a+Math.round(Ci(l.item)*na),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${Mn(Pi(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${Mn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Ie("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Ie(".gear-host",n),"hideout"),Xr(Ie(".stash-host",n),t.stash,{owner:"stash"});let o=Ie(".mid",n);this.tab==="trader"?this.drawTrader(o):this.drawSummary(o)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",Mn(n.best)]].map(([o,a])=>`<div><b>${a}</b><span>${o}</span></div>`).join("")}</div>
      <div class="colh" style="margin-top:2.4rem">\u51FA\u53D1\u68C0\u67E5</div>
      <div class="checks">${r.length?r.map(o=>`<div class="ck warn">\u26A0 ${o}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="how"><div class="colh">\u73A9\u6CD5</div>
        <p>\u8FDB\u5165\u9152\u5E97\u9876\u5C42\uFF0C<b>\u641C\u522E</b>\u5BB9\u5668\u548C\u5C38\u4F53\u91CC\u7684\u503C\u94B1\u7269\u54C1\uFF0C\u7136\u540E\u8D76\u5230\u672C\u5C40\u5F00\u653E\u7684<b>\u64A4\u79BB\u70B9</b>\u7AD9\u6EE1 8 \u79D2\u64A4\u79BB\u3002</p>
        <p>\u6210\u529F\u64A4\u79BB\uFF0C\u8EAB\u4E0A\u6240\u6709\u4E1C\u897F\u90FD\u4F1A\u5E26\u56DE\u4ED3\u5E93\uFF1B<b>\u9635\u4EA1</b>\u6216\u8D85\u65F6\u5219\u4E22\u5931\u5168\u90E8\u88C5\u5907\uFF0C\u53EA\u6709<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u80FD\u4FDD\u4F4F\u3002</p>
        <p class="keys"><kbd>WASD</kbd> \u79FB\u52A8 <kbd>Shift</kbd> \u51B2\u523A <kbd>C</kbd> \u8E72\u4E0B <kbd>\u53F3\u952E</kbd> \u7784\u51C6 <kbd>R</kbd> \u6362\u5F39 <kbd>F</kbd> \u641C\u7D22 <kbd>Tab</kbd> \u80CC\u5305 <kbd>4</kbd> \u6CBB\u7597 <kbd>M</kbd> \u5730\u56FE</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">\u76EE\u6807\u533A\u57DF</div>
      <div class="map-pick">${Object.values(Ms).map(o=>`<button class="mp-btn ${this.app.selectedMap===o.id?"on":""}" data-map="${o.id}"><b>${o.name}</b><span>${o.tag} \xB7 ${o.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(o=>o.onclick=()=>{this.app.selectedMap=o.dataset.map,this.refresh()}),Ie("#go",t).onclick=()=>this.tryDeploy(),Ie("#kit",t)&&(Ie("#kit",t).onclick=()=>{Ip(this.p),Ss(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","sidearm"])if(t[s]){let r=Gn[Jt[t[s].key].weapon];Uc([t.pockets,En(t.backpack)].filter(Boolean),r.caliber)+t[s].mag<r.mag&&e.push(`${Jt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}return t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F"),[t.pockets,En(t.backpack)].filter(Boolean).some(s=>s.items.some(r=>Jt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Ie(".shop",t);for(let s of _p){let r=Jt[s],o=this.p.money>=r.price,a=document.createElement("div");a.className="sh-row"+(o?"":" poor");let l=Wr(pn(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",a.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${Qi[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1`:r.type==="weapon"?`${Gn[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${Gn[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u51CF\u4F24 ${Math.round(r.armor.cut*100)}%`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${Mn(r.price)}</button>`,Ie(".sh-ic",a).appendChild(l),Ie("button",a).onclick=()=>this.buy(s),e.appendChild(a)}let n=Ie(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){N2(t,e=>this.sell(e))}buy(t){let e=Jt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=pn(t);if(!Fe(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,Ss(this.p),this.refresh()}sell(t){let e=Math.round(Ci(t)*na);return Ue(t).type==="backpack"&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u80CC\u5305"),!1):(this.p.money+=e,Ss(this.p),this.toast(`\u5356\u51FA ${Ue(t).name}  +${Mn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])Ue(n.item).type==="loot"&&(e+=Math.round(Ci(n.item)*na),li(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,Ss(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${Mn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=Ms[this.app.selectedMap]||Ms.solstice,r=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((o,a)=>o+Ci(a),0)+Pi(e.pockets)+(En(e.backpack)?Pi(En(e.backpack)):0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(Ms).map(o=>`<button class="dp-card ${o.id===s.id?"on":""}" data-map="${o.id}"><span class="kicker">${o.tag} \xB7 ${o.diff}</span><b>${o.name}</b><p>${o.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${o.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${Mn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(o=>`<div class="ck warn">\u26A0 ${o}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(o=>o.onclick=()=>{this.app.selectedMap=o.dataset.map,this.refresh()}),Ie("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${Mn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Ie(".gear-host",this.root),"raid"),t&&Xr(Ie(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Ie(".lp-bar i",this.root),n=Ie(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=Ue(t),s=[],r=this.mode==="loot"?this.app.raid:null,o=this.lo,a=e.kind==="grid"?e.grid:null,l=()=>{a?li(a,t):e.set(null)},c=()=>{a?Fe(a,t):e.set(t)},h=p=>{l();for(let f of p)if(f&&Fe(f,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},u=[o.pockets,En(o.backpack)].filter(Boolean);return n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,a)}),r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>h(u)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>h([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==o.secure&&o.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>h([o.secure])}),n.type==="med"&&e.owner==="raid"&&a&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,a),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(n.type==="backpack"){this.toast("\u80CC\u5305\u4E0D\u80FD\u5378\u4E0B\u5230\u81EA\u5DF1\u91CC\u9762");return}h(u),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(n.type==="backpack"&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u80CC\u5305");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(n.type==="backpack"&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag();return}h([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>h(u)}),s.push({label:`\u51FA\u552E <i>${Mn(Ci(t)*na)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=Ue(t),s=this.lo[n.slot];if(li(e,t),s){if(n.type==="backpack"&&s.grid&&s.grid.items.length){let r=En(t),o=[];for(let a of[...s.grid.items])li(s.grid,a.item),Fe(r,a.item)||o.push(a.item);for(let a of o)Fe(e,a)||Fe(s.grid,a)}if(!Fe(e,s)){Fe(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[n.slot]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(){let t=this.lo.backpack;if(t){for(let e of[...t.grid.items])Fe(this.p.stash,e.item)&&li(t.grid,e.item);if(t.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u80CC\u5305\u91CC\u7684\u4E1C\u897F");return}Fe(this.p.stash,t)?this.lo.backpack=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(qr[t.quality]||qr.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Ie("#sens",this.root),n=Ie("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Ie("#resume",this.root).onclick=()=>this.app.resume();let s=Ie("#t-q",this.root);s.onclick=()=>{let o=Pd.indexOf(t.quality||"mid");t.quality=Pd[(o+1)%3],s.textContent=qr[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[o,a,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Ie("#"+o,this.root);c.onclick=()=>{let h=!(t[a]??l);t[a]=h,c.classList.toggle("on",h),c.textContent=h?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Ie("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?Mn(t.value):Mn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${Mn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${Qi[Jt[r].rarity].color}">${Jt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Ie("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function N2(i,t){pm(i,t)}var is=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},Id=i=>i<=0?0:i>=1?1:i*i*(3-2*i),zi=(i,t,e)=>Id((i-t)/(e-t)),sr=(i,t)=>Math.max(-t,Math.min(t,i)),lh=class{constructor(t){this.renderer=t,this.scene=new fi,this.scene.environment=Gr(t),this.scene.environmentIntensity=1.05,this.hemi=new Ki(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new Ti(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new Ti(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new je(52,innerWidth/innerHeight,.01,10),this.root=new we,this.scene.add(this.root),this.sp={px:new is(260,30),py:new is(260,30),pz:new is(420,40),rx:new is(300,24),ry:new is(220,24),rz:new is(200,20),spr:new is(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=Gr(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t){if(this.gun&&(this.root.remove(this.gun.group),Hc(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?Gn[t]:null,!t)return;let e=Hp(t);this.gun=e,this.meta=e.meta,this.root.add(e.group),this.rest={};for(let[s,r]of Object.entries(e.parts))this.rest[s]=r.position.clone();let n=-e.meta.muzzleU-.03;this.flash=new $t(new Ye(.035,8,6),new Ce({color:16765834})),this.flash.position.set(0,0,n),this.flash.visible=!1,this.light=new Ji(16756832,0,3,1.5),this.light.position.set(0,.02,n),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&e.parts.lens&&(this.lens=e.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new $e(512,512),this.scopeCam=new je(20,1,.05,140),this.lensMat=new Ce({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let a=1;a<=4;a++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*a*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*a*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Yn(t);n.colorSpace=Je;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),o=r.createRadialGradient(128,128,70,128,128,128);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.72,"rgba(0,0,0,.25)"),o.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=o,r.fillRect(0,0,256,256),this.retScene=new fi,this.retCam=new Ei(-1,1,1,-1,0,2),this.ret=new $t(new qe(2,2),new Ce({map:n,transparent:!0,toneMapped:!1})),this.vig=new $t(new qe(2.6,2.6),new Ce({map:new Yn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=3)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,o=this.gun.parts;this.t+=t;let a=Id(e.adsK);this.e=a;let l=1-a,c=1-a*.75;s.ry.step(t,sr(e.mdx*.0011,.09)*c),s.rx.step(t,sr(e.mdy*8e-4,.07)*c),s.rz.step(t,(sr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,sr(-e.mdx*12e-5,.012)*c),s.py.step(t,sr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let h=s.spr.step(t,e.sprinting?1:0),u=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-a*.8),p=Math.cos(e.bob)*u*.7,f=-Math.abs(Math.sin(e.bob))*u,d=Math.sin(this.t*1.6)*.0012*(1-a*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-Id(this.drawT),g=e.reloadP,m=g==null?0:zi(g,.04,.16)-zi(g,.84,.97),y=e.healing?1:0,_=!n.fore,v=n.hip,w=n.ads,M=this.root;M.position.set(v[0]*l+w[0]*a+p+s.px.x-.045*h-.02*m,v[1]*l+w[1]*a+f+d+s.py.x-.012*h-.2*x+.012*m-.25*y,v[2]*l+w[2]*a+s.pz.x-.015*h+.02*m),M.rotation.set(s.rx.x-(_?.18:.08)*h-.7*x+(_?.3:.1)*m,s.ry.x+(_?.28:.62)*h+(_?.22:.045)*l,s.rz.x+(_?.18:.32)*h+(_?.25:.42)*m+(_?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let b=Math.sin(Math.PI*this.cycT);if(o.slide&&(o.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:b*.028)),o.bolt&&(o.bolt.position.z=this.rest.bolt.z+b*.03),o.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let C=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(C=Math.max(C,zi(g,.8,.86)-zi(g,.88,.95))),o.pump.position.z=this.rest.pump.z+C*.075,o.lh&&(o.lh.position.z=this.rest.lh.z+C*.075)}if(o.mag||o.lh&&n.magAt){let C=0,R=0;if(g!=null&&(C=zi(g,.08,.22)-zi(g,.74,.9),R=zi(g,.22,.36)-zi(g,.5,.68)),o.mag&&(o.mag.position.y=this.rest.mag.y-.24*R,o.mag.visible=!(g!=null&&g>.36&&g<.44),o.mag.rotation.x=-.25*R),o.lh&&n.magAt&&!o.pump){let L=n.magAt[0]-n.fore[0],F=n.magAt[1]-n.fore[1];o.lh.position.set(this.rest.lh.x,this.rest.lh.y+F*C-.24*R,this.rest.lh.z-L*C)}else if(o.lh&&_&&g!=null)o.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*R,this.rest.lh.z+.03*R);else if(o.lh&&o.pump&&g!=null){let L=n.magAt[0]-n.fore[0],F=n.magAt[1]-n.fore[1],z=Math.max(0,Math.sin(g*Math.PI*10))*zi(g,.2,.25)*(1-zi(g,.7,.74));o.lh.position.set(this.rest.lh.x,this.rest.lh.y+F*C-.03*z,this.rest.lh.z-L*C-.02*z)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*a;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let o=this.e>.35;if(o){let a=this.scopeCam;a.fov=s/this.W.scope,a.updateProjectionMatrix(),a.position.copy(n.position),a.quaternion.copy(n.quaternion).multiply(new wn().setFromEuler(new In(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(sr(l,.6),sr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,a),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=o?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function ch(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Yn(e);return n.colorSpace=Je,n}var hh=null;function vm(){return hh||(hh={soft:ch(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:ch(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,o=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let a=i.createLinearGradient(0,0,o,0);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=a,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(o,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:ch(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:ch(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},hh)}var F2=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,U2="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",Ma=class{constructor(t,e,n){this.max=e,this.i=0;let s=new Ve;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Re(this.pos,3)),s.setAttribute("tint",new Re(this.col,3)),s.setAttribute("alpha",new Re(this.al,1)),s.setAttribute("size",new Re(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new ln({vertexShader:F2,fragmentShader:U2,uniforms:{map:{value:vm().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?ri:_s}),this.pts=new bo(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:o=[1,1,1],a=1,grav:l=0,drag:c=0}={}){let h=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],h*3),this.vel.set([e.x,e.y,e.z],h*3),this.col.set(o,h*3),this.life[h]=n,this.age[h]=0,this.s0[h]=s,this.s1[h]=r,this.a0[h]=a,this.grav[h]=l,this.drag[h]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),o=s*3,a=Math.max(0,1-this.drag[s]*t);this.vel[o]*=a,this.vel[o+1]=this.vel[o+1]*a-this.grav[s]*t,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.pos[o+1]<.01&&(this.pos[o+1]=.01,this.vel[o+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},uh=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new qe(1,1),this.mat=new Ce({map:vm().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new $t(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},Ld={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},dh=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new hn({color:13145662,metalness:1,roughness:.3}),this.hull=new hn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,o]]of Object.entries(Ld)){let a=new Hn(r,r,o,8);a.rotateZ(Math.PI/2),this.geo[s]=a}}spawn(t,e,n){let s=new $t(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new I((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:Ld[t]?Ld[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,o=s.z+e.v.z*t;ci(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,ci(this.map.at(Math.floor(s.x/2),Math.floor(o/2)))&&s.y<1.2?e.v.z*=-.4:s.z=o,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function Sa(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let o=Math.floor((t.x-s)/2),a=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),h=[],u=new Set;for(let p=l;p<=c;p++)for(let f=o;f<=a;f++){let d=i.at(f,p);if(d===1||!i.colGrid&&ci(d)){let x=f*2,g=p*2;h.push([x,g,x+2,g+2])}if(i.colGrid&&f>=0&&p>=0&&f<46&&p<46){let x=i.colGrid[p*46+f];if(x)for(let g of x)u.has(g)||(u.add(g),h.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[p,f,d,x]of h)(t.x>=p&&t.x<=d||t.z>=f&&t.z<=x)&&_m(t,s,p,f,d,x);for(let[p,f,d,x]of h)t.x>=p&&t.x<=d||t.z>=f&&t.z<=x||_m(t,s,p,f,d,x)}}function _m(i,t,e,n,s,r){let o=Math.max(e,Math.min(i.x,s)),a=Math.max(n,Math.min(i.z,r)),l=i.x-o,c=i.z-a,h=l*l+c*c;if(!(h>=t*t))if(h>1e-8){let u=Math.sqrt(h),p=(t-u)/u;i.x+=l*p,i.z+=c*p}else{let u=i.x-e,p=s-i.x,f=i.z-n,d=r-i.z,x=Math.min(u,p,f,d);x===u?i.x=e-t:x===p?i.x=s+t:x===f?i.z=n-t:i.z=r+t}}function Dd(i,t,e,n,s,r,o,a,l,c,h,u){let p=-1/0,f=1/0;for(let[d,x,g,m]of[[i,n,o,c],[t,s,a,h],[e,r,l,u]]){if(Math.abs(x)<1e-9){if(d<g||d>m)return-1;continue}let y=(g-d)/x,_=(m-d)/x;if(y>_&&([y,_]=[_,y]),p=Math.max(p,y),f=Math.min(f,_),p>f)return-1}return f<0?-1:Math.max(0,p)}var _e=I,wm=new _e,k2=new _e,Em=new _e,O2=new _e,bm=new wn,Fd=new Zt,Mm={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},B2=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],z2=.29,H2=.26,G2=.44,V2=.43,fh=null;function W2(){if(fh)return fh;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,o=10+Math.random()*24;for(let a=0;a<9;a++){let l=a/9*6.283,c=o*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=Jn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,o=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+o))}});return fh={camo:jn(i,3,!0),weave:Vn(Jn(128,{blur:0}),128,2.2,14),molle:Vn(e,128,2.4,10)},fh}function Sm(i,t,e,n,s,r){let o=O2.subVectors(t,i),a=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,o.length()));o.normalize();let l=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-l*l)),h=Em.copy(s).addScaledVector(o,-s.dot(o)).normalize();return r.copy(i).addScaledVector(o,l).addScaledVector(h,c)}function ss(i,t,e){let n=wm.copy(t).normalize(),s=k2.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=Em.crossVectors(s,n);Fd.makeBasis(s,n,r),bm.setFromRotationMatrix(Fd),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(bm),i.updateMatrixWorld(!0)}var ph=(i,t=new _e)=>i.getWorldPosition(t),mh=class{constructor(t,e,n="solstice"){let s=Mm[t]||Mm.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,o=W2();this.root=new we,this.b={};let a=[];for(let[f,d,x]of B2){let g=new Rr;g.name=f,g.position.set(...x),this.b[f]=g,a.push(g),(d?this.b[d]:this.root).add(g)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(f,d,x,g=.02)=>new ws(f,d,x,2,Math.min(g,f/2.01,d/2.01,x/2.01)),h=(f,d)=>new ks(f,d,3,10),u=(f,d,x,g,m=0,y=0,_=0,v=0,w=0,M=0,b=1,S=1,C=1,R=0)=>{let L=d.index?d.toNonIndexed():d;d!==L&&d.dispose(),L.applyMatrix4(Fd.compose(new _e(m,y,_),new wn().setFromEuler(new In(v,w,M)),new _e(b,S,C)));let F=a.indexOf(this.b[f]),z=a.indexOf(this.b[f].parent),D=L.attributes.position.count,V=new Uint16Array(D*4),j=new Float32Array(D*4),A=new Float32Array(D*3),W=new Bt(g);x==="emissive"&&W.multiplyScalar(2.4);for(let N=0;N<D;N++){let q=L.attributes.position.getY(N),Q=R&&q>-R?.5*(1+q/R)*.5:0;V[N*4]=F,V[N*4+1]=z<0?F:z,j[N*4]=1-Q,j[N*4+1]=Q,A.set([W.r,W.g,W.b],N*3)}L.applyMatrix4(this.b[f].matrixWorld),L.setAttribute("skinIndex",new Re(V,4)),L.setAttribute("skinWeight",new Re(j,4)),L.setAttribute("color",new Re(A,3)),L.attributes.uv||L.setAttribute("uv",new Re(new Float32Array(D*2),2));for(let N of Object.keys(L.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(N)||L.deleteAttribute(N);l[x==="camo"&&!r.camo?"cloth":x].push(L)};u("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),u("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let f of[-.16,.16])u("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,f,0,.02);for(let f of[1,-1]){let d=f>0?"hipL":"hipR",x=f>0?"knL":"knR",g=f>0?"ftL":"ftR";u(d,h(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),u(d,c(.055,.14,.125,.018),"cloth",r.gear,f*.078,-.22,0),f<0&&u(d,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),u(x,h(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),u(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),u(g,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),u(g,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),u(g,h(.068,.1),"cloth",2235416,0,.05,0)}if(u("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),u("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let f=r.lightVest?.34:.36,d=r.lightVest?.31:.34;u("chest",c(f,d,.072,.025),"vest",r.gear,0,.045,.128),u("chest",c(f,d,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])u("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),u("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)u("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);u("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}u("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),u("chest",Nd(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),u("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),u("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&u("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||u("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),u("neck",h(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)u("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{u("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let f of[1,-1])u("head",new Ye(.028,8,6),"cloth",r.skin,f*.1,.1,0,0,0,0,.45,1,.8);u("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),u("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(u("head",new Ye(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){u("head",new Ye(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),u("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let f of[1,-1])u("head",Nd(.044,.036),"hard",1447706,f*.112,.09,0,0,0,Math.PI/2),u("head",c(.018,.022,.175,.006),"hard",1250327,f*.124,.15,-.005),u("head",c(.014,.016,.046,.004),"emissive",r.iff,f*.132,.155,-.04);u("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),u("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let f of[1,-1])u("head",c(.032,.014,.014,.004),"emissive",r.iff,f*.036,.118,.122)}else u("head",Nd(.115,.07,18),"cloth",r.gear,0,.19,0),u("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),u("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let f of[1,-1]){let d=f>0?"shL":"shR",x=f>0?"elL":"elR",g=f>0?"haL":"haR";u(d,h(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),u(d,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),u(x,h(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),u(x,h(.048,.04),"cloth",1710618,0,-.23,0),u(g,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let p=Bp(e);this.meta=p.meta;{let f=p.geo.clone(),d=f.attributes.position.count,x=a.indexOf(this.b.gun);f.applyMatrix4(this.b.gun.matrixWorld);let g=new Uint16Array(d*4),m=new Float32Array(d*4);for(let y=0;y<d;y++)g[y*4]=x,m[y*4]=1;f.setAttribute("skinIndex",new Re(g,4)),f.setAttribute("skinWeight",new Re(m,4)),l.hard.push(f)}this.skel=new _o(a),this.mats={camo:new hn({map:o.camo,vertexColors:!0,roughness:.9,normalMap:o.weave,normalScale:new ut(.6,.6)}),cloth:new hn({vertexColors:!0,roughness:.85,normalMap:o.weave,normalScale:new ut(.5,.5)}),vest:new hn({vertexColors:!0,roughness:.78,normalMap:o.molle,normalScale:new ut(1.1,1.1)}),hard:new hn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new Ce({vertexColors:!0,toneMapped:!1})};for(let f of["camo","cloth","vest","hard","emissive"]){if(!l[f].length)continue;let d=er(l[f]);if(l[f].forEach(g=>g.dispose()),f==="camo"||f==="vest"){let g=d.attributes.position,m=d.attributes.normal,y=d.attributes.uv;for(let _=0;_<g.count;_++){let v=Math.abs(m.getX(_))>Math.abs(m.getZ(_));y.setXY(_,v?g.getZ(_):g.getX(_),g.getY(_))}}let x=new vo(d,this.mats[f]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new $t(new Ye(.07,6,4),new Ce({color:new Bt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,b]of[["px","pv"],["rx","rv"],["hx","hv"]])r[b]+=(-r[M]*220-r[b]*18)*t,r[M]+=r[b]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let o=Math.hypot(e.vx,e.vz),a=new _e(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,h=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*h)*.03*Math.min(1,o/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,o*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let u=this.aimK,p=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),f=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*u-.12*(1-u),f-.02-.32*(1-u),.48*u+.22*(1-u)),n.gun.rotation.set(-e.pitch*u+1*(1-u)+.4*p+r.px*.5,.05*u,0);else{let M=-e.pitch*u+.6*(1-u)+.25*p+r.px*.4;n.gun.rotation.set(M,.06*u+.55*(1-u),-.5*p);let b=new _e(-.15,f+.01,.1),S=new _e(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(b).add(S).add(new _e(.05*(1-u),-.08*(1-u),-.05*(1-u)))}s.updateMatrixWorld(!0);let d=this.meta,x=new _e(0,1,0),g=n.gun.localToWorld(new _e(0,d.grip[1]+.03,d.grip[0]-.05)),m=this.pistol?n.gun.localToWorld(new _e(.03,d.grip[1]-.01,d.grip[0]-.02)):n.gun.localToWorld(new _e(0,d.fore[1]-.05,d.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,b=n.gun.localToWorld(new _e(0,(d.magAt||d.fore)[1]-.06,(d.magAt||d.fore)[0])),S=s.localToWorld(new _e(0,f-.25,.25)),C=Math.min(1,M/.25),R=Math.min(1,Math.max(0,(M-.3)/.2)),L=Math.min(1,Math.max(0,(M-.55)/.2)),F=Math.min(1,Math.max(0,(M-.82)/.15));m=m.clone().lerp(b,C).lerp(S,R).lerp(b,L).lerp(m,F)}for(let[M,b,S,C,R]of[["shR","elR","haR",g,-1],["shL","elL","haL",m,1]]){let L=ph(n[M]),F=new _e(R*.7,-1,-.3).applyQuaternion(s.quaternion),z=Sm(L,C,z2,H2,F,new _e);ss(n[M],L.clone().sub(z),F),ss(n[b],z.clone().sub(C),F),ss(n[S],x.clone().lerp(z.clone().sub(C).normalize(),.7),a)}let y=M=>s.localToWorld(new _e(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:y(M),from:new _e,to:new _e,s:0,step:!1})));let _=new _e(e.vx,0,e.vz),v=o>.2?.2+o*.06:.09,w=Math.max(.17,.34-o*.045);for(let M of this.feet){let b=this.feet[M.side>0?1:0],S=y(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/w),M.to.copy(S).addScaledVector(_,w*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+o*.025),M.s>=1&&(M.step=!1,M.s=0)):!b.step&&M.p.distanceTo(S)>v&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(_,w*.6),M.to.y=.08)}for(let[M,b,S,C]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let R=ph(n[M]),L=a.clone().addScaledVector(new _e(Math.cos(e.yaw),0,-Math.sin(e.yaw)),C.side*.15),F=Sm(R,C.p,G2,V2,L,new _e);ss(n[M],R.clone().sub(F),a),ss(n[b],F.clone().sub(C.p),a),ss(n[S],x,a)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let o=r.map(u=>ph(s[u]));o[2].y+=.16,o[5].add(new _e(0,-.08,0)),o[8].add(new _e(0,-.08,0));let a=o.map((u,p)=>new _e(t,0,e).multiplyScalar(p<9?2.6:.8).add(new _e((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=o.map((u,p)=>u.clone().addScaledVector(a[p],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:o,prev:l,c:c.map(([u,p])=>[u,p,o[u].distanceTo(o[p])]),t:0,map:n};let h=ph(s.gun);this.gunDrop={y:h.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,o=e.map;for(let g=0;g<s;g++){e.p.forEach((m,y)=>{let _=e.prev[y],v=(m.x-_.x)*.99,w=(m.y-_.y)*.99,M=(m.z-_.z)*.99;_.copy(m),m.x+=v,m.y+=w-9.8*r*r,m.z+=M;let b=y===2?.12:.07;if(m.y<b){m.y=b;let S=.6;m.x=_.x+(m.x-_.x)*S,m.z=_.z+(m.z-_.z)*S}ci(o.at(Math.floor(m.x/2),Math.floor(_.z/2)))&&m.y<1.2&&(m.x=_.x),ci(o.at(Math.floor(m.x/2),Math.floor(m.z/2)))&&m.y<1.2&&(m.z=_.z)});for(let m=0;m<4;m++)for(let[y,_,v]of e.c){let w=e.p[y],M=e.p[_],b=wm.subVectors(M,w),S=b.length()||1e-4,C=(S-v)/S*.5;w.addScaledVector(b,C),M.addScaledVector(b,-C)}}let a=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new _e().subVectors(a[3],a[6]),h=new _e().subVectors(a[1],a[0]),u=new _e().crossVectors(c,h).normalize();n.pelvis.position.copy(l.worldToLocal(a[0].clone()));let p=new _e().subVectors(a[9],a[12]),f=new _e().crossVectors(p,h).normalize();ss(n.pelvis,h,f),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),ss(n.neck,new _e().subVectors(a[2],a[1]),u),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,m,y]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])ss(n[g],new _e().subVectors(a[m],a[y]),u);let d=this.gunDrop,x=Math.min(1,t*6);d.y>.04&&(d.v+=9.8*t,d.y=Math.max(.04,d.y-d.v*t),n.gun.position.y=d.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},Nd=(i,t,e=10)=>new Hn(i,i,t,e);var Tm=.36,X2=0,gh=class{constructor(t,e,n,s,r="solstice"){this.id=++X2,this.raid=t,this.type=e,this.T=vp[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=Gn[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?pn(this.T.armor):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new mh(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=oa(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,o=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:o},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s){if(this.dead)return{killed:!1,dmg:0};let r=t*(e?2.2:1);if(this.armor&&!e&&this.armor.dur>0){let u=Jt[this.armor.key].armor,p=r*u.cut;r-=p,this.armor.dur=Math.max(0,this.armor.dur-p*.35)}this.hp-=r,this.hitFlash=.12;let o=this.x-n,a=this.z-s,l=Math.hypot(o,a)||1,c=Math.cos(this.yaw),h=Math.sin(this.yaw);return this.hitDir=[o/l,a/l],this.m.hit((o*c-a*h)/l,(o*h+a*c)/l,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:r}):{killed:!1,dmg:r}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=Oi(6,5),e=pn(this.T.weapon);e.mag=this.mag,Fe(t,e),this.armor&&Fe(t,this.armor);for(let n of Rp(this.T.loot,1+Math.floor(Math.random()*3)))Fe(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!ra(this.raid.map,this.x,this.z,t.x,t.z))return 0;let a=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(a*=.6),t.sprinting&&(a*=1.3),a}goTo(t,e){let n=Lp(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,o=s-this.z,a=Math.hypot(r,o);if(a<.35)return this.path.shift(),!this.path.length;let l=Math.min(a,e*t),c=this.x,h=this.z;if(Sa(this.raid.map,this,r/a*l,o/a*l,Tm),this.turnTo(Math.atan2(r,o),t*6),this.walk+=Math.hypot(this.x-c,this.z-h)*3.2,Math.hypot(this.x-c,this.z-h)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let p=e.map.rooms,f=p.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),d=this.homeRoom&&(Math.random()<.75||!f.length)?this.homeRoom:f.length?f[Math.floor(Math.random()*f.length)]:p[0];d&&this.goTo((d.x+1+Math.random()*Math.max(1,d.w-2))*2,(d.y+1+Math.random()*Math.max(1,d.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let p=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,p&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let p=n.x-this.x,f=n.z-this.z,d=Math.hypot(p,f);this.turnTo(Math.atan2(p,f),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,m=0;if(d>x?(g+=p/d,m+=f/d):d<4&&(g-=p/d,m-=f/d),g+=-f/d*this.strafe*.8,m+=p/d*this.strafe*.8,g||m){let y=this.x,_=this.z;Sa(e.map,this,g*1.9*t,m*1.9*t,Tm),this.walk+=Math.hypot(this.x-y,this.z-_)*3.2,r=!0}this.shoot(t,d);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,ta.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let o=t>0?(this.x-this.px)/t:0,a=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),h=-Math.cos(n.yaw),u=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*h>-2.5);if(this.m.root.visible=u,u){let p=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:o,vz:a,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:p,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=yp,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let o=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?o*1.15:o+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let a=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*a*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let h=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,h,e)}};var Ze=null,Rs=null,rs=null,xh=null,Ud=null,Cm=.6;function q2(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0;for(let l=0;l<n;l++)a=a*.6+(Math.random()*2-1)*.4,o[l]=a*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));o[c]+=(Math.random()-.5)*.9}}return s}function qn(){if(Ze)return Ze;try{Ze=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=Ze.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,rs=Ze.createBiquadFilter(),rs.type="lowpass",rs.frequency.value=2e4,rs.Q.value=.5,Rs=Ze.createGain(),Rs.gain.value=Cm,Rs.connect(rs),rs.connect(i),i.connect(Ze.destination);let t=Ze.createConvolver();t.buffer=q2(Ze,1.7,3.2),xh=Ze.createGain(),xh.gain.value=.32,xh.connect(t),t.connect(Rs),Ud=Ze.createBuffer(1,Ze.sampleRate*1.2,Ze.sampleRate);let e=Ud.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return Ze}function kd(){let i=qn();i&&i.state==="suspended"&&i.resume()}function Od(i){Cm=i,Rs&&(Rs.gain.value=i)}function Qn(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=Ze.createGain();r.gain.value=t;let o=Ze.createBiquadFilter();o.type="lowpass",o.frequency.value=n,r.connect(o);let a=Ze.createStereoPanner?Ze.createStereoPanner():null;if(a?(a.pan.value=Math.max(-1,Math.min(1,e)),o.connect(a),a.connect(Rs)):o.connect(Rs),s>0){let l=Ze.createGain();l.gain.value=s,o.connect(l),l.connect(xh)}return r}function ke(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:o=.8,gain:a=1,att:l=.001,rate:c=1}={}){let h=Ze.createBufferSource();h.buffer=Ud,h.playbackRate.value=c;let u=Ze.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(s,t),r&&u.frequency.exponentialRampToValueAtTime(r,t+e),u.Q.value=o;let p=Ze.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(a,t+l),p.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u),u.connect(p),p.connect(i),h.start(t,Math.random()*.8,e+.05)}function kn(i,t,e,n,s,r,o="sine",a=.002){let l=Ze.createOscillator();l.type=o,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=Ze.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var yh=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},Am={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function Bd(i,t=0,e=0){let n=qn();if(!n)return;let s=Am[i]||Am.pistol,r=n.currentTime+e/343,o=Math.min(1,e/50),a=.94+Math.random()*.12,l=Qn(r,yh(e,t,{send:s.tail*(.5+o*.9)}));ke(l,r,.014,{type:"highpass",f:s.cf*a,q:.5,gain:s.crack*(1-o*.7)}),ke(l,r,s.bd,{f:s.bf*a,f2:s.bf*.45,q:.7,gain:s.bg}),kn(l,r,s.td,s.tf*1.7*a,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&ke(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-o)})}var Rm={magOut:i=>{ke(i.out,i.t,.05,{f:1900,q:3,gain:.35}),ke(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{ke(i.out,i.t,.03,{f:2800,q:5,gain:.35}),ke(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),kn(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{kn(i.out,i.t,.07,220,90,.35),ke(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{ke(i.out,i.t,.035,{f:3300,q:8,gain:.5}),kn(i.out,i.t,.12,1850,1700,.06),ke(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{ke(i.out,i.t,.05,{f:1400,q:3,gain:.35}),kn(i.out,i.t,.05,520,300,.2)},pumpBack:i=>ke(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{ke(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),ke(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>ke(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{ke(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),ke(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function $r(i){let t=qn();!t||!Rm[i]||Rm[i]({out:Qn(t.currentTime,{send:.08}),t:t.currentTime})}function Pm(i,t=0,e=0){let n=qn();if(!n||t>22)return;let s=n.currentTime,r=Qn(s,yh(t,e,{send:.15}));if(i==="12g"){kn(r,s,.06,420,260,.2),ke(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let o=.9+Math.random()*.25;for(let[a,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])kn(r,s,c,a*o,0,l)}function zd(i,t=0,e=0){let n=qn();if(!n)return;let s=n.currentTime,r=Qn(s,yh(t,e,{send:.2}));i==="flesh"?(ke(r,s,.09,{type:"lowpass",f:700,gain:.5}),kn(r,s,.08,140,70,.35)):(ke(r,s,.07,{type:"lowpass",f:1600,gain:.35}),ke(r,s,.02,{f:2900,q:2,gain:.25}))}function Im(i=0){let t=qn();if(!t)return;let e=t.currentTime,n=Qn(e,{pan:i,send:.1});ke(n,e,.012,{type:"highpass",f:3500,gain:.45}),ke(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function Lm(i){let t=qn();if(!t)return;let e=t.currentTime,n=Qn(e,{});kn(n,e,.08,880,0,.12,"triangle"),kn(n,e+.06,.14,1320,0,.12,"triangle"),i&&kn(n,e,.25,2400,2300,.07)}function Dm(i=1){let t=qn();if(!t)return;let e=t.currentTime;kn(Qn(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),rs.frequency.cancelScheduledValues(e),rs.frequency.setValueAtTime(700,e),rs.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function Hd(){let i=qn();i&&ke(Qn(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function Nm(){$r("cloth")}function Fm(i){let t=qn();if(!t)return;let e=t.currentTime,n=Qn(e,{});ke(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&kn(n,e,.12,2600,0,.06)}function Um(){let i=qn();if(!i)return;let t=i.currentTime,e=Qn(t,{});ke(e,t,.18,{type:"lowpass",f:500,gain:.7}),kn(e,t,.14,95,45,.6)}function Gd(i=0,t=0){let e=qn();if(!e)return;let n=e.currentTime;ke(Qn(n,yh(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function km(){let i=qn();i&&ke(Qn(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function Om(i){let t=qn();if(!t)return;let e=t.currentTime;kn(Qn(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function Vd(i=880,t=.08){let e=qn();if(!e)return;let n=e.currentTime;kn(Qn(n,{}),n,t,i,0,.12,"square",.002)}var zm=1.62,$2=1.08,Y2=.34,vh=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=Ms[e]||Ms.solstice;this.seed=Math.random()*1e9|0,this.map=kc(this.seed,e),this.objs=th(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(ba(t.settings).lights),this.camera=new je(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new lh(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new Ma(this.scene,360,!1),this.glow=new Ma(this.scene,220,!0),this.decals=new uh(this.scene),this.shells=new dh(this.scene,this.map,(l,c)=>{let h=this.rel(c.x,c.z);Pm(l,h.dist,h.pan)}),this.mLight=new Ji(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:zm},this.timeLeft=bp,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.lo.primary?"primary":"sidearm",this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:ea[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),o=n.enemies||11;for(let l=0;l<o&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],h=oa(this.map,(c.x+.5)*2,(c.y+.5)*2),u=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";h&&(h.type==="vault"||h.type==="security"||h.type==="suite"||h.type==="dome"||h.type==="server")&&Math.random()<.72&&(u="elite"),this.enemies.push(new gh(this,u,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let a=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${a}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=eh(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Jt[t.key].name}grids(){let t=[this.lo.pockets],e=En(this.lo.backpack);return e&&t.push(e),t}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:Gn[Jt[t.key].weapon],slot:this.active}:null}reserve(){let t=this.curWeapon();return t?Uc(this.grids(),t.W.caliber):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=Pi(e);return t}zoneName(){let t=oa(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let o=Math.hypot(r.x-t,r.z-e);o>=n||(ra(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&o<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Jt[t.item.key].weapon:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&$r("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.lo.primary?"primary":"sidearm"),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),Hd())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let r=this.recAcc*Math.min(1,t*xp);this.recAcc-=r,n.pitch-=r}for(let r of this.enemies)r.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t)}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=be.dx*n,e.pitch-=be.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),be.dy>0&&(this.recAcc=Math.max(0,this.recAcc-be.dy*n)),this.mdx=be.dx,this.mdy=be.dy,(Kn.has("KeyC")||Kn.has("ControlLeft"))&&(e.crouch=!e.crouch),Kn.has("Digit1")&&this.switchTo("primary"),Kn.has("Digit2")&&this.switchTo("sidearm"),Kn.has("KeyR")&&this.startReload(),Kn.has("Digit4")&&this.startHeal();let s=0,r=0;ai.has("KeyW")&&(r-=1),ai.has("KeyS")&&(r+=1),ai.has("KeyA")&&(s-=1),ai.has("KeyD")&&(s+=1);let o=Math.hypot(s,r);e.moving=o>0;let l=(ai.has("ShiftLeft")||ai.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),o){s/=o,r/=o;let u=Math.sin(e.yaw),p=Math.cos(e.yaw),f=s*p+r*u,d=-s*u+r*p;Sa(this.map,e,f*c*t,d*c*t,Y2);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(Gd(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?$2:zm)-e.eye)*Math.min(1,t*10),this.ads=be.right&&!e.sprinting&&this.reloadT<=0;let h=this.curWeapon();h&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(h.W.auto?be.down:be.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),h.item.mag>0?this.fire(h):be.pressed&&(Hd(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Kn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}startReload(){let t=this.curWeapon();if(!(!t||this.reloadT>0)&&!(t.item.mag>=t.W.mag)){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=t.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?t.W.reloadEmpty:t.W.reload,this.relPrev=0,Nm()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,o)=>{n<r&&e>=r&&$r(o)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=Ep(this.grids(),t.W.caliber,t.W.mag-t.item.mag);t.item.mag+=e,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,Bd(n.sound),this.noise(e.x,e.z,30,!0),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=gp,o=r.v.length,a=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<o?r.v[s]:r.v[o-1])*(.93+Math.random()*.14),l=s<o?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=a,e.yaw-=a*l,this.recAcc+=a*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let h=new I;c.getWorldPosition(h);let u=this.spreadNow(),p=null;for(let f=0;f<n.pellets;f++){let d=new I((Math.random()-.5)*2*u,(Math.random()-.5)*2*u,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(h,d,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),m=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z);this.dmgDealt+=m.dmg,this.hits++,(f===0||Math.random()<.3)&&(Fm(x.head),zd("flesh")),this.blood(x.point,d,x.head),x.enemy.stagger=x.head?ta.head:ta.body,m.killed?(p="kill",this.onKill(x.enemy,x.head,t)):p!=="kill"&&(p=x.head?"head":"body")}else this.impactFx(x.point,x.normal,f===0||Math.random()<.35);f===0&&this.tracer(h.clone().add(new I(0,-.06,0)),x.point,16767392)}p&&this.hud.hitmark(p)}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);r>1e-4&&(s=Math.min(s,cd(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0?s=Math.min(s,t.y/-e.y):e.y>0&&(s=Math.min(s,(3.4-t.y)/e.y));let o=null,a=!1;for(let h of this.enemies){if(h.dead)continue;let u=.3*h.m.ck,p=Dd(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.3,0,h.z-.3,h.x+.3,1.58-u,h.z+.3),f=Dd(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.17,1.58-u,h.z-.17,h.x+.17,1.98-u,h.z+.17);f>=0&&f<s&&(s=f,o=h,a=!0),p>=0&&p<s&&(s=p,o=h,a=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new I(0,1,0);else if(l.y>3.4-.02)c=new I(0,-1,0);else{let h=l.x/2-Math.round(l.x/2),u=l.z/2-Math.round(l.z/2);c=Math.abs(h)<Math.abs(u)?new I(-Math.sign(e.x),0,0):new I(0,0,-Math.sign(e.z))}return{t:s,enemy:o,head:a,point:l,normal:c}}onKill(t,e,n){Lm(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Jt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;Bd(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let o=new I(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),a=new I(s.x,s.eye-.3,s.z);if(e||(a.x+=(Math.random()-.5)*2.4,a.y+=(Math.random()-.4)*1.2,a.z+=(Math.random()-.5)*2.4),this.tracer(o,a,16746581),this.flashAt(o,.5),!e&&n>4&&Math.random()<.55&&Im(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let l=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),c=Math.random()<.1;c&&(l*=1.8);let h=this.lo.armor;if(h&&!c&&h.dur>0){let u=Jt[h.key].armor,p=l*u.cut*Math.min(1,.4+h.dur/u.dur);l-=p,h.dur=Math.max(0,h.dur-p*.4)}s.hp-=l,Um(),this.cancelHeal(),this.shake=Math.min(1.2,this.shake+l/30),l>28&&Dm(Math.min(1,l/50)),this.hud.damageFrom(t.x,t.z,l),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&Gd(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let a=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-a+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&ra(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let o of this.interactables()){let a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c>2.5)continue;let h=Math.abs((Math.atan2(a,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(h>.95&&c>1.2)continue;let u=c+h*1.5;u<s&&(s=u,n=o.c)}if(this.focus=n,n&&!e.dead){let o=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${o} <b>${n.name}</b>`),t&&Kn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Kn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=Ap(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,km(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(o=>o.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:ea[e.kind].search)*(.55+Jt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,Om(Jt[n.item.key].rarity),Jt[n.item.key].rarity>=3&&this.hud.banner(`<span>${Qi[Jt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${Qi[Jt[n.item.key].rarity].color}">${Jt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:Oi(8,6),opened:!0};let s=new $t(new on(.5,.2,.4),new Fo({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return Fe(n.grid,t)||(n.grid.w+=2,Fe(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Jt[s.item.key];if(r.type!=="med")continue;let o=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||o>e.s)&&(e={s:o,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Jt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Jt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Jt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),li(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),Vd(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let o=Math.ceil(s-this.extractT);o!==r&&Vd(o<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let o=new $t(new on(.018,.018,Math.min(r,6)),new Ce({color:n,transparent:!0,opacity:.9,blending:ri,depthWrite:!1}));o.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),o.lookAt(e),o.position.copy(t.clone().lerp(e,.55)),this.scene.add(o),this.effects.push({m:o,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new I),r=new I(0,0,-1).applyQuaternion(n),o=new I(1,0,0).applyQuaternion(n),a=new I(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,h=s.clone().addScaledVector(r,c).addScaledVector(o,.1*l).addScaledVector(a,-.07-.04*l);this.flashAt(h,1);let u=t.pellets>1?6:3;for(let f=0;f<u;f++)this.puffs.emit(h,r.clone().multiplyScalar(.4+Math.random()*.9).add(new I((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let p=()=>{let f=s.clone().addScaledVector(r,.3).addScaledVector(o,.08+.05*l).addScaledVector(a,-.06),d=o.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(a,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,f,d)};t.caliber==="12g"?(this.later(.12,()=>$r("pumpBack")),this.later(.2,p),this.later(.33,()=>$r("pumpFwd"))):p()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new I(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);zd("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new I(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){Kp(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,h=this.elapsed*38;n.rotation.x+=Math.sin(h)*c,n.rotation.y+=Math.sin(h*1.3+1)*c,n.rotation.z=Math.sin(h*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),o=r?r.W.zoom:1,a=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(o-1)*a);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var Z2=new Ei(-1,1,1,-1,0,1),Wd=class extends Ve{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},K2=new Wd,_h=class{constructor(t){this._mesh=new $t(K2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Yr={bloom:.42,threshold:1.12,warm:.55,vignette:.38},J2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",j2=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
void main() {
  vec3 c = (
    texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2(-uTexel.x,  uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x,  uTexel.y)).rgb
  ) * 0.25;
  if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); // \u9632\u6B62\u4E2A\u522B\u574F\u50CF\u7D20\u88AB\u6CDB\u5149\u653E\u5927\u6210\u5927\u7247\u8272\u5757
  c = min(c, vec3(64.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThresh + 0.35) / 0.7, 0.0, 1.0);
  float w = max(br - uThresh, 0.0) + soft * soft * 0.25;
  gl_FragColor = vec4(c * (w / max(br, 1e-4)), 1.0);
}`,Q2=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  c += (texture2D(tSrc, vUv + uDir * 1.384615).rgb + texture2D(tSrc, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + uDir * 3.230769).rgb + texture2D(tSrc, vUv - uDir * 3.230769).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,tb=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv);
  if (any(isnan(c.rgb)) || any(isinf(c.rgb))) c.rgb = vec3(0.0);
  if (uBloom > 0.0) c.rgb += texture2D(tBloom, vUv).rgb * uBloom;
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb *= mix(vec3(1.0), mix(uSh, uHi, smoothstep(0.05, 0.6, l)), uWarm);
  c.rgb = mix(vec3(l), c.rgb, 1.08);
  vec2 d = vUv - 0.5; d.x *= 1.25;
  c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.85, length(d));
  c.rgb = max(vec3(0.0), (c.rgb - uBlack) * (1.0 + uBlack * 14.0)) + uLift; // \u9ED1\u4F4D\uFF1A\u9152\u5E97\u56FE\u538B\u9ED1\u63D0\u5BF9\u6BD4\uFF0C\u77E9\u9635\u56FE\u62AC\u6697\u90E8
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,eb=`
uniform sampler2D tDepth; uniform mat4 uPInv; uniform vec2 uRes; uniform float uRad, uPx; varying vec2 vUv;
vec3 vp(vec2 uv) { vec4 v = uPInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main() {
  if (texture2D(tDepth, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; }
  // \u63A0\u5C04\u89D2\uFF08\u8FDC\u5904\u5730\u9762\u3001\u89C6\u5E73\u7EBF\u9644\u8FD1\uFF09\u65F6\u4E24\u4E2A\u5BFC\u6570\u51E0\u4E4E\u5171\u7EBF\uFF0C\u53C9\u79EF\u63A5\u8FD1 0\uFF0C\u76F4\u63A5 normalize \u4F1A\u5F97\u5230 NaN\uFF0CN \u5361\u4E0A\u4F1A\u88AB\u6CDB\u5149\u6269\u6563\u6210\u6574\u6761\u82B1\u5C4F
  vec3 P = vp(vUv), cr = cross(dFdx(P), dFdy(P));
  if (dot(cr, cr) < 1e-14 || -P.z > 60.0) { gl_FragColor = vec4(1.0); return; }
  vec3 N = cr * inversesqrt(dot(cr, cr));
  float rp = clamp(uRad * uPx / -P.z, 3.0, 80.0), a0 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283, ao = 0.0;
  for (int i = 0; i < 10; i++) {
    float f = (float(i) + 0.5) / 10.0, a = a0 + float(i) * 2.39996;
    vec3 v = vp(vUv + vec2(cos(a), sin(a)) * rp * sqrt(f) / uRes) - P; float l = max(length(v), 1e-4);
    ao += max(dot(N, v / l) - 0.12, 0.0) * smoothstep(uRad * 2.2, uRad * 0.6, l);
  }
  float o = clamp(1.0 - ao * 0.2, 0.0, 1.0);
  gl_FragColor = vec4(vec3(isnan(o) ? 1.0 : o), 1.0);
}`,nb=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,wa=(i,t)=>new ln({vertexShader:J2,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),bh=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),o=Math.max(1,s*.25|0);this.sceneRT=new $e(n,s,{type:bn,samples:0}),this.sceneRT.depthTexture=new wi(n,s),this.aoRT=new $e(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=wa(eb,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new Zt},uRes:{value:new ut(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=wa(nb,{tAO:{value:this.aoRT.texture},uT:{value:new ut(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:Gl,blendSrc:Vl,blendDst:Wl}),this.bloomA=new $e(r,o,{type:bn,depthBuffer:!1}),this.bloomB=new $e(r,o,{type:bn,depthBuffer:!1}),this.brightMat=wa(j2,{tSrc:{value:null},uTexel:{value:new ut(1/n,1/s)},uThresh:{value:Yr.threshold}}),this.blurMat=wa(Q2,{tSrc:{value:null},uDir:{value:new ut}}),this.finalMat=wa(tb,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:Yr.bloom},uWarm:{value:Yr.warm},uVig:{value:Yr.vignette},uSh:{value:new I(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new I},uHi:{value:new I(1.08,1,.86)}}),this.quad=new _h(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=1.18):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=Yr.threshold)}setQuality(t){this.sceneRT.samples!==t.samples&&(this.sceneRT.samples=t.samples,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?Yr.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),o=Math.max(1,s*.25|0),a=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(o,a),this.bloomB.setSize(o,a),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let o=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=o}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var qd=document.getElementById("c"),On=new Dc({canvas:qd,antialias:!0,powerPreference:"high-performance"});On.setPixelRatio(Math.min(devicePixelRatio||1,1.5));On.toneMapping=Go;On.toneMappingExposure=1.05;On.outputColorSpace=Je;On.shadowMap.enabled=!0;On.shadowMap.type=Hl;On.shadowMap.autoUpdate=!1;hm(On);var Kr=new bh(On),Gm="gh-extract-settings",Hi={sens:1,vol:.6};try{Object.assign(Hi,JSON.parse(localStorage.getItem(Gm)||"{}"))}catch{}var Lt={renderer:On,post:Kr,settings:Hi,profile:Pp(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){Aa(),Lt.raid&&Lt.raid.setLights(ba(Hi).lights)},saveSettings(){Od(Hi.vol);try{localStorage.setItem(Gm,JSON.stringify(Hi))}catch{}}};Od(Hi.vol);Lt.hud=new oh(document.getElementById("hud"));Lt.screens=new ah(Lt);pp(qd);function Vm(){let i=kc(20261213),t=th(i,On);eh(t.scene,t.anchors,6).update(92/2,92/2);let e=new je(55,innerWidth/innerHeight,.1,200);Lt.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},Aa()}function Aa(){let i=ba(Hi);On.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),Kr.setQuality(i),On.setSize(innerWidth,innerHeight,!1),Kr.setSize(innerWidth,innerHeight);let t=On.getPixelRatio();for(let e of[Lt.raid?.objs.refl,Lt.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[Lt.raid?.camera,Lt.raid?.vmCam,Lt.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",Aa);var Zr=document.getElementById("loading");Lt.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Lt.menu||Vm(),Lt.screens.tab=Lt.screens.tab||"stash",Lt.screens.show("hideout")};Lt.startRaid=()=>{kd(),Ss(Lt.profile),Lt.screens.hide(),Zr.classList.remove("hidden"),Zr.style.opacity=1,document.getElementById("ltxt").textContent=Lt.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{Kr.setTheme(Lt.selectedMap),Lt.raid=new vh(Lt,Lt.selectedMap),Aa(),Zr.style.opacity=0,setTimeout(()=>Zr.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Lt.screens.mode=null,sd(),Ta=0},60)};Lt.openLoot=i=>{!Lt.raid||Lt.raid.ended||(Lt.raid.loot=i,Lt.screens.show("loot",i),rd())};Lt.closeLoot=()=>{Lt.raid&&(Lt.raid.closeLoot(),Lt.screens.hide(),$d())};Lt.refreshLoot=()=>{Lt.screens.mode==="loot"&&Lt.screens.refresh()};Lt.lootProgress=i=>{Lt.screens.mode==="loot"&&Lt.screens.lootProgress(i)};Lt.resume=()=>{Lt.screens.hide(),$d()};var rr=document.createElement("div");rr.id="click-hint";rr.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";rr.className="hidden";document.body.appendChild(rr);var Ra=!1;function $d(){Ta=-.6,sd().then(i=>{!i&&Lt.raid&&!Lt.screens.mode&&(Ra=!0,rr.classList.remove("hidden"))})}qd.addEventListener("mousedown",()=>{Ra&&Lt.raid&&!Lt.screens.mode&&$d()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(Ra=!1,rr.classList.add("hidden"))});Lt.endRaid=i=>{Ra=!1,rr.classList.add("hidden");let t=Lt.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[e.pockets,En(e.backpack),e.secure].filter(Boolean);i.items=[];for(let r of s)for(let o of r.items)o.item.key&&!o.item.hidden&&i.items.push(o.item.key);if(i.items.sort((r,o)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,En(e.backpack),e.secure].filter(Boolean))for(let o of[...r.items])Jt[o.item.key].type==="loot"&&(delete o.item.hidden,Fe(t.stash,o.item)&&(li(r,o.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((o,a)=>o+Ci(a),0)+Pi(e.pockets)+(En(e.backpack)?Pi(En(e.backpack)):0),i.saved=Pi(e.secure),i.items=e.secure.items.map(o=>o.item.key);let r=e.secure;t.loadout=ad(),t.loadout.secure=r}for(let r of[t.loadout.pockets,En(t.loadout.backpack),t.loadout.secure].filter(Boolean))for(let o of r.items)delete o.item.hidden;Ss(t),rd(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Lt.screens.show("result",i),Lt.raid&&(Lt.raid.dispose(),Lt.raid=null)},i.result==="dead"?1400:300)};fp(i=>{Lt.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Lt.closeLoot())});var Mh=performance.now(),Ta=0,Yd=document.createElement("div");Yd.id="fps";document.body.appendChild(Yd);var Xd=0,Sh=0,wh=0;function Wm(i){requestAnimationFrame(Wm);let t=Math.min(.05,(i-Mh)/1e3);Xd++,Sh+=i-Mh,wh=Math.max(wh,i-Mh),Mh=i,Sh>500&&(Yd.textContent=Hi.fps?`${Math.round(Xd*1e3/Sh)} FPS \xB7 \u6700\u6162 ${wh.toFixed(0)} ms`:"",Xd=Sh=wh=0);let e=Lt.raid;if(e&&!e.ended){let n=Lt.screens.mode;!be.locked&&!n&&!Ra?(Ta+=t,Ta>.3&&Lt.screens.show("pause")):be.locked&&(Ta=0),Lt.screens.mode==="pause"||!be.locked&&!Lt.screens.mode||e.update(t,be.locked&&!Lt.screens.mode),Kr.render(e,Hi.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),Kr.render(e,Hi.post!==!1);else if(Lt.menu){let n=Lt.menu;n.t+=t*.04;let s=92/2,r=92/2,o=92*.18;n.cam.position.set(s+Math.cos(n.t)*o,2.2,r+Math.sin(n.t)*o),n.cam.lookAt(s+Math.cos(n.t+1.2)*o*1.6,1.6,r+Math.sin(n.t+1.2)*o*1.6),n.cam.updateMatrixWorld(),n.refl.render(On,n.scene,n.cam),On.render(n.scene,n.cam)}mp()}var Hm=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=Hm[Math.floor(Math.random()*Hm.length)];var Ea=0,ib=document.querySelector("#lbar b"),sb=document.getElementById("lpct"),rb=setInterval(()=>{Ea=Math.min(100,Ea+9+Math.random()*14),ib.style.transform=`scaleX(${Ea/100})`,sb.textContent=Math.round(Ea)+"%",Ea>=100&&(clearInterval(rb),ob())},70);function ob(){Aa(),Vm(),Zr.style.opacity=0,setTimeout(()=>Zr.classList.add("hidden"),350),Lt.toHideout(),addEventListener("pointerdown",()=>kd(),{once:!0})}requestAnimationFrame(Wm);window.__app=Lt;Lt.input={mouse:be,keys:ai,pressed:Kn};})();
