(()=>{var If=0,su=1,Lf=2;var Na=1,Dl=2,Dr=3,ys=0,gn=1,Mn=2,Ws=0,vs=1,Ei=2,ru=3,au=4,Nl=5;var Xs=100,Df=101,Nf=102,Uf=103,Ff=104,Ul=200,kf=201,Fl=202,Of=203,ou=204,lu=205,Bf=206,zf=207,Hf=208,Gf=209,Vf=210,Wf=211,Xf=212,qf=213,$f=214,Ko=0,Jo=1,jo=2,vr=3,Qo=4,tl=5,el=6,nl=7,Ua=0,Yf=1,Zf=2,Ni=0,cu=1,hu=2,uu=3,Fa=4,du=5,fu=6,pu=7,Wh="attached",Kf="detached",mu=300,qs=301,$s=302,kl=303,Ol=304,fs=1e3,Un=1001,il=1002,fn=1003,Jf=1004;var ka=1005;var pn=1006,Bl=1007;var di=1008;var Pn=1009,gu=1010,xu=1011,Nr=1012,zl=1013,Ti=1014,si=1015,xn=1016,Hl=1017,Gl=1018,Ys=1020,yu=35902,vu=35899,_u=1021,bu=1022,qn=1023,Yi=1026,Ji=1027,Vl=1028,Wl=1029,_s=1030,Xl=1031;var ql=1033,Oa=33776,Ba=33777,za=33778,Ha=33779,$l=35840,Yl=35841,Zl=35842,Kl=35843,Jl=36196,jl=37492,Ql=37496,tc=37488,ec=37489,Ga=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,yc=36494,vc=36495,_c=36283,bc=36284,Va=36285,Mc=36286;var aa=2300,sl=2301,Yo=2302,Xh=2303,qh=2400,$h=2401,Yh=2402;var jf=3200;var Wa=0,Qf=1,Ai="",qe="srgb",oa="srgb-linear",la="linear",Re="srgb";var Zo=7680;var t0=519,e0=512,n0=513,i0=514,Mu=515,s0=516,r0=517,Su=518,wu=519,a0=35044;var Eu="300 es",hi=2e3,_r=2001;function Cm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=ca("canvas");return i.style.display="block",i}var qd={},br=null;function Tu(...i){let t="THREE."+i.shift();br?br("log",t,...i):console.log(t,...i)}function l0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=l0(i);let t="THREE."+i.shift();if(br)br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=l0(i);let t="THREE."+i.shift();if(br)br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ia(...i){let t=i.join(" ");t in qd||(qd[t]=!0,Vt(...i))}function c0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var h0={[Ko]:Ko,[jo]:el,[Qo]:Qo,[vr]:tl,[Jo]:Jo,[el]:jo,[nl]:nl,[tl]:vr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,rl=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Im(i,t){return(i%t+t)%t}function yh(i,t,e){return(1-e)*i+e*t}function u0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lm(i,t){if(t.constructor===Float32Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dm(i,t){if(t.constructor===Float32Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Du=class Du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var ut=Du,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],m=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(h!==x||l!==m||c!==p||u!==d){let g=l*m+c*p+u*d+h*x;g<0&&(m=-m,p=-p,d=-d,x=-x,g=-g);let f=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);f=Math.sin(f*y)/b,o=Math.sin(o*y)/b,l=l*f+m*o,c=c*f+p*o,u=u*f+d*o,h=h*f+x*o}else{l=l*f+m*o,c=c*f+p*o,u=u*f+d*o,h=h*f+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],m=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+u*h+l*p-c*m,t[e+1]=l*d+u*m+c*h-o*p,t[e+2]=c*d+u*p+o*m-l*h,t[e+3]=u*d-o*h-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),m=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"YXZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"ZXY":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"ZYX":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"YZX":this._x=m*u*h+c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h-m*p*d;break;case"XZY":this._x=m*u*h-c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h+m*p*d;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=n+o+h;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var L=Nu,vh=new L,$d=new _n,Uu=class Uu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],m=n[2],p=n[5],d=n[8],x=s[0],g=s[3],f=s[6],y=s[1],b=s[4],_=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*g+o*b+l*M,r[6]=a*f+o*_+l*v,r[1]=c*x+u*y+h*w,r[4]=c*g+u*b+h*M,r[7]=c*f+u*_+h*v,r[2]=m*x+p*y+d*w,r[5]=m*g+p*b+d*M,r[8]=m*f+p*_+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,m=o*l-u*r,p=c*r-a*l,d=e*h+n*m+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=m*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var Qt=Uu,_h=new Qt,Yd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oa]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ye=Nm();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=ca("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Fm=0,Mh=new L,Fn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=pn,a=di,o=qn,l=Pn,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Zs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=mu;Fn.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],d=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,w=(f+1)/2,M=(u+m)/4,v=(h+x)/4,S=(d+g)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=v/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(h-x)*(h-x)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(h-x)/y,this.z=(m-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var we=Fu,ol=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=p,f[7]=d,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let m=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=m-x*c,e[9]=-o*l,e[2]=x-m*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*u,p=l*h,d=c*u,x=c*h;e[0]=m+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-d,e[6]=x+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*u,p=l*h,d=c*u,x=c*h;e[0]=m-x*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*u,e[9]=x-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=d*c-p,e[8]=m*c+x,e[1]=l*h,e[5]=x*c+m,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=x-m*h,e[8]=d*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+d,e[10]=m-x*h}else if(t.order==="XZY"){let m=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+x,e[5]=a*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*u,e[10]=x*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,Om)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),os.crossVectors(n,Qn),os.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),os.crossVectors(n,Qn)),os.normalize(),Mo.crossVectors(Qn,os),s[0]=os.x,s[4]=Mo.x,s[8]=Qn.x,s[1]=os.y,s[5]=Mo.y,s[9]=Qn.y,s[2]=os.z,s[6]=Mo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],m=n[9],p=n[13],d=n[2],x=n[6],g=n[10],f=n[14],y=n[3],b=n[7],_=n[11],w=n[15],M=s[0],v=s[4],S=s[8],P=s[12],R=s[1],I=s[5],U=s[9],z=s[13],D=s[2],H=s[6],J=s[10],A=s[14],V=s[3],N=s[7],X=s[11],j=s[15];return r[0]=a*M+o*R+l*D+c*V,r[4]=a*v+o*I+l*H+c*N,r[8]=a*S+o*U+l*J+c*X,r[12]=a*P+o*z+l*A+c*j,r[1]=u*M+h*R+m*D+p*V,r[5]=u*v+h*I+m*H+p*N,r[9]=u*S+h*U+m*J+p*X,r[13]=u*P+h*z+m*A+p*j,r[2]=d*M+x*R+g*D+f*V,r[6]=d*v+x*I+g*H+f*N,r[10]=d*S+x*U+g*J+f*X,r[14]=d*P+x*z+g*A+f*j,r[3]=y*M+b*R+_*D+w*V,r[7]=y*v+b*I+_*H+w*N,r[11]=y*S+b*U+_*J+w*X,r[15]=y*P+b*z+_*A+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],p=t[14],d=t[3],x=t[7],g=t[11],f=t[15],y=l*p-c*m,b=o*p-c*h,_=o*m-l*h,w=a*p-c*u,M=a*m-l*u,v=a*h-o*u;return e*(x*y-g*b+f*_)-n*(d*y-g*w+f*M)+s*(d*b-x*w+f*v)-r*(d*_-x*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],p=t[11],d=t[12],x=t[13],g=t[14],f=t[15],y=e*o-n*a,b=e*l-s*a,_=e*c-r*a,w=n*l-s*o,M=n*c-r*o,v=s*c-r*l,S=u*x-h*d,P=u*g-m*d,R=u*f-p*d,I=h*g-m*x,U=h*f-p*x,z=m*f-p*g,D=y*z-b*U+_*I+w*R-M*P+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return t[0]=(o*z-l*U+c*I)*H,t[1]=(s*U-n*z-r*I)*H,t[2]=(x*v-g*M+f*w)*H,t[3]=(m*M-h*v-p*w)*H,t[4]=(l*R-a*z-c*P)*H,t[5]=(e*z-s*R+r*P)*H,t[6]=(g*_-d*v-f*b)*H,t[7]=(u*v-m*_+p*b)*H,t[8]=(a*U-o*R+c*S)*H,t[9]=(n*R-e*U-r*S)*H,t[10]=(d*M-x*_+f*y)*H,t[11]=(h*_-u*M-p*y)*H,t[12]=(o*P-a*I-l*S)*H,t[13]=(e*I-n*P+s*S)*H,t[14]=(x*b-d*w-g*y)*H,t[15]=(u*w-h*b+m*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,m=r*c,p=r*u,d=r*h,x=a*u,g=a*h,f=o*h,y=l*c,b=l*u,_=l*h,w=n.x,M=n.y,v=n.z;return s[0]=(1-(x+f))*w,s[1]=(p+_)*w,s[2]=(d-b)*w,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(m+f))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+b)*v,s[9]=(g-y)*v,s[10]=(1-(m+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,u=1/o,h=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===hi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),m=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===hi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ll.prototype.isMatrix4=!0;var qt=Ll,rr=new L,yi=new qt,km=new L(0,0,0),Om=new L(1,1,1),os=new L,Mo=new L,Qn=new L,Kd=new qt,Jd=new _n,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bm=0,jd=new L,ar=new _n,Gi=new qt,So=new L,Zr=new L,zm=new L,Hm=new _n,Qd=new L(1,0,0),tf=new L(0,1,0),ef=new L(0,0,1),nf={type:"added"},Gm={type:"removed"},or={type:"childadded",child:null},Sh={type:"childremoved",child:null},He=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Rn,n=new _n,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Qt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Zr,So,this.up):Gi.lookAt(So,Zr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Gi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),or.child=t,this.dispatchEvent(or),or.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gm),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),m=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new L(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},wo={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Im(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ye.workingToColorSpace(An.copy(this),t),Math.round(de(An.r*255,0,255))*65536+Math.round(de(An.g*255,0,255))*256+Math.round(de(An.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=qe){ye.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(wo);let n=yh(ls.h,wo.h,e),s=yh(ls.s,wo.s,e),r=yh(ls.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new kt;kt.NAMES=d0;var da=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ui=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new L,Vi=new L,Eh=new L,Wi=new L,lr=new L,cr=new L,sf=new L,Th=new L,Ah=new L,Rh=new L,Ch=new we,Ph=new we,Ih=new we,ds=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),Vi.subVectors(n,e),Eh.subVectors(t,e);let a=vi.dot(vi),o=vi.dot(Vi),l=vi.dot(Eh),c=Vi.dot(Vi),u=Vi.dot(Eh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let m=1/h,p=(c*l-o*u)*m,d=(a*u-o*l)*m;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),Vi.subVectors(t,e),vi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),vi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),Th.subVectors(t,n);let l=lr.dot(Th),c=cr.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,s);let u=lr.dot(Ah),h=cr.dot(Ah);if(u>=0&&h<=u)return e.copy(s);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(lr,a);Rh.subVectors(t,r);let p=lr.dot(Rh),d=cr.dot(Rh);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(cr,o);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return sf.subVectors(r,s),o=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(sf,o);let f=1/(g+x+m);return a=x*f,o=m*f,e.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),To.subVectors(this.max,Kr),hr.subVectors(t.a,Kr),ur.subVectors(t.b,Kr),dr.subVectors(t.c,Kr),cs.subVectors(ur,hr),hs.subVectors(dr,ur),Ps.subVectors(hr,dr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ps.y,Ps.x,0];return!Lh(e,hr,ur,dr,To)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,hr,ur,dr,To))?!1:(Ao.crossVectors(cs,hs),e=[Ao.x,Ao.y,Ao.z],Lh(e,hr,ur,dr,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new L,new L,new L,new L,new L,new L,new L,new L],_i=new L,Eo=new Cn,hr=new L,ur=new L,dr=new L,cs=new L,hs=new L,Ps=new L,Kr=new L,To=new L,Ao=new L,Is=new L;function Lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var nn=new L,Ro=new ut,Wm=0,Te=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=a0,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dm(t,this.array)}};var fa=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xm=new Cn,Jr=new L,Dh=new L,bi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Dh)),this.expandByPoint(Jr.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qm=0,ci=new qt,Nh=new He,fr=new L,ti=new Cn,jr=new Cn,dn=new L,Ge=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cm(t)?pa:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(ti.min,jr.min),ti.expandByPoint(dn),dn.addVectors(ti.max,jr.max),ti.expandByPoint(dn)):(ti.expandByPoint(jr.min),ti.expandByPoint(jr.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),dn.add(fr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let u=new L,h=new L,m=new L,p=new ut,d=new ut,x=new ut,g=new L,f=new L;function y(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,I),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),m.sub(u),d.sub(p),x.sub(p);let U=1/(d.x*x.y-x.x*d.y);isFinite(U)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(m,-d.y).multiplyScalar(U),f.copy(m).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(U),o[P].add(g),o[R].add(g),o[I].add(g),l[P].add(f),l[R].add(f),l[I].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let I=b[P],U=I.start,z=I.count;for(let D=U,H=U+z;D<H;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new L,w=new L,M=new L,v=new L;function S(P){M.fromBufferAttribute(s,P),v.copy(M);let R=o[P];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),w.crossVectors(v,R);let U=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,U)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let m=0,p=t.count;m<p;m+=3){let d=t.getX(m+0),x=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)m[d++]=c[p++]}return new Te(m,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let m=c[u],p=t(m,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uh=new L,$m=new L,Ym=new Qt,ei=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ym.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zm=0,Di=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=vs,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new L,Fh=new L,Co=new L,Po=new L,Er=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Po.dot(this.direction),l=-Po.dot(Co),c=Po.lengthSq(),u=Math.abs(1-a*a),h,m,p,d;if(u>0)if(h=a*l-o,m=a*o-l,d=r*u,h>=0)if(m>=-d)if(m<=d){let x=1/u;h*=x,m*=x,p=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m<=-d?(h=Math.max(0,-(-a*r+o)),m=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c):m<=d?(h=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(h=Math.max(0,-(a*r+o)),m=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c);else m=a>0?-r:r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fh).addScaledVector(Co,m),p}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(o=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,m=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,f=n.x-a.x,y=n.y-a.y,b=n.z-a.z,_=Math.abs(l),w=Math.abs(c),M=Math.abs(u),v,S,P,R,I,U,z,D,H,J,A,V;if(_>=w&&_>=M?(P=l,U=h,H=d,V=f,l>=0?(v=c,S=u,R=m,I=p,z=x,D=g,J=y,A=b):(v=u,S=c,R=p,I=m,z=g,D=x,J=b,A=y)):w>=M?(P=c,U=m,H=x,V=y,c>=0?(v=u,S=l,R=p,I=h,z=g,D=d,J=b,A=f):(v=l,S=u,R=h,I=p,z=d,D=g,J=f,A=b)):(P=u,U=p,H=g,V=b,u>=0?(v=l,S=c,R=h,I=m,z=d,D=x,J=f,A=y):(v=c,S=l,R=m,I=h,z=x,D=d,J=y,A=f)),P===0)return null;let N=v/P,X=S/P,j=1/P,lt=R-N*U,G=I-X*U,k=z-N*H,Y=D-X*H,Q=J-N*V,ot=A-X*V,et=Q*Y-ot*k,pt=lt*ot-G*Q,ie=k*G-Y*lt;if(s){if(et<0||pt<0||ie<0)return null}else if((et<0||pt<0||ie<0)&&(et>0||pt>0||ie>0))return null;let Dt=et+pt+ie;if(Dt===0)return null;let re=j*(et*U+pt*H+ie*V);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rf=new qt,Ls=new Er,Io=new bi,af=new L,Lo=new L,Do=new L,No=new L,kh=new L,Uo=new L,of=new L,Fo=new L,Xt=class extends He{constructor(t=new Ge,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(kh.fromBufferAttribute(h,t),a?Uo.addScaledVector(kh,u):Uo.addScaledVector(kh.sub(e),u))}e.add(Uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Io.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Io,af)===null||Ls.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=m.length;d<x;d++){let g=m[d],f=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let M=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=ko(this,f,t,n,c,u,h,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,f=x;g<f;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=ko(this,a,t,n,c,u,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=m.length;d<x;d++){let g=m[d],f=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let M=_,v=_+1,S=_+2;s=ko(this,f,t,n,c,u,h,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,f=x;g<f;g+=3){let y=g,b=g+1,_=g+2;s=ko(this,a,t,n,c,u,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Km(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ys,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:i}}function ko(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Lo),i.getVertexPosition(l,Do),i.getVertexPosition(c,No);let u=Km(i,t,e,n,Lo,Do,No,of);if(u){let h=new L;ds.getBarycoord(of,Lo,Do,No,h),s&&(u.uv=ds.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(u.uv1=ds.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(u.normal=ds.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new L,materialIndex:0};ds.getNormal(Lo,Do,No,m.normal),u.face=m,u.barycoord=h}return u}var Qr=new we,lf=new we,cf=new we,Jm=new we,hf=new qt,Oo=new L,Oh=new bi,uf=new qt,Bh=new Er,ma=class extends Xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingSphere.expandByPoint(Oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oh.copy(this.boundingSphere),Oh.applyMatrix4(s),t.ray.intersectsSphere(Oh)!==!1&&(uf.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(uf),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;lf.fromBufferAttribute(s.attributes.skinIndex,t),cf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Qr.copy(e),e.set(0,0,0,0)):(Qr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cf.getComponent(r);if(a!==0){let o=lf.getComponent(r);hf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Jm.copy(Qr).applyMatrix4(hf),a)}}return e.isVector4&&(e.w=Qr.w),e.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fn,u=fn,h,m){super(null,a,o,l,c,u,s,r,h,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},df=new qt,jm=new qt,ga=class i{constructor(t=[],e=[]){this.uuid=Zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:jm;df.multiplyMatrices(o,e[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ar(e,t,t,qn,si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Rr=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new qt,ff=new qt,Bo=[],pf=new Cn,Qm=new qt,ta=new Xt,ea=new bi,Vn=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),pf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),ea.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),t.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),ff.multiplyMatrices(n,pr),ta.matrixWorld=ff,ta.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Vl,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new bi,tg=new ut(.5,.5),zo=new L,ps=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],m=r[6],p=r[7],d=r[8],x=r[9],g=r[10],f=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,f-d,w-y).normalize(),s[1].setComponents(c+a,p+u,f+d,w+y).normalize(),s[2].setComponents(c+o,p+h,f+x,w+b).normalize(),s[3].setComponents(c-o,p-h,f-x,w-b).normalize(),n)s[4].setComponents(l,m,g,_).normalize(),s[5].setComponents(c-l,p-m,f-g,w-_).normalize();else if(s[4].setComponents(c-l,p-m,f-g,w-_).normalize(),e===hi)s[5].setComponents(c+l,p+m,f+g,w+_).normalize();else if(e===_r)s[5].setComponents(l,m,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=tg.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new qt,cl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hl=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new qt,Zh=new Er,Ho=new bi,Go=new L,xa=class extends He{constructor(t=new Ge,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;gf.copy(s).invert(),Zh.copy(t.ray).applyMatrix4(gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=m,x=p;d<x;d++){let g=c.getX(d);Go.fromBufferAttribute(h,g),xf(Go,g,l,s,t,e,this)}}else{let m=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let d=m,x=p;d<x;d++)Go.fromBufferAttribute(h,d),xf(Go,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(i,t,e,n,s,r,a){let o=Zh.distanceSqToPoint(i);if(o<e){let l=new L;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ya=class extends Fn{constructor(t=[],e=qs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wn=class extends Fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends Fn{constructor(t,e,n=Ti,s,r,a,o=fn,l=fn,c,u=Yi,h=1){if(u!==Yi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:h};super(m,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},va=class extends Mi{constructor(t,e=Ti,n=qs,s,r,a=fn,o=fn,l,c=Yi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sn=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],m=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function d(x,g,f,y,b,_,w,M,v,S,P){let R=_/v,I=w/S,U=_/2,z=w/2,D=M/2,H=v+1,J=S+1,A=0,V=0,N=new L;for(let X=0;X<J;X++){let j=X*I-z;for(let lt=0;lt<H;lt++){let G=lt*R-U;N[x]=G*y,N[g]=j*b,N[f]=D,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[f]=M>0?1:-1,u.push(N.x,N.y,N.z),h.push(lt/v),h.push(1-X/S),A+=1}}for(let X=0;X<S;X++)for(let j=0;j<v;j++){let lt=m+j+H*X,G=m+j+H*(X+1),k=m+(j+1)+H*(X+1),Y=m+(j+1)+H*X;l.push(lt,G,Y),l.push(G,k,Y),V+=6}o.addGroup(p,V,P),p+=V,m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Us=class i extends Ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,m=e,p=2*h+m,d=n*2+r,x=s+1,g=new L,f=new L;for(let y=0;y<=d;y++){let b=0,_=0,w=0,M=0;if(y<=n){let P=y/n,R=P*Math.PI/2;_=-u-t*Math.cos(R),w=t*Math.sin(R),M=-t*Math.cos(R),b=P*h}else if(y<=n+r){let P=(y-n)/r;_=-u+P*e,w=t,M=0,b=h+P*m}else{let P=(y-n-r)/n,R=P*Math.PI/2;_=u+t*Math.sin(R),w=t*Math.cos(R),M=t*Math.sin(R),b=h+m+P*h}let v=Math.max(0,Math.min(1,b/p)),S=0;y===0?S=.5/s:y===d&&(S=-.5/s);for(let P=0;P<=s;P++){let R=P/s,I=R*Math.PI*2,U=Math.sin(I),z=Math.cos(I);f.x=-w*z,f.y=_,f.z=w*U,o.push(f.x,f.y,f.z),g.set(-w*z,M,w*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,v)}if(y>0){let P=(y-1)*x;for(let R=0;R<s;R++){let I=P+R,U=P+R+1,z=y*x+R,D=y*x+R+1;a.push(I,U,z),a.push(U,D,z)}}}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fs=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=e;h++,m+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/t+1)/2,u.y=(a[m+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],p=[],d=0,x=[],g=n/2,f=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(p,2));function y(){let _=new L,w=new L,M=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,I=R*(e-t)+t;for(let U=0;U<=s;U++){let z=U/s,D=z*l+o,H=Math.sin(D),J=Math.cos(D);w.x=I*H,w.y=-R*n+g,w.z=I*J,h.push(w.x,w.y,w.z),_.set(H,v,J).normalize(),m.push(_.x,_.y,_.z),p.push(z,1-R),P.push(d++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=x[P][S],I=x[P+1][S],U=x[P+1][S+1],z=x[P][S+1];(t>0||P!==0)&&(u.push(R,I,z),M+=3),(e>0||P!==r-1)&&(u.push(I,U,z),M+=3)}c.addGroup(f,M,0),f+=M}function b(_){let w=d,M=new ut,v=new L,S=0,P=_===!0?t:e,R=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*R,0),m.push(0,R,0),p.push(.5,.5),d++;let I=d;for(let U=0;U<=s;U++){let D=U/s*l+o,H=Math.cos(D),J=Math.sin(D);v.x=P*J,v.y=g*R,v.z=P*H,h.push(v.x,v.y,v.z),m.push(0,R,0),M.x=H*.5+.5,M.y=J*.5*R+.5,p.push(M.x,M.y),d++}for(let U=0;U<s;U++){let z=w+U,D=I+U;_===!0?u.push(D,D+1,z):u.push(D+1,D,z),S+=3}c.addGroup(f,S,_===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ul=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new L,_=new L,w=new L;for(let M=0;M<e.length;M+=3)p(e[M+0],b),p(e[M+1],_),p(e[M+2],w),l(b,_,w,y)}function l(y,b,_,w){let M=w+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let P=y.clone().lerp(_,S/M),R=b.clone().lerp(_,S/M),I=M-S;for(let U=0;U<=I;U++)U===0&&S===M?v[S][U]=P:v[S][U]=P.clone().lerp(R,U/I)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let R=Math.floor(P/2);P%2===0?(m(v[S][R+1]),m(v[S+1][R]),m(v[S][R])):(m(v[S][R+1]),m(v[S+1][R+1]),m(v[S+1][R]))}}function c(y){let b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;a.push(_,1-w)}d(),h()}function h(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],w=a[y+4],M=Math.max(b,_,w),v=Math.min(b,_,w);M>.9&&v<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function d(){let y=new L,b=new L,_=new L,w=new L,M=new ut,v=new ut,S=new ut;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),M.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(y).add(b).add(_).divideScalar(3);let I=g(w);x(M,R+0,y,I),x(v,R+2,b,I),x(S,R+4,_,I)}}function x(y,b,_,w){w<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(a-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new qt;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(de(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let m=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,p*=u,s(a,o,m,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yf=new L,vf=new L,zh=new Ru,Hh=new Ru,Gh=new Ru,fl=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let h=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),zh.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,d,x,g),Hh.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,d,x,g),Gh.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,d,x,g)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),Hh.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),Gh.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return n.set(zh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _f(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function eg(i,t){let e=1-i;return e*e*t}function ng(i,t){return 2*(1-i)*i*t}function ig(i,t){return i*i*t}function sa(i,t,e,n){return eg(i,t)+ng(i,e)+ig(i,n)}function sg(i,t){let e=1-i;return e*e*e*t}function rg(i,t){let e=1-i;return 3*e*e*i*t}function ag(i,t){return 3*(1-i)*i*i*t}function og(i,t){return i*i*i*t}function ra(i,t,e,n,s){return sg(i,t)+rg(i,e)+ag(i,n)+og(i,s)}var ba=class extends ni{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends ni{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y),ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends ni{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends ni{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends ni{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y),sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(_f(o,l.x,c.x,u.x,h.x),_f(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Kh=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:fl,CubicBezierCurve:ba,CubicBezierCurve3:pl,EllipseCurve:Cr,LineCurve:Ma,LineCurve3:ml,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:gl,SplineCurve:wa}),xl=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ks=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sa(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ba(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class extends ks{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ks().fromJSON(s))}return this}};function lg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=f0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let m=e;m<s;m+=e){let p=i[m],d=i[m+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ea(r,a,e,o,l,c,0),a}function f0(i,t,e,n,s){let r;if(s===wg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bf(a/n|0,i[a],i[a+1],r);return r&&Pr(r,r.next)&&(Aa(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ea(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hg(i,n,s,r):cg(i)){t.push(l.i,i.i,c.i),Aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ug(Bs(i),t),Ea(i,t,e,n,s,r,2)):a===2&&dg(i,t,e,n,s,r):Ea(Bs(i),t,e,n,s,r,1);break}}}function cg(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),m=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=m&&d.y>=h&&d.y<=p&&na(s,o,r,l,a,c,d.x,d.y)&&Ye(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function hg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,m=a.y,p=Math.min(o,l,c),d=Math.min(u,h,m),x=Math.max(o,l,c),g=Math.max(u,h,m),f=Jh(p,d,t,e,n),y=Jh(x,g,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=f&&_&&_.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==s&&b!==a&&na(o,u,l,h,c,m,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==a&&na(o,u,l,h,c,m,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==s&&b!==a&&na(o,u,l,h,c,m,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==a&&na(o,u,l,h,c,m,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ug(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&m0(n,e,e.next,s)&&Ta(n,s)&&Ta(s,n)&&(t.push(n.i,e.i,s.i),Aa(e),Aa(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function dg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bg(a,o)){let l=g0(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Ea(a,t,e,n,s,r,0),Ea(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=f0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_g(c))}s.sort(pg);for(let r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mg(i,t){let e=gg(i,t);if(!e)return t;let n=g0(e,i);return Bs(n,n.next),Bs(e,e.next)}function gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&p0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ta(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&xg(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function xg(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function yg(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function p0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function na(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&p0(i,t,e,n,s,r,a,o)}function bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mg(i,t)&&(Ta(i,t)&&Ta(t,i)&&Sg(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Pr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){let s=Wo(Ye(i,t,e)),r=Wo(Ye(i,t,n)),a=Wo(Ye(e,n,i)),o=Wo(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&Vo(i,e,t)||r===0&&Vo(i,n,t)||a===0&&Vo(e,i,n)||o===0&&Vo(e,t,n))}function Vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wo(i){return i>0?1:i<0?-1:0}function Mg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ta(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){let e=jh(i.i,i.x,i.y),n=jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bf(i,t,e,n){let s=jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qh=class{static triangulate(t,e,n=2){return lg(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mf(t),Sf(n,t);let a=t.length;e.forEach(Mf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sf(n,e[l]);let o=Qh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends Ge{constructor(t=new Os([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Eg,b,_=!1,w,M,v,S;if(f){b=f.getSpacedPoints(u),_=!0,m=!1;let rt=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(u,rt),M=new L,v=new L,S=new L}m||(g=0,p=0,d=0,x=0);let P=o.extractPoints(c),R=P.shape,I=P.holes;if(!Ns.isClockWise(R)){R=R.reverse();for(let rt=0,xt=I.length;rt<xt;rt++){let mt=I[rt];Ns.isClockWise(mt)&&(I[rt]=mt.reverse())}}function z(rt){let mt=10000000000000001e-36,Pt=rt[0];for(let Tt=1;Tt<=rt.length;Tt++){let ne=Tt%rt.length,Ot=rt[ne],fe=Ot.x-Pt.x,me=Ot.y-Pt.y,Se=fe*fe+me*me,B=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),tn=mt*B*B;if(Se<=tn){rt.splice(ne,1),Tt--;continue}Pt=Ot}}z(R),I.forEach(z);let D=I.length,H=R;for(let rt=0;rt<D;rt++){let xt=I[rt];R=R.concat(xt)}function J(rt,xt,mt){return xt||Kt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,mt)}let A=R.length;function V(rt,xt,mt){let Pt,Tt,ne,Ot=rt.x-xt.x,fe=rt.y-xt.y,me=mt.x-rt.x,Se=mt.y-rt.y,B=Ot*Ot+fe*fe,tn=Ot*Se-fe*me;if(Math.abs(tn)>Number.EPSILON){let ue=Math.sqrt(B),Ue=Math.sqrt(me*me+Se*Se),St=xt.x-fe/ue,je=xt.y+Ot/ue,Gt=mt.x-Se/Ue,Jt=mt.y+me/Ue,C=((Gt-St)*Se-(Jt-je)*me)/(Ot*Se-fe*me);Pt=St+Ot*C-rt.x,Tt=je+fe*C-rt.y;let E=Pt*Pt+Tt*Tt;if(E<=2)return new ut(Pt,Tt);ne=Math.sqrt(E/2)}else{let ue=!1;Ot>Number.EPSILON?me>Number.EPSILON&&(ue=!0):Ot<-Number.EPSILON?me<-Number.EPSILON&&(ue=!0):Math.sign(fe)===Math.sign(Se)&&(ue=!0),ue?(Pt=-fe,Tt=Ot,ne=Math.sqrt(B)):(Pt=Ot,Tt=fe,ne=Math.sqrt(B/2))}return new ut(Pt/ne,Tt/ne)}let N=[];for(let rt=0,xt=H.length,mt=xt-1,Pt=rt+1;rt<xt;rt++,mt++,Pt++)mt===xt&&(mt=0),Pt===xt&&(Pt=0),N[rt]=V(H[rt],H[mt],H[Pt]);let X=[],j,lt=N.concat();for(let rt=0,xt=D;rt<xt;rt++){let mt=I[rt];j=[];for(let Pt=0,Tt=mt.length,ne=Tt-1,Ot=Pt+1;Pt<Tt;Pt++,ne++,Ot++)ne===Tt&&(ne=0),Ot===Tt&&(Ot=0),j[Pt]=V(mt[Pt],mt[ne],mt[Ot]);X.push(j),lt=lt.concat(j)}let G;if(g===0)G=Ns.triangulateShape(H,I);else{let rt=[],xt=[];for(let mt=0;mt<g;mt++){let Pt=mt/g,Tt=p*Math.cos(Pt*Math.PI/2),ne=d*Math.sin(Pt*Math.PI/2)+x;for(let Ot=0,fe=H.length;Ot<fe;Ot++){let me=J(H[Ot],N[Ot],ne);pt(me.x,me.y,-Tt),Pt===0&&rt.push(me)}for(let Ot=0,fe=D;Ot<fe;Ot++){let me=I[Ot];j=X[Ot];let Se=[];for(let B=0,tn=me.length;B<tn;B++){let ue=J(me[B],j[B],ne);pt(ue.x,ue.y,-Tt),Pt===0&&Se.push(ue)}Pt===0&&xt.push(Se)}}G=Ns.triangulateShape(rt,xt)}let k=G.length,Y=d+x;for(let rt=0;rt<A;rt++){let xt=m?J(R[rt],lt[rt],Y):R[rt];_?(v.copy(w.normals[0]).multiplyScalar(xt.x),M.copy(w.binormals[0]).multiplyScalar(xt.y),S.copy(b[0]).add(v).add(M),pt(S.x,S.y,S.z)):pt(xt.x,xt.y,0)}for(let rt=1;rt<=u;rt++)for(let xt=0;xt<A;xt++){let mt=m?J(R[xt],lt[xt],Y):R[xt];_?(v.copy(w.normals[rt]).multiplyScalar(mt.x),M.copy(w.binormals[rt]).multiplyScalar(mt.y),S.copy(b[rt]).add(v).add(M),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,h/u*rt)}for(let rt=g-1;rt>=0;rt--){let xt=rt/g,mt=p*Math.cos(xt*Math.PI/2),Pt=d*Math.sin(xt*Math.PI/2)+x;for(let Tt=0,ne=H.length;Tt<ne;Tt++){let Ot=J(H[Tt],N[Tt],Pt);pt(Ot.x,Ot.y,h+mt)}for(let Tt=0,ne=I.length;Tt<ne;Tt++){let Ot=I[Tt];j=X[Tt];for(let fe=0,me=Ot.length;fe<me;fe++){let Se=J(Ot[fe],j[fe],Pt);_?pt(Se.x,Se.y+b[u-1].y,b[u-1].x+mt):pt(Se.x,Se.y,h+mt)}}}Q(),ot();function Q(){let rt=s.length/3;if(m){let xt=0,mt=A*xt;for(let Pt=0;Pt<k;Pt++){let Tt=G[Pt];ie(Tt[2]+mt,Tt[1]+mt,Tt[0]+mt)}xt=u+g*2,mt=A*xt;for(let Pt=0;Pt<k;Pt++){let Tt=G[Pt];ie(Tt[0]+mt,Tt[1]+mt,Tt[2]+mt)}}else{for(let xt=0;xt<k;xt++){let mt=G[xt];ie(mt[2],mt[1],mt[0])}for(let xt=0;xt<k;xt++){let mt=G[xt];ie(mt[0]+A*u,mt[1]+A*u,mt[2]+A*u)}}n.addGroup(rt,s.length/3-rt,0)}function ot(){let rt=s.length/3,xt=0;et(H,xt),xt+=H.length;for(let mt=0,Pt=I.length;mt<Pt;mt++){let Tt=I[mt];et(Tt,xt),xt+=Tt.length}n.addGroup(rt,s.length/3-rt,1)}function et(rt,xt){let mt=rt.length;for(;--mt>=0;){let Pt=mt,Tt=mt-1;Tt<0&&(Tt=rt.length-1);for(let ne=0,Ot=u+g*2;ne<Ot;ne++){let fe=A*ne,me=A*(ne+1),Se=xt+Pt+fe,B=xt+Tt+fe,tn=xt+Tt+me,ue=xt+Pt+me;Dt(Se,B,tn,ue)}}}function pt(rt,xt,mt){l.push(rt),l.push(xt),l.push(mt)}function ie(rt,xt,mt){re(rt),re(xt),re(mt);let Pt=s.length/3,Tt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);he(Tt[0]),he(Tt[1]),he(Tt[2])}function Dt(rt,xt,mt,Pt){re(rt),re(xt),re(Pt),re(xt),re(mt),re(Pt);let Tt=s.length/3,ne=y.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);he(ne[0]),he(ne[1]),he(ne[3]),he(ne[1]),he(ne[2]),he(ne[3])}function re(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function he(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kh[s.type]().fromJSON(s)),new i(n,t.options)}},Eg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],m=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-h),new ut(m,1-d),new ut(x,1-f)]:[new ut(o,1-l),new ut(u,1-h),new ut(p,1-d),new ut(g,1-f)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zs=class i extends Ge{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new L,m=new ut,p=new L,d=new L,x=new L,g=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-g,p.z=f*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let y=0;y<=e;y++){let b=n+y*u*s,_=Math.sin(b),w=Math.cos(b);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*w,a.push(h.x,h.y,h.z),m.x=y/e,m.y=M/(t.length-1),o.push(m.x,m.y);let v=l[3*M+0]*_,S=l[3*M+1],P=l[3*M+0]*w;c.push(v,S,P)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let _=b+y*t.length,w=_,M=_+t.length,v=_+t.length+1,S=_+1;r.push(w,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Hs=class i extends ul{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ze=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,m=e/l,p=[],d=[],x=[],g=[];for(let f=0;f<u;f++){let y=f*m-a;for(let b=0;b<c;b++){let _=b*h-r;d.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let b=y+c*f,_=y+c*(f+1),w=y+1+c*(f+1),M=y+1+c*f;p.push(b,_,M),p.push(_,w,M)}this.setIndex(p),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ra=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,m=(e-t)/s,p=new L,d=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,u.push(d.x,d.y)}h+=m}for(let x=0;x<s;x++){let g=x*(n+1);for(let f=0;f<n;f++){let y=f+g,b=y,_=y+n+1,w=y+n+2,M=y+1;o.push(b,_,M),o.push(_,w,M)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rn=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,m=new L,p=[],d=[],x=[],g=[];for(let f=0;f<=n;f++){let y=[],b=f/n,_=a+b*o,w=t*Math.cos(_),M=Math.sqrt(t*t-w*w),v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;h.x=-M*Math.cos(R),h.y=w,h.z=M*Math.sin(R),d.push(h.x,h.y,h.z),m.copy(h).normalize(),x.push(m.x,m.y,m.z),g.push(P+v,1-b),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let b=u[f][y+1],_=u[f][y],w=u[f+1][y],M=u[f+1][y+1];(f!==0||a>0)&&p.push(b,_,M),(f!==n-1||l<Math.PI)&&p.push(_,w,M)}this.setIndex(p),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],m=new L,p=new L,d=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let f=0;f<=s;f++){let y=f/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),m.x=t*Math.cos(y),m.y=t*Math.sin(y),d.subVectors(p,m).normalize(),u.push(d.x,d.y,d.z),h.push(f/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(f,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Lr=class i extends Ge{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],h=new L,m=new L,p=new L,d=new L,x=new L,g=new L,f=new L;for(let b=0;b<=n;++b){let _=b/n*r*Math.PI*2;y(_,r,a,t,p),y(_+.01,r,a,t,d),g.subVectors(d,p),f.addVectors(d,p),x.crossVectors(g,f),f.crossVectors(x,g),x.normalize(),f.normalize();for(let w=0;w<=s;++w){let M=w/s*Math.PI*2,v=-e*Math.cos(M),S=e*Math.sin(M);h.x=p.x+(v*f.x+S*x.x),h.y=p.y+(v*f.y+S*x.y),h.z=p.z+(v*f.z+S*x.z),l.push(h.x,h.y,h.z),m.subVectors(h,p).normalize(),c.push(m.x,m.y,m.z),u.push(b/n),u.push(w/s)}}for(let b=1;b<=n;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),M=(s+1)*b+(_-1),v=(s+1)*b+_,S=(s+1)*(b-1)+_;o.push(w,M,S),o.push(M,v,S)}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2));function y(b,_,w,M,v){let S=Math.cos(b),P=Math.sin(b),R=w/_*b,I=Math.cos(R);v.x=M*(2+I)*.5*S,v.y=M*(2+I)*P*.5,v.z=M*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wf(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var x0={clone:Ks,merge:In},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yl=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ca=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Yh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,g=x*d,f=-m*g+2*m*x-m*d,y=(1+m)*g+(-1.5-2*m)*x+(-.5+m)*d+1,b=(-1-p)*g+(1.5+p)*x+.5*d,_=p*g-p*x;for(let w=0;w!==o;++w)r[w]=f*a[u+w]+y*a[c+w]+b*a[l+w]+_*a[h+w];return r}},Ml=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*h+a[l+m]*u;return r}},Sl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let m=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],f=p*m+d*2,y=h[f],b=h[f+1],_=t*m+d*2,w=u[_],M=u[_+1],v=Ig(n,e,y,w,s);r[d]=y0(v,x,b,M,g)}return r}};function y0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ig(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=y0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xo(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xo(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xo(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,m=h-n,p=h+n;for(let d=0;d!==n;++d){let x=e[h+d];if(x!==e[m+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,m=a*n;for(let p=0;p!==n;++p)e[m+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=sl;var gs=class extends ii{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=aa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="color";var Tl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ii{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=aa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zi=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new qt,Af=new L,Rf=new L,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qo=new L,$o=new _n,Ii=new L,La=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,$o,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,$o,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qo,$o,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,$o,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new L,Cf=new ut,Pf=new ut,$e=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tu=class extends Ia{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},Ki=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Si=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Ia{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Da=class extends Gs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gr=-90,xr=1,Vs=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new $e(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new $e(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new $e(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new $e(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new $e(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,m,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Il=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",Lg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",Dg="[^"+Pu.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",Iu),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),Og=new RegExp("^"+Ng+Ug+Fg+kg+"$"),Bg=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=nu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var ku=class ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ku.prototype.isMatrix2=!0;var iu=ku;function Lu(i,t,e,n){let s=zg(n);switch(e){case _u:return i*t;case Vl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case _s:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case $l:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case jl:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case Ga:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case yc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case Pn:case gu:return{byteLength:1,components:1};case Nr:case xu:case xn:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Ti:case zl:case si:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function H0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,d)=>p.start-d.start);let m=0;for(let p=1;p<h.length;p++){let d=h[m],x=h[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++m,h[m]=x)}h.length=m+1;for(let p=0,d=h.length;p<d;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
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
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform float backgroundBlurriness;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,by=`#define TOON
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
}`,My=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Zg,alphahash_pars_fragment:Kg,alphamap_fragment:Jg,alphamap_pars_fragment:jg,alphatest_fragment:Qg,alphatest_pars_fragment:tx,aomap_fragment:ex,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ax,bsdfs:ox,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:yx,defaultnormal_vertex:vx,displacementmap_pars_vertex:_x,displacementmap_vertex:bx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:wx,colorspace_pars_fragment:Ex,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Rx,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Px,fog_vertex:Ix,fog_pars_vertex:Lx,fog_fragment:Dx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:$x,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:t1,map_fragment:e1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:a1,morphinstance_vertex:o1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:h1,morphtarget_vertex:u1,normal_fragment_begin:d1,normal_fragment_maps:f1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:b1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:w1,project_vertex:E1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:I1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:N1,skinning_pars_vertex:U1,skinning_vertex:F1,skinnormal_vertex:k1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:H1,transmission_fragment:G1,transmission_pars_fragment:V1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:$1,background_vert:Y1,background_frag:Z1,backgroundCube_vert:K1,backgroundCube_frag:J1,cube_vert:j1,cube_frag:Q1,depth_vert:ty,depth_frag:ey,distance_vert:ny,distance_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:ay,linedashed_frag:oy,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:hy,meshlambert_frag:uy,meshmatcap_vert:dy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:yy,meshphysical_frag:vy,meshtoon_vert:_y,meshtoon_frag:by,points_vert:My,points_frag:Sy,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ty,sprite_frag:Ay},Rt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:In([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:In([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:In([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:In([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:In([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:In([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:In([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:In([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:In([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:In([Rt.lights,Rt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Sc={r:0,b:0,g:0},Ry=new qt,G0=new Qt;G0.set(-1,0,0,0,1,0,0,0,1);function Cy(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,u=null,h=0,m=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function d(y){let b=!1,_=p(y);_===null?g(a,o):_&&_.isColor&&(g(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,b){let _=p(b);_&&_.isCubeTexture?(c===void 0&&(c=new Xt(new sn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ks(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(G0),c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,(u!==_||h!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xt(new Ze(2,2),new bn({name:"BackgroundMaterial",uniforms:Ks(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(Sc,Cu(i)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:d,addToRenderList:x,dispose:f}}function Py(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(I,U,z,D,H){let J=!1,A=h(I,D,z,U);r!==A&&(r=A,c(r.object)),J=p(I,D,z,H),J&&d(I,D,z,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(I,U,z,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,U,z,D){let H=D.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let A=I.isInstancedMesh===!0?I.id:0,V=J[A];V===void 0&&(V={},J[A]=V);let N=V[z.id];N===void 0&&(N={},V[z.id]=N);let X=N[H];return X===void 0&&(X=m(l()),N[H]=X),X}function m(I){let U=[],z=[],D=[];for(let H=0;H<e;H++)U[H]=0,z[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:D,object:I,attributes:{},index:null}}function p(I,U,z,D){let H=r.attributes,J=U.attributes,A=0,V=z.getAttributes();for(let N in V)if(V[N].location>=0){let j=H[N],lt=J[N];if(lt===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),j===void 0||j.attribute!==lt||lt&&j.data!==lt.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function d(I,U,z,D){let H={},J=U.attributes,A=0,V=z.getAttributes();for(let N in V)if(V[N].location>=0){let j=J[N];j===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let lt={};lt.attribute=j,j&&j.data&&(lt.data=j.data),H[N]=lt,A++}r.attributes=H,r.attributesNum=A,r.index=D}function x(){let I=r.newAttributes;for(let U=0,z=I.length;U<z;U++)I[U]=0}function g(I){f(I,0)}function f(I,U){let z=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;z[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),H[I]!==U&&(i.vertexAttribDivisor(I,U),H[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let z=0,D=U.length;z<D;z++)U[z]!==I[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function b(I,U,z,D,H,J,A){A===!0?i.vertexAttribIPointer(I,U,z,H,J):i.vertexAttribPointer(I,U,z,D,H,J)}function _(I,U,z,D){x();let H=D.attributes,J=z.getAttributes(),A=U.defaultAttributeValues;for(let V in J){let N=J[V];if(N.location>=0){let X=H[V];if(X===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let j=X.normalized,lt=X.itemSize,G=t.get(X);if(G===void 0)continue;let k=G.buffer,Y=G.type,Q=G.bytesPerElement,ot=Y===i.INT||Y===i.UNSIGNED_INT||X.gpuType===zl;if(X.isInterleavedBufferAttribute){let et=X.data,pt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,ie=X.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let Dt=0;Dt<N.locationSize;Dt++)f(N.location+Dt,et.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Dt=0;Dt<N.locationSize;Dt++)g(N.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Dt=0;Dt<N.locationSize;Dt++)b(N.location+Dt,lt/N.locationSize,Y,j,pt*Q,(ie+lt/N.locationSize*Dt)*Q,ot)}else{if(X.isInstancedBufferAttribute){for(let et=0;et<N.locationSize;et++)f(N.location+et,X.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let et=0;et<N.locationSize;et++)g(N.location+et);i.bindBuffer(i.ARRAY_BUFFER,k);for(let et=0;et<N.locationSize;et++)b(N.location+et,lt/N.locationSize,Y,j,lt*Q,lt/N.locationSize*et*Q,ot)}}else if(A!==void 0){let j=A[V];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(N.location,j);break;case 3:i.vertexAttrib3fv(N.location,j);break;case 4:i.vertexAttrib4fv(N.location,j);break;default:i.vertexAttrib1fv(N.location,j)}}}}y()}function w(){P();for(let I in n){let U=n[I];for(let z in U){let D=U[z];for(let H in D){let J=D[H];for(let A in J)u(J[A].object),delete J[A];delete D[H]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let z in U){let D=U[z];for(let H in D){let J=D[H];for(let A in J)u(J[A].object),delete J[A];delete D[H]}}delete n[I.id]}function v(I){for(let U in n){let z=n[U];for(let D in z){let H=z[D];if(H[I.id]===void 0)continue;let J=H[I.id];for(let A in J)u(J[A].object),delete J[A];delete H[I.id]}}}function S(I){for(let U in n){let z=n[U],D=I.isInstancedMesh===!0?I.id:0,H=z[D];if(H!==void 0){for(let J in H){let A=H[J];for(let V in A)u(A[V].object),delete A[V];delete H[J]}delete z[D],Object.keys(z).length===0&&delete n[U]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Iy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ly(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==qn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Pn&&v!==si&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:M}}function Dy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let p=h.length!==0||m||n!==0||s;return s=m,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,p){let d=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||d===null||d.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,b=y*4,_=f.clippingState||null;l.value=_,_=u(d,m,b,p);for(let w=0;w!==b;++w)_[w]=e[w];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,m,p,d){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let f=p+x*4,y=m.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,_=p;b!==x;++b,_+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Fr=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ws});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=pn),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_0=256,Ny=3,Uy=20,V0=256,W0=16,Fy=3,ky=new L,Oy=new kt,kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Xt(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ky}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Oy));let g=new Vs(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_0,u0(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===$s?this._setSize(t.image.length===0?_0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=b0(t,!1,!1),n=Math.log2(t)-Ny;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=b0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=zy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/W0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(V0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function b0(i,t,e){return new Fr(i,{minFilter:di,generateMipmaps:t,type:xn,colorSpace:oa,depthBuffer:e})}function $a(i,t,e){return new bn({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:gn,blending:Ws,depthTest:!1,depthWrite:!1})}function By(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V0}u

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
	`)}function zy(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function Hy(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function M0(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,p=!1){return m==null?null:p?a(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===kl||p===Ol)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let x=new Fr(d.height);return x.fromEquirectangularTexture(i,m),t.set(m,x),m.addEventListener("dispose",c),o(x.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let p=m.mapping,d=p===kl||p===Ol,x=p===qs||p===$s;if(d||x){let g=e.get(m),f=g!==void 0?g.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return n===null&&(n=new kr(i)),g=d?n.fromEquirectangular(m,g):n.fromCubemap(m,g),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),g.texture;if(g!==void 0)return g.texture;{let y=m.image;return d&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new kr(i)),g=d?n.fromEquirectangular(m):n.fromCubemap(m),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),m.addEventListener("dispose",u),g.texture):null}}}return m}function o(m,p){return p===kl?m.mapping=qs:p===Ol&&(m.mapping=$s),m}function l(m){let p=0,d=6;for(let x=0;x<d;x++)m[x]!==void 0&&p++;return p===d}function c(m){let p=m.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(m){let p=m.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Vy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ia("WebGLRenderer: "+n+" extension not supported."),s}}}function Wy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(d){let x=d.index,g=d.attributes.position,f=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?pa:fa,_=new b(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;f=x.version;for(let S=0,P=0;S<y;S+=3){let R=v[S+0],I=v[S+1],U=v[S+2];w[P++]=R,w[P++]=I,w[P++]=I,w[P++]=U,w[P++]=U,w[P++]=R}}else{f=g.version;for(let v=0,S=0;v<y;v+=3){let P=v+0,R=v+1,I=v+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=I,w[S++]=I,w[S++]=P}}_.version=f;let M=r.get(d);M&&t.remove(M),r.set(d,_)}function m(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:m,dispose:p}}function Xy(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,m){i.drawElements(n,m,r,h*a),e.update(m,n,1)}function c(h,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,h*a,p),e.update(m,n,p))}function u(h,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,p);let x=0;for(let g=0;g<p;g++)x+=m[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $y(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,m=n.get(o);if(m===void 0||m.count!==h){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*h),v=new ha(M,_,w,h);v.type=si,v.needsUpdate=!0;let S=b*4;for(let R=0;R<h;R++){let I=g[R],U=f[R],z=y[R],D=_*w*4*R;for(let H=0;H<I.count;H++){let J=H*S;p===!0&&(s.fromBufferAttribute(I,H),M[D+J+0]=s.x,M[D+J+1]=s.y,M[D+J+2]=s.z,M[D+J+3]=0),d===!0&&(s.fromBufferAttribute(U,H),M[D+J+4]=s.x,M[D+J+5]=s.y,M[D+J+6]=s.z,M[D+J+7]=0),x===!0&&(s.fromBufferAttribute(z,H),M[D+J+8]=s.x,M[D+J+9]=s.y,M[D+J+10]=s.z,M[D+J+11]=z.itemSize===4?s.w:1)}}m={count:h,texture:v,size:new ut(_,w)},n.set(o,m),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Yy(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,m=t.get(c,h);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return m}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Zy={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function Ky(i,t,e,n,s,r){let a=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ge;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Xt(u,h),p=new Si(-1,1,1,-1,0,1),d=null,x=null,g=!1,f,y=null,b=[],_=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let v=0;v<b.length;v++){let S=b[v];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let M=a.width,v=a.height;b.length>0&&o===null&&(o=new Ve(M,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(M,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Mi(M,v),r===!0&&(c.format=Ji,c.type=Ys)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(M,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,M){if(g||w.toneMapping===Ni&&b.length===0)return!1;if(y=M,M!==null){let v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return _===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return _},this.end=function(w,M){w.toneMapping=f,g=!0;let v=a,S=o;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(w,S,v,M),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,h.defines={},ye.getTransfer(d)===Re&&(h.defines.SRGB_TRANSFER="");let P=Zy[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(m,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var X0=new Fn,q0=new Mi(1,1),$0=new va(1),Y0=new ha,Z0=new ll,K0=new ya,w0=[],E0=[],T0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=w0[s];if(r===void 0&&(r=new Float32Array(s),w0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tc(i,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),ln(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),ln(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),ln(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Ac(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(q0):r=X0,e.setTexture2D(t||r,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Z0,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac($0):r=K0,e.setTextureCube(t||r,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Y0,s)}function gv(i){switch(i){case 5126:return Jy;case 35664:return jy;case 35665:return Qy;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function bv(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mv(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wv(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function Tv(i,t){i.uniform3iv(this.addr,t)}function Av(i,t){i.uniform4iv(this.addr,t)}function Rv(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Pv(i,t){i.uniform3uiv(this.addr,t)}function Iv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ac(q0):a=X0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dv(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Z0,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ac($0):a=K0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Y0,r[a])}function Fv(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function C0(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),a=Ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){C0(e,c===void 0?new zu(o,i,t):new Hu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Gu(o),C0(e,h)),e=h}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function P0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ov=37297,Bv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var I0=new Qt;function Hv(i){ye._getMatrix(I0,ye.workingColorSpace,i);let t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function L0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(t),o)}else return r}function Gv(i,t){let e=Hv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[Fa]:"ACESFilmic",[fu]:"AgX",[pu]:"Neutral",[du]:"Custom"};function Wv(i,t){let e=Vv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new L;function Xv(){ye.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function $v(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qa(i){return i!==""}function D0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(i){return i.replace(Zv,Kv)}function Kv(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vu(e)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(Jv,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qv={[Na]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function t_(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e_={[$s]:"ENVMAP_MODE_REFRACTION"};function n_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i_={[Ua]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function s_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i_[i.combine]||"ENVMAP_BLENDING_NONE"}function r_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n_(e),h=s_(e),m=qv(e),p=$v(r),d=s.createProgram(),x,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(x=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),a=Vu(a),a=D0(a,e),a=N0(a,e),o=Vu(o),o=D0(o,e),o=N0(o,e),a=U0(a),o=U0(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=f+x+a,b=f+g+o,_=P0(s,s.VERTEX_SHADER,y),w=P0(s,s.FRAGMENT_SHADER,b);s.attachShader(d,_),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",D=I.trim(),H=U.trim(),J=z.trim(),A=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,w);else{let N=L0(s,_,"vertex"),X=L0(s,w,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+N+`
`+X)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(H===""||J==="")&&(V=!1);V&&(R.diagnostics={runnable:A,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(_),s.deleteShader(w),v=new Ur(s,d),S=Yv(s,d)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,Ov)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=w,this}var a_=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xu(t),e.set(t,n)),n}},Xu=class{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}};function o_(i){return i===_s||i===Ga||i===Va}function l_(i,t,e,n,s,r){let a=new ua,o=new Wu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,S,P,R,I,U){let z=R.fog,D=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,A=t.get(v.envMap||H,J),V=m[v.type],N=n.precision;v.precision!==null&&(N=n.getMaxPrecision(v.precision),N!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=X!==void 0?X.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let G,k,Y,Q;if(V){let At=Fi[V];G=At.vertexShader,k=At.fragmentShader}else{G=v.vertexShader,k=v.fragmentShader;let At=o.getVertexShaderStage(v),Ie=o.getFragmentShaderStage(v);o.update(v,At,Ie),Y=At.id,Q=Ie.id}let ot=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,ie=I.isBatchedMesh===!0,Dt=!!v.map,re=!!v.matcap,he=!!A,rt=he&&A.isPMREMTexture===!0,xt=!!v.aoMap,mt=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,ne=!!v.displacementMap,Ot=!!v.emissiveMap,fe=!!v.metalnessMap,me=!!v.roughnessMap,Se=v.anisotropy>0,B=v.clearcoat>0,tn=v.diffuseRoughness>0,ue=v.dispersion>0,Ue=v.retroreflectivity>0,St=v.iridescence>0,je=v.sheen>0,Gt=v.transmission>0,Jt=Se&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,q=B&&!!v.clearcoatRoughnessMap,dt=tn&&!!v.diffuseRoughnessMap,at=St&&!!v.iridescenceMap,yt=St&&!!v.iridescenceThicknessMap,wt=je&&!!v.sheenColorMap,nt=je&&!!v.sheenRoughnessMap,it=!!v.specularMap,_t=!!v.specularColorMap,F=!!v.specularIntensityMap,st=Gt&&!!v.transmissionMap,tt=Gt&&!!v.thicknessMap,bt=!!v.gradientMap,gt=!!v.alphaMap,vt=v.alphaTest>0,Bt=!!v.alphaHash,le=!!v.extensions,ft=Ni;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Ht=rt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,ae={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:k,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:ie,batchingColor:ie&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:re,envMap:he,envMapMode:he&&A.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ht.length-1:null,envMapSize:rt?Ht[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Pt,normalMap:Tt,displacementMap:ne,emissiveMap:Ot,normalMapObjectSpace:Tt&&v.normalMapType===Qf,normalMapTangentSpace:Tt&&v.normalMapType===Wa,packedNormalMap:Tt&&v.normalMapType===Wa&&o_(v.normalMap.format),metalnessMap:fe,roughnessMap:me,anisotropy:Se,anisotropyMap:Jt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:tn,diffuseRoughnessMap:dt,dispersion:ue,retroreflection:Ue,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:yt,sheen:je,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:_t,specularIntensityMap:F,transmission:Gt,transmissionMap:st,thicknessMap:tt,gradientMap:bt,opaque:v.transparent===!1&&v.blending===vs&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:vt,alphaHash:Bt,combine:v.combine,mapUv:Dt&&p(v.map.channel),aoMapUv:xt&&p(v.aoMap.channel),lightMapUv:mt&&p(v.lightMap.channel),bumpMapUv:Pt&&p(v.bumpMap.channel),normalMapUv:Tt&&p(v.normalMap.channel),displacementMapUv:ne&&p(v.displacementMap.channel),emissiveMapUv:Ot&&p(v.emissiveMap.channel),metalnessMapUv:fe&&p(v.metalnessMap.channel),roughnessMapUv:me&&p(v.roughnessMap.channel),anisotropyMapUv:Jt&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(v.sheenRoughnessMap.channel),specularMapUv:it&&p(v.specularMap.channel),specularColorMapUv:_t&&p(v.specularColorMap.channel),specularIntensityMapUv:F&&p(v.specularIntensityMap.channel),transmissionMapUv:st&&p(v.transmissionMap.channel),thicknessMapUv:tt&&p(v.thicknessMap.channel),alphaMapUv:gt&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Tt||Se),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Dt||gt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(S,v),f(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function f(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=m[v.type],P;if(S){let R=Fi[S];P=x0.clone(R.uniforms)}else P=v.uniforms;return P}function b(v,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new r_(i,S,v,s),c.push(P),u.set(S,P)),P}function _(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function c_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function k0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function O0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function o(m,p,d,x,g,f){let y=i[t];return y===void 0?(y={id:m.id,object:m,geometry:p,material:d,materialVariant:a(m),groupOrder:x,renderOrder:m.renderOrder,z:g,group:f},i[t]=y):(y.id=m.id,y.object=m,y.geometry=p,y.material=d,y.materialVariant=a(m),y.groupOrder=x,y.renderOrder=m.renderOrder,y.z=g,y.group=f),t++,y}function l(m,p,d,x,g,f,y){y.reversedDepth===!0&&(g=-g);let b=o(m,p,d,x,g,f);d.transmission>0?n.push(b):d.transparent===!0?s.push(b):e.push(b)}function c(m,p,d,x,g,f){let y=o(m,p,d,x,g,f);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function u(m,p){e.length>1&&e.sort(m||h_),n.length>1&&n.sort(p||k0),s.length>1&&s.sort(p||k0)}function h(){for(let m=t,p=i.length;m<p;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function u_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new O0,i.set(n,[a])):s>=r.length?(a=new O0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p_=0;function m_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g_(i){let t=new d_,e=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new qt,a=new qt;function o(c){let u=0,h=0,m=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,d=0,x=0,g=0,f=0,y=0,b=0,_=0,w=0,M=0,v=0,S=0,P=0,R=0;c.sort(m_);for(let U=0,z=c.length;U<z;U++){let D=c[U],H=D.color,J=D.intensity,A=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_s?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*J,h+=H.g*J,m+=H.b*J;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],J);R++}else if(D.isSunLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[d]=j,n.sunShadowMap[d]=V;let lt=X.getViewportCount();for(let G=0;G<lt;G++)n.sunShadowMatrix[x+G]=X.getMatrix(G),n.sunShadowCascade[x+G]=X._cascadeData[G];x+=lt,d++}n.sun[p]=N,p++}else if(D.isDirectionalLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=N,g++}else if(D.isSpotLight){let N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(H).multiplyScalar(J),N.distance=A,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[y]=N;let X=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,X.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=X.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=V,v++}y++}else if(D.isRectAreaLight){let N=t.get(D);N.color.copy(H).multiplyScalar(J),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=N,b++}else if(D.isPointLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=D.shadow.matrix,M++}n.point[f]=N,f++}else if(D.isHemisphereLight){let N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(J),N.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=N,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=m;let I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==f||I.spotLength!==y||I.rectAreaLength!==b||I.hemiLength!==_||I.numSunShadows!==d||I.numDirectionalShadows!==w||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=f,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=p,I.directionalLength=g,I.pointLength=f,I.spotLength=y,I.rectAreaLength=b,I.hemiLength=_,I.numSunShadows=d,I.numDirectionalShadows=w,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=R,n.version=p_++)}function l(c,u){let h=0,m=0,p=0,d=0,x=0,g=0,f=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),h++}else if(_.isDirectionalLight){let w=n.directional[m];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(_.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function B0(i){let t=new g_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new B0(i),t.set(s,[o])):r>=a.length?(o=new B0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,__=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],b_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],z0=new qt,Xa=new L,Bu=new L;function M_(i,t,e){let n=new ps,s=new ut,r=new ut,a=new we,o=new vl,l=new _l,c={},u=e.maxTextureSize,h={[ys]:gn,[gn]:ys,[Mn]:Mn},m=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ge;d.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let f=this.type;this.render=function(M,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Dl&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=f!==this.type;z&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=M.length;D<H;D++){let J=M[D],A=J.shadow;if(A===void 0){Vt("WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let V=A.getFrameExtents();s.multiply(V),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,A.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=N,A.map===null||z===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Dr){if(J.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ve(s.x,s.y,{format:_s,type:xn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),A.map.texture.name=J.name+".shadowMap",A.map.depthTexture=new Mi(s.x,s.y,si),A.map.depthTexture.name=J.name+".shadowMapDepth",A.map.depthTexture.format=Yi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=fn,A.map.depthTexture.magFilter=fn}else J.isPointLight?(A.map=new Fr(s.x),A.map.depthTexture=new va(s.x,Ti)):(A.map=new Ve(s.x,s.y),A.map.depthTexture=new Mi(s.x,s.y,Ti)),A.map.depthTexture.name=J.name+".shadowMap",A.map.depthTexture.format=Yi,this.type===Na?(A.map.depthTexture.compareFunction=N?Su:Mu,A.map.depthTexture.minFilter=pn,A.map.depthTexture.magFilter=pn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=fn,A.map.depthTexture.magFilter=fn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let X=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();J.isPointLight!==!0&&A.updateMatrices(J,S);let j=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let lt=0;lt<X;lt++){let G=A.getCamera(lt);if(J.isPointLight){let k=A.camera,Y=A.matrix,Q=J.distance||k.far;Q!==k.far&&(k.far=Q,k.updateProjectionMatrix()),Xa.setFromMatrixPosition(J.matrixWorld),k.position.copy(Xa),Bu.copy(k.position),Bu.add(__[lt]),k.up.copy(b_[lt]),k.lookAt(Bu),k.updateMatrixWorld(),Y.makeTranslation(-Xa.x,-Xa.y,-Xa.z),z0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),A._frustum.setFromProjectionMatrix(z0,k.coordinateSystem,k.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(A.map),i.clear());let k=A.getViewport(lt);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(a)}n=A.getFrustum(lt),_(v,S,G,J,j,this.type)}A.isPointLightShadow!==!0&&this.type===Dr&&y(A,S),A.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,I)};function y(M,v){let S=t.update(x);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ve(s.x,s.y,{format:_s,type:xn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,m,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,p,x,null)}function b(M,v,S,P){let R=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,z=v.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let H=D[z];H===void 0&&(H=R.clone(),D[z]=H,v.addEventListener("dispose",w)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Dr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function _(M,v,S,P,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),H=M.material;if(Array.isArray(H)){let J=D.groups;for(let A=0,V=J.length;A<V;A++){let N=J[A],X=H[N.materialIndex];if(X&&X.visible){let j=b(M,X,P,I);M.onBeforeShadow(i,M,v,S,D,j,N),i.renderBufferDirect(S,null,D,j,M,N),M.onAfterShadow(i,M,v,S,D,j,N)}}}else if(H.visible){let J=b(M,H,P,I);M.onBeforeShadow(i,M,v,S,D,J,null),i.renderBufferDirect(S,null,D,J,M,null),M.onAfterShadow(i,M,v,S,D,J,null)}}let z=M.children;for(let D=0,H=z.length;D<H;D++)_(z[D],v,S,P,R,I)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function S_(i,t){function e(){let F=!1,st=new we,tt=null,bt=new we(0,0,0,0);return{setMask:function(gt){tt!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){F=gt},setClear:function(gt,vt,Bt,le,ft){ft===!0&&(gt*=le,vt*=le,Bt*=le),st.set(gt,vt,Bt,le),bt.equals(st)===!1&&(i.clearColor(gt,vt,Bt,le),bt.copy(st))},reset:function(){F=!1,tt=null,bt.set(-1,0,0,0)}}}function n(){let F=!1,st=!1,tt=null,bt=null,gt=null;return{setReversed:function(vt){if(st!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=vt;let le=gt;gt=null,this.setClear(le)}},getReversed:function(){return st},setTest:function(vt){vt?et(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(vt){tt!==vt&&!F&&(i.depthMask(vt),tt=vt)},setFunc:function(vt){if(st&&(vt=h0[vt]),bt!==vt){switch(vt){case Ko:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){gt!==vt&&(gt=vt,st&&(vt=1-vt),i.clearDepth(vt))},reset:function(){F=!1,tt=null,bt=null,gt=null,st=!1}}}function s(){let F=!1,st=null,tt=null,bt=null,gt=null,vt=null,Bt=null,le=null,ft=null;return{setTest:function(Ht){F||(Ht?et(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Ht){st!==Ht&&!F&&(i.stencilMask(Ht),st=Ht)},setFunc:function(Ht,ae,At){(tt!==Ht||bt!==ae||gt!==At)&&(i.stencilFunc(Ht,ae,At),tt=Ht,bt=ae,gt=At)},setOp:function(Ht,ae,At){(vt!==Ht||Bt!==ae||le!==At)&&(i.stencilOp(Ht,ae,At),vt=Ht,Bt=ae,le=At)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ft!==Ht&&(i.clearStencil(Ht),ft=Ht)},reset:function(){F=!1,st=null,tt=null,bt=null,gt=null,vt=null,Bt=null,le=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},m={},p=new WeakMap,d=[],x=null,g=!1,f=null,y=null,b=null,_=null,w=null,M=null,v=null,S=new kt(0,0,0),P=0,R=!1,I=null,U=null,z=null,D=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=V>=2);let X=null,j={},lt=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),k=new we().fromArray(lt),Y=new we().fromArray(G);function Q(F,st,tt,bt){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(F,vt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<tt;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(st+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let ot={};ot[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(vr),Pt(!1),Tt(su),et(i.CULL_FACE),xt(Ws);function et(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function pt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ie(F,st){return m[F]!==st?(i.bindFramebuffer(F,st),m[F]=st,F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=st),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Dt(F,st){let tt=d,bt=!1;if(F){tt=p.get(st),tt===void 0&&(tt=[],p.set(st,tt));let gt=F.textures;if(tt.length!==gt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Bt=gt.length;vt<Bt;vt++)tt[vt]=i.COLOR_ATTACHMENT0+vt;tt.length=gt.length,bt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(tt)}function re(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let he={[Xs]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};he[Uf]=i.MIN,he[Ff]=i.MAX;let rt={[Ul]:i.ZERO,[kf]:i.ONE,[Fl]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(F,st,tt,bt,gt,vt,Bt,le,ft,Ht){if(F===Ws){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),F!==Nl){if(F!==f||Ht!==R){if((y!==Xs||w!==Xs)&&(i.blendEquation(i.FUNC_ADD),y=Xs,w=Xs),Ht)switch(F){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}b=null,_=null,M=null,v=null,S.set(0,0,0),P=0,f=F,R=Ht}return}gt=gt||st,vt=vt||tt,Bt=Bt||bt,(st!==y||gt!==w)&&(i.blendEquationSeparate(he[st],he[gt]),y=st,w=gt),(tt!==b||bt!==_||vt!==M||Bt!==v)&&(i.blendFuncSeparate(rt[tt],rt[bt],rt[vt],rt[Bt]),b=tt,_=bt,M=vt,v=Bt),(le.equals(S)===!1||ft!==P)&&(i.blendColor(le.r,le.g,le.b,ft),S.copy(le),P=ft),f=F,R=!1}function mt(F,st){F.side===Mn?pt(i.CULL_FACE):et(i.CULL_FACE);let tt=F.side===gn;st&&(tt=!tt),Pt(tt),F.blending===vs&&F.transparent===!1?xt(Ws):xt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let bt=F.stencilWrite;o.setTest(bt),bt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Tt(F){F!==If?(et(i.CULL_FACE),F!==U&&(F===su?i.cullFace(i.BACK):F===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),U=F}function ne(F){F!==z&&(A&&i.lineWidth(F),z=F)}function Ot(F,st,tt){F?(et(i.POLYGON_OFFSET_FILL),(D!==st||H!==tt)&&(D=st,H=tt,a.getReversed()&&(st=-st,tt=-tt),i.polygonOffset(st,tt))):pt(i.POLYGON_OFFSET_FILL)}function fe(F){F?et(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function me(F){F===void 0&&(F=i.TEXTURE0+J-1),X!==F&&(i.activeTexture(F),X=F)}function Se(F,st,tt){tt===void 0&&(X===null?tt=i.TEXTURE0+J-1:tt=X);let bt=j[tt];bt===void 0&&(bt={type:void 0,texture:void 0},j[tt]=bt),(bt.type!==F||bt.texture!==st)&&(X!==tt&&(i.activeTexture(tt),X=tt),i.bindTexture(F,st||ot[F]),bt.type=F,bt.texture=st)}function B(){let F=j[X];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tn(){try{i.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function St(){try{i.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Jt(){try{i.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function q(){try{i.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function dt(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function at(F,st){h[F]!==st&&(i.pixelStorei(F,st),h[F]=st)}function yt(F){k.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function wt(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function nt(F,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let bt=tt.get(F);bt===void 0&&(bt=i.getUniformBlockIndex(st,F.name),i.uniformBlockBinding(st,bt,bt),tt.set(F,bt))}function it(F,st,tt){let gt=c.get(st).get(F);l[gt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,tt),l[gt]=tt)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,j={},m={},l={},p=new WeakMap,d=[],x=null,g=!1,f=null,y=null,b=null,_=null,w=null,M=null,v=null,S=new kt(0,0,0),P=0,R=!1,I=null,U=null,z=null,D=null,H=null,k.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:pt,bindFramebuffer:ie,drawBuffers:Dt,useProgram:re,setBlending:xt,setMaterial:mt,setFlipSided:Pt,setCullFace:Tt,setLineWidth:ne,setPolygonOffset:Ot,setScissorTest:fe,activeTexture:me,bindTexture:Se,unbindTexture:B,compressedTexImage2D:tn,compressedTexImage3D:ue,texImage2D:E,texImage3D:q,pixelStorei:at,getParameter:dt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Jt,texStorage3D:C,texSubImage2D:Ue,texSubImage3D:St,compressedTexSubImage2D:je,compressedTexSubImage3D:Gt,scissor:yt,viewport:wt,reset:_t}}function w_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,m,p=new WeakMap,d=new Set,x=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return g?new OffscreenCanvas(C,E):ca("canvas")}function y(C,E,q){let dt=1,at=Jt(C);if((at.width>q||at.height>q)&&(dt=q/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(dt*at.width),wt=Math.floor(dt*at.height);m===void 0&&(m=f(yt,wt));let nt=E?f(yt,wt):m;return nt.width=yt,nt.height=wt,nt.getContext("2d").drawImage(C,0,0,yt,wt),Vt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+yt+"x"+wt+")."),nt}else return"data"in C&&Vt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function b(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,q,dt,at,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;dt&&(wt=t.get("EXT_texture_norm16"),wt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8),q===i.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),q===i.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),E===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8),q===i.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),q===i.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),q===i.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),E===i.RGBA){let it=yt?la:ye.getTransfer(at);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=it===Re?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),q===i.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(C,E){let q;return C?E===null||E===Ti||E===Ys?q=i.DEPTH24_STENCIL8:E===si?q=i.DEPTH32F_STENCIL8:E===Nr&&(q=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===Ys?q=i.DEPTH_COMPONENT24:E===si?q=i.DEPTH_COMPONENT32F:E===Nr&&(q=i.DEPTH_COMPONENT16),q}function S(C,E){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);n.get(C).__ref=E,d.add(E),x.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(d.delete(E),x.unregister(E))}function I(C){z(C.target)}function U(C){D(C.target)}function z(C){C.removeEventListener("dispose",I),R(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",U),R(C),V(C)}function H(){for(let C of d){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):z(E))}d.clear(),h.clear()}function J(C){let E=n.get(C);if(E.__webglInit===void 0)return;let q=C.source,dt=p.get(q);if(dt){let at=dt[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&A(C),Object.keys(dt).length===0&&p.delete(q)}n.remove(C)}function A(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let q=C.source,dt=p.get(q);delete dt[E.__cacheKey],a.memory.textures--}function V(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&z(q),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let yt=0;yt<E.__webglFramebuffer[at].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[at][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)i.deleteFramebuffer(E.__webglFramebuffer[at]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=C.textures;for(let at=0,yt=dt.length;at<yt;at++){let wt=n.get(dt[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(dt[at])}n.remove(C)}let N=0;function X(){N=0}function j(){return N}function lt(C){N=C}function G(){let C=N;return C>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function k(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Y(C,E){let q=n.get(C);if(C.isVideoTexture&&je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let dt=C.image;if(dt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(q,C,E);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Q(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){mt(q,C,E);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function ot(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){mt(q,C,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function et(C,E){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Pt(q,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let pt={[fs]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},ie={[fn]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[ka]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Dt={[e0]:i.NEVER,[wu]:i.ALWAYS,[n0]:i.LESS,[Mu]:i.LEQUAL,[i0]:i.EQUAL,[Su]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function re(C,E){if(E.type===si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===pn||E.magFilter===Bl||E.magFilter===ka||E.magFilter===di||E.minFilter===pn||E.minFilter===Bl||E.minFilter===ka||E.minFilter===di)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,pt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ie[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ie[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==ka&&E.minFilter!==di||E.type===si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(C,E){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),P(E));let dt=E.source,at=p.get(dt);at===void 0&&(at={},p.set(dt,at));let yt=k(E);if(yt!==C.__cacheKey){at[yt]===void 0&&(at[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[yt].usedTimes++;let wt=at[C.__cacheKey];wt!==void 0&&(at[C.__cacheKey].usedTimes--,wt.usedTimes===0&&A(E)),C.__cacheKey=yt,C.__webglTexture=at[yt].texture}return q}function rt(C,E,q){return Math.floor(Math.floor(C/q)/E)}function xt(C,E,q,dt){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,dt,E.data);else{yt.sort((F,st)=>F.start-st.start);let wt=0;for(let F=1;F<yt.length;F++){let st=yt[wt],tt=yt[F],bt=st.start+st.count,gt=rt(tt.start,E.width,4),vt=rt(st.start,E.width,4);tt.start<=bt+1&&gt===vt&&rt(tt.start+tt.count-1,E.width,4)===gt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++wt,yt[wt]=tt)}yt.length=wt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,st=yt.length;F<st;F++){let tt=yt[F],bt=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),vt=bt%E.width,Bt=Math.floor(bt/E.width),le=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Bt,le,ft,q,dt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function mt(C,E,q){let dt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=i.TEXTURE_3D);let at=he(C,E),yt=E.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+q);let wt=n.get(yt);if(yt.version!==wt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=ye.getPrimaries(ye.workingColorSpace),Ht=E.colorSpace===Ai?null:ye.getPrimaries(E.colorSpace),ae=E.colorSpace===Ai||ft===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=y(E.image,!1,s.maxTextureSize);it=Gt(E,it);let _t=r.convert(E.format,E.colorSpace),F=r.convert(E.type),st=M(E.internalFormat,_t,F,E.normalized,E.colorSpace,E.isVideoTexture);re(dt,E);let tt,bt=E.mipmaps,gt=E.isVideoTexture!==!0,vt=wt.__version===void 0||at===!0,Bt=yt.dataReady,le=S(E,it);if(E.isDepthTexture)st=v(E.format===Ji,E.type),vt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,_t,F,null));else if(E.isDataTexture)if(bt.length>0){gt&&vt&&e.texStorage2D(i.TEXTURE_2D,le,st,bt[0].width,bt[0].height);for(let ft=0,Ht=bt.length;ft<Ht;ft++)tt=bt[ft],gt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,_t,F,tt.data):e.texImage2D(i.TEXTURE_2D,ft,st,tt.width,tt.height,0,_t,F,tt.data);E.generateMipmaps=!1}else gt?(vt&&e.texStorage2D(i.TEXTURE_2D,le,st,it.width,it.height),Bt&&xt(E,it,_t,F)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,_t,F,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,st,bt[0].width,bt[0].height,it.depth);for(let ft=0,Ht=bt.length;ft<Ht;ft++)if(tt=bt[ft],E.format!==qn)if(_t!==null)if(gt){if(Bt)if(E.layerUpdates.size>0){let ae=Lu(tt.width,tt.height,E.format,E.type);for(let At of E.layerUpdates){let Ie=tt.data.subarray(At*ae/tt.data.BYTES_PER_ELEMENT,(At+1)*ae/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,tt.width,tt.height,1,_t,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,it.depth,_t,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,it.depth,_t,F,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,st,tt.width,tt.height,it.depth,0,_t,F,tt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&vt&&e.texStorage2D(i.TEXTURE_2D,le,st,bt[0].width,bt[0].height);for(let ft=0,Ht=bt.length;ft<Ht;ft++)tt=bt[ft],E.format!==qn?_t!==null?gt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,_t,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,st,tt.width,tt.height,0,tt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,_t,F,tt.data):e.texImage2D(i.TEXTURE_2D,ft,st,tt.width,tt.height,0,_t,F,tt.data)}else if(E.isDataArrayTexture)if(gt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,st,it.width,it.height,it.depth),Bt)if(E.layerUpdates.size>0){let ft=Lu(it.width,it.height,E.format,E.type);for(let Ht of E.layerUpdates){let ae=it.data.subarray(Ht*ft/it.data.BYTES_PER_ELEMENT,(Ht+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,it.width,it.height,1,_t,F,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,F,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,_t,F,it.data);else if(E.isData3DTexture)gt?(vt&&e.texStorage3D(i.TEXTURE_3D,le,st,it.width,it.height,it.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,F,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,_t,F,it.data);else if(E.isFramebufferTexture){if(vt)if(gt)e.texStorage2D(i.TEXTURE_2D,le,st,it.width,it.height);else{let ft=it.width,Ht=it.height;for(let ae=0;ae<le;ae++)e.texImage2D(i.TEXTURE_2D,ae,st,ft,Ht,0,_t,F,null),ft>>=1,Ht>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),h.add(E),ft.onpaint=Ht=>{let ae=Ht.changedElements;for(let At of h)ae.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let ae=i.RGBA,At=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,At,Ie,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&vt){let ft=Jt(bt[0]);e.texStorage2D(i.TEXTURE_2D,le,st,ft.width,ft.height)}for(let ft=0,Ht=bt.length;ft<Ht;ft++)tt=bt[ft],gt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,_t,F,tt):e.texImage2D(i.TEXTURE_2D,ft,st,_t,F,tt);E.generateMipmaps=!1}else if(gt){if(vt){let ft=Jt(it);e.texStorage2D(i.TEXTURE_2D,le,st,ft.width,ft.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,F,it)}else e.texImage2D(i.TEXTURE_2D,0,st,_t,F,it);b(E)&&E.mipmapsAutoUpdate===!0&&_(dt),wt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Pt(C,E,q){if(E.image.length!==6)return;let dt=he(C,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let yt=n.get(at);if(at.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+q);let wt=ye.getPrimaries(ye.workingColorSpace),nt=E.colorSpace===Ai?null:ye.getPrimaries(E.colorSpace),it=E.colorSpace===Ai||wt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,st=[];for(let At=0;At<6;At++)!_t&&!F?st[At]=y(E.image[At],!0,s.maxCubemapSize):st[At]=F?E.image[At].image:E.image[At],st[At]=Gt(E,st[At]);let tt=st[0],bt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),vt=M(E.internalFormat,bt,gt,E.normalized,E.colorSpace),Bt=E.isVideoTexture!==!0,le=yt.__version===void 0||dt===!0,ft=at.dataReady,Ht=S(E,tt);re(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(vt=v(E.format===Ji,E.type),le)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,tt.width,tt.height,0,bt,gt,null)}else if(_t){Bt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,vt,tt.width,tt.height);for(let At=0;At<6;At++){ae=st[At].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){let hn=ae[Ie];E.format!==qn?bt!==null?Bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie,0,0,hn.width,hn.height,bt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie,vt,hn.width,hn.height,0,hn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie,0,0,hn.width,hn.height,bt,gt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie,vt,hn.width,hn.height,0,bt,gt,hn.data)}}}else{if(ae=E.mipmaps,Bt&&le){ae.length>0&&Ht++;let At=Jt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,vt,At.width,At.height)}for(let At=0;At<6;At++)if(F){Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,st[At].width,st[At].height,bt,gt,st[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,st[At].width,st[At].height,0,bt,gt,st[At].data);for(let Ie=0;Ie<ae.length;Ie++){let rs=ae[Ie].image[At].image;Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie+1,0,0,rs.width,rs.height,bt,gt,rs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie+1,vt,rs.width,rs.height,0,bt,gt,rs.data)}}else{Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,bt,gt,st[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,vt,bt,gt,st[At]);for(let Ie=0;Ie<ae.length;Ie++){let hn=ae[Ie];Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie+1,0,0,bt,gt,hn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ie+1,vt,bt,gt,hn.image[At])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),yt.__version=at.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Tt(C,E,q,dt,at,yt){let wt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=M(q.internalFormat,wt,nt,q.normalized,q.colorSpace),_t=n.get(E),F=n.get(q);if(F.__renderTarget=E,!_t.__hasExternalTextures){let st=Math.max(1,E.width>>yt),tt=Math.max(1,E.height>>yt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,yt,it,st,tt,E.depth,0,wt,nt,null):e.texImage2D(at,yt,it,st,tt,0,wt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,F.__webglTexture,0,Ue(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,F.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(C,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let dt=E.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,yt=v(E.stencilBuffer,at),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(E),yt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let dt=E.textures;for(let at=0;at<dt.length;at++){let yt=dt[at],wt=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),it=M(yt.internalFormat,wt,nt,yt.normalized,yt.colorSpace);St(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(E),it,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,E,q){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(E.depthTexture);at.__renderTarget=E;let yt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!at.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),dt?et(E.depthTexture,0):Y(E.depthTexture,0);let wt=at.__webglTexture,nt=Ue(E),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,_t=E.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Yi)St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,wt,0);else if(E.depthTexture.format===Ji)St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(C){let E=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=dt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let dt=0;dt<6;dt++)Ot(E.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],C,0):Ot(E.__webglFramebuffer,C,0);else if(q){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=i.createRenderbuffer(),ne(E.__webglDepthbuffer[dt],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ne(E.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,E,q){let dt=n.get(C);E!==void 0&&Tt(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&fe(C)}function Se(C){let E=C.texture,q=n.get(C),dt=n.get(E);C.addEventListener("dispose",U),P(C);let at=C.textures,yt=C.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=E.version,a.memory.textures++),yt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<E.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=i.createFramebuffer()}else q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[nt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(wt)for(let nt=0,it=at.length;nt<it;nt++){let _t=n.get(at[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let it=at[nt];q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let _t=r.convert(it.format,it.colorSpace),F=r.convert(it.type),st=M(it.internalFormat,_t,F,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),tt=Ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Tt(q.__webglFramebuffer[nt][it],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Tt(q.__webglFramebuffer[nt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,it=at.length;nt<it;nt++){let _t=at[nt],F=n.get(_t),st=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,F.__webglTexture),re(st,_t),Tt(q.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+nt,st,0),b(_t)&&_(st)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),re(nt,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Tt(q.__webglFramebuffer[it],C,E,i.COLOR_ATTACHMENT0,nt,it);else Tt(q.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,nt,0);b(E)?_(nt):E.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fe(C)}function B(C){let E=C.textures;for(let q=0,dt=E.length;q<dt;q++){let at=E[q];if(b(at)&&at.mipmapsAutoUpdate===!0){let yt=w(C),wt=n.get(at).__webglTexture;e.bindTexture(yt,wt),_(yt),e.unbindTexture()}}}let tn=[];function ue(C){if(C.samples>0){if(St(C)===!1){let E=C.textures,q=C.width,dt=C.height,at=i.COLOR_BUFFER_BIT,yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),nt=E.length>1;if(nt)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let F=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,q,dt,0,0,q,dt,at,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let F=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ue(C){return Math.min(s.maxSamples,C.samples)}function St(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function je(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Gt(C,E){let q=C.colorSpace,dt=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==oa&&q!==Ai&&(ye.getTransfer(q)===Re?(dt!==qn||at!==Pn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),E}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=lt,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=me,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=St,this.dispose=H}function E_(i,t){function e(n,s=Ai){let r,a=ye.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===bu)return i.RGB;if(n===qn)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===Ha)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Yl||n===Zl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===jl||n===Ql||n===tc||n===ec||n===Ga||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===jl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===yc||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===bc||n===Va||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new qu,f={},y=e.getContextAttributes(),b=null,_=null,w=[],M=[],v=new ut,S=null,P=null,R=new $e;R.viewport=new we;let I=new $e;I.viewport=new we;let U=[R,I],z=new Il,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=w[k];return Y===void 0&&(Y=new Sr,w[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=w[k];return Y===void 0&&(Y=new Sr,w[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=w[k];return Y===void 0&&(Y=new Sr,w[k]=Y),Y.getHandSpace()};function J(k){let Y=M.indexOf(k.inputSource);if(Y===-1)return;let Q=w[Y];Q!==void 0&&(Q.update(k.inputSource,k.frame,c||a),Q.dispatchEvent({type:k.type,data:k.inputSource}))}function A(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",V);for(let k=0;k<w.length;k++){let Y=M[k];Y!==null&&(M[k]=null,w[k].disconnect(Y))}D=null,H=null,g.reset();for(let k in f)delete f[k];if(t.setRenderTarget(b),p=null,m=null,h=null,s=null,_=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let k=P.camera;k.fov=P.fov,k.zoom=P.zoom,k.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",A),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ot=null,et=null;y.depth&&(et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=y.stencil?Ji:Yi,ot=y.stencil?Ys:Ti);let pt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(pt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new Ve(m.textureWidth,m.textureHeight,{format:qn,type:Pn,depthTexture:new Mi(m.textureWidth,m.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ve(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(k){for(let Y=0;Y<k.removed.length;Y++){let Q=k.removed[Y],ot=M.indexOf(Q);ot>=0&&(M[ot]=null,w[ot].disconnect(Q))}for(let Y=0;Y<k.added.length;Y++){let Q=k.added[Y],ot=M.indexOf(Q);if(ot===-1){for(let pt=0;pt<w.length;pt++)if(pt>=M.length){M.push(Q),ot=pt;break}else if(M[pt]===null){M[pt]=Q,ot=pt;break}if(ot===-1)break}let et=w[ot];et&&et.connect(Q)}}function N(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,Q=k.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),z.near=I.near=R.near=Y,z.far=I.far=R.far=Q,(D!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,H=z.far),z.layers.mask=k.layers.mask|6,R.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let ot=k.parent,et=z.cameras;N(z,ot);for(let pt=0;pt<et.length;pt++)N(et[pt],ot);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&k.isPerspectiveCamera&&(P={camera:k,fov:k.fov,zoom:k.zoom}),X(k,z,ot)};function X(k,Y,Q){Q===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(Q.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=rl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(k){l=k,m!==null&&(m.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(k){return f[k]};let j=null;function lt(k,Y){if(u=Y.getViewerPose(c||a),d=Y,u!==null){let Q=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ot=!1;Q.length!==z.cameras.length&&(z.cameras.length=0,ot=!0);for(let Dt=0;Dt<Q.length;Dt++){let re=Q[Dt],he=null;if(p!==null)he=p.getViewport(re);else{let xt=h.getViewSubImage(m,re);he=xt.viewport,Dt===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let rt=U[Dt];rt===void 0&&(rt=new $e,rt.layers.enable(Dt),rt.viewport=new we,U[Dt]=rt),rt.matrix.fromArray(re.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(re.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(he.x,he.y,he.width,he.height),Dt===0&&(z.matrix.copy(rt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ot===!0&&z.cameras.push(rt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Dt=h.getDepthInformation(Q[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(et&&et.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Dt=0;Dt<Q.length;Dt++){let re=Q[Dt].camera;if(re){let he=f[re];he||(he=new _a,f[re]=he);let rt=h.getCameraImage(re);he.sourceTexture=rt}}}}for(let Q=0;Q<w.length;Q++){let ot=M[Q],et=w[Q];ot!==null&&et!==void 0&&et.update(ot,Y,c||a)}j&&j(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),d=null}let G=new H0;G.setAnimationLoop(lt),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}},R_=new qt,J0=new Qt;J0.set(-1,0,0,0,1,0,0,0,1);function C_(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Cu(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,b,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),d(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,y,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===gn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===gn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(J0),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=b*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P_(i,t,e,n){let s={},r={};function a(y,b){let _=b.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(d(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let b=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,v=_.length;M<v;M++){let S=_[M];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)u(S[P],M,P,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,b,_,w){if(m(y,b,_,w)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],I=x(R,!0);h(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function m(y,b,_,w){let M=y.value,v=b+"_"+_;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let S=w[v],P=!1;for(let R=0;R<M.length;R++)p(M[R],S,R)===!0&&(P=!0);return P}return p(M,w,v)}function p(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let w=b[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let b=y.uniforms,_=0,w=16;for(let v=0,S=b.length;v<S;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,I=P.length;R<I;R++){let U=P[R],z=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(b[v])||Array.isArray(U.value),H=_;for(let A=0,V=z.length;A<V;A++){let N=z[A],X=x(N,D),j=_%w,lt=j%X.boundary,G=j+lt;_+=lt,G!==0&&w-G<X.storage&&(_+=w-G),A===0&&(H=_),_+=X.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((_-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let M=_%w;return M>0&&(_+=w-M),y.__size=_,y.__cache={},this}function x(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function L_(){return Ui===null&&(Ui=new Ar(I_,16,16,_s,xn),Ui.name="DFG_LUT",Ui.minFilter=pn,Ui.magFilter=pn,Ui.wrapS=Un,Ui.wrapT=Un,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Ec=class{constructor(t={}){let{canvas:e=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Pn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,g=new Set([ql,Xl,Wl]),f=new Set([Pn,Ti,Nr,Ys,Hl,Gl]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,M=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,z=null,D=null,H=null;this._outputColorSpace=qe;let J=0,A=0,V=null,N=-1,X=null,j=new we,lt=new we,G=null,k=new kt(0),Y=0,Q=e.width,ot=e.height,et=1,pt=null,ie=null,Dt=new we(0,0,Q,ot),re=new we(0,0,Q,ot),he=!1,rt=new ps,xt=new cl,mt=!1,Pt=!1,Tt=new qt,ne=new L,Ot=new we,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Se(){return V===null?et:1}let B=n;function tn(T,O){return e.getContext(T,O)}let ue,Ue,St,je,Gt,Jt,C,E,q,dt,at,yt,wt,nt,it,_t,F,st,tt,bt,gt,vt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let O="webgl2";if(B=tn(O,T),B===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Kt("WebGLRenderer: "+T.message),T}function le(){ue=new Vy(B),ue.init(),gt=new E_(B,ue),Ue=new Ly(B,ue,t,gt),St=new S_(B,ue),Ue.reversedDepthBuffer&&m&&St.buffers.depth.setReversed(!0),z=B.createFramebuffer(),D=B.createFramebuffer(),H=B.createFramebuffer(),je=new qy(B),Gt=new c_,Jt=new w_(B,ue,St,Gt,Ue,gt,je),C=new Gy(R),E=new Yg(B),vt=new Py(B,E),q=new Wy(B,E,je,vt),dt=new Yy(B,q,E,vt,je),st=new $y(B,Ue,Jt),it=new Dy(Gt),at=new l_(R,C,ue,Ue,vt,it),yt=new C_(R,Gt),wt=new u_,nt=new x_(ue),F=new Cy(R,C,St,dt,d,l),_t=new M_(R,dt,Ue),Bt=new P_(B,je,Ue,St),tt=new Iy(B,ue,je),bt=new Xy(B,ue,je),je.programs=at.programs,R.capabilities=Ue,R.extensions=ue,R.properties=Gt,R.renderLists=wt,R.shadowMap=_t,R.state=St,R.info=je}x!==Pn&&(P=new Ky(x,e.width,e.height,o,s,r));let ft=new $u(R,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(T){T!==void 0&&(et=T,this.setSize(Q,ot,!1))},this.getSize=function(T){return T.set(Q,ot)},this.setSize=function(T,O,K=!0){if(ft.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ot=O,e.width=Math.floor(T*et),e.height=Math.floor(O*et),K===!0&&(e.style.width=T+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Q*et,ot*et).floor()},this.setDrawingBufferSize=function(T,O,K){Q=T,ot=O,et=K,e.width=Math.floor(T*K),e.height=Math.floor(O*K),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Pn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Dt)},this.setViewport=function(T,O,K,W){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,O,K,W),St.viewport(j.copy(Dt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,O,K,W){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,O,K,W),St.scissor(lt.copy(re).multiplyScalar(Se()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){St.setScissorTest(he=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,K=!0){let W=0;if(T){let $=!1;if(V!==null){let Et=V.texture.format;$=g.has(Et)}if($){let Et=V.texture.type,Lt=f.has(Et),Mt=F.getClearColor(),Ct=F.getClearAlpha(),Ft=Mt.r,ee=Mt.g,ge=Mt.b;Lt?(y[0]=Ft,y[1]=ee,y[2]=ge,y[3]=Ct,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=Ft,b[1]=ee,b[2]=ge,b[3]=Ct,B.clearBufferiv(B.COLOR,0,b))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),F.dispose(),wt.dispose(),nt.dispose(),Jt.dispose(),Gt.dispose(),C.dispose(),dt.dispose(),q.dispose(),vt.dispose(),Bt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Fd),ft.removeEventListener("sessionend",kd),As.stop()};function Ht(T){T.preventDefault(),Tu("WebGLRenderer: Context Lost."),I=!0}function ae(){Tu("WebGLRenderer: Context Restored."),I=!1;let T=je.autoReset,O=_t.enabled,K=_t.autoUpdate,W=_t.needsUpdate,$=_t.type;le(),je.autoReset=T,_t.enabled=O,_t.autoUpdate=K,_t.needsUpdate=W,_t.type=$}function At(T){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ie(T){let O=T.target;O.removeEventListener("dispose",Ie),hn(O)}function hn(T){rs(T),Gt.remove(T)}function rs(T){let O=Gt.get(T).programs;O!==void 0&&(O.forEach(function(K){at.releaseProgram(K)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,K,W,$,Et){O===null&&(O=fe);let Lt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Mt=Tm(T,O,K,W,$);St.setMaterial(W,Lt);let Ct=K.index,Ft=1;if(W.wireframe===!0){if(Ct=q.getWireframeAttribute(K),Ct===void 0)return;Ft=2}let ee=K.drawRange,ge=K.attributes.position,Nt=ee.start*Ft,xe=(ee.start+ee.count)*Ft;Et!==null&&(Nt=Math.max(Nt,Et.start*Ft),xe=Math.min(xe,(Et.start+Et.count)*Ft)),Ct!==null?(Nt=Math.max(Nt,0),xe=Math.min(xe,Ct.count)):ge!=null&&(Nt=Math.max(Nt,0),xe=Math.min(xe,ge.count));let en=xe-Nt;if(en<0||en===1/0)return;vt.setup($,W,Mt,K,Ct);let Oe,Fe=tt;if(Ct!==null&&(Oe=E.get(Ct),Fe=bt,Fe.setIndex(Oe)),$.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*Se()),Fe.setMode(B.LINES)):Fe.setMode(B.TRIANGLES);else if($.isLine){let wn=W.linewidth;wn===void 0&&(wn=1),St.setLineWidth(wn*Se()),$.isLineSegments?Fe.setMode(B.LINES):$.isLineLoop?Fe.setMode(B.LINE_LOOP):Fe.setMode(B.LINE_STRIP)}else $.isPoints?Fe.setMode(B.POINTS):$.isSprite&&Fe.setMode(B.TRIANGLES);if($.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Fe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let wn=$._multiDrawStarts,Ut=$._multiDrawCounts,Nn=$._multiDrawCount,Ee=Ct?E.get(Ct).bytesPerElement:1,Rs=Gt.get(W).currentProgram.getUniforms();for(let En=0;En<Nn;En++)Rs.setValue(B,"_gl_DrawID",En),Fe.render(wn[En]/Ee,Ut[En])}else if($.isInstancedMesh)Fe.renderInstances(Nt,en,$.count);else if(K.isInstancedBufferGeometry){let wn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ut=Math.min(K.instanceCount,wn);Fe.renderInstances(Nt,en,Ut)}else Fe.render(Nt,en)};function Ud(T,O,K,W){U!==null&&T.isNodeMaterial&&U.setObject(W,T),mt===!0&&it.setState(T,K,!1),T.transparent===!0&&T.side===Mn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Yr(T,O,W),T.side=ys,T.needsUpdate=!0,Yr(T,O,W),T.side=Mn):Yr(T,O,W)}this.compile=function(T,O,K=null){K===null&&(K=T),U!==null&&U.renderStart(T,O,K),M=nt.get(K),M.init(O),S.push(M),K.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),T!==K&&T.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Pt),mt===!0&&it.setGlobalState(this.clippingPlanes,O),U!==null&&_t.render(M.state.shadowsArray,K,O);let W=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Et=$.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){let Mt=Et[Lt];Ud(Mt,K,O,$),W.add(Mt)}else Ud(Et,K,O,$),W.add(Et)}),M=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(T,O,K=null){let W=this.compile(T,O,K);return new Promise($=>{function Et(){if(W.forEach(function(Lt){let Ct=Gt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Lt)}),W.size===0){$(T);return}setTimeout(Et,10)}ue.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let mh=null;function wm(T){mh&&mh(T)}function Fd(){As.stop()}function kd(){As.start()}let As=new H0;As.setAnimationLoop(wm),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(T){mh=T,ft.setAnimationLoop(T),T===null?As.stop():As.start()},ft.addEventListener("sessionstart",Fd),ft.addEventListener("sessionend",kd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,O);let K=ft.enabled===!0&&ft.isPresenting===!0,W=P!==null&&(V===null||K)&&P.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,V),M=nt.get(T,S.length),M.init(O),M.state.textureUnits=Jt.getTextureUnits(),S.push(M),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?xt.setFromArrayCamera(O):rt.setFromProjectionMatrix(Tt,hi,O.reversedDepth),Pt=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Pt),w=wt.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&gh(Lt,O,-1/0,R.sortObjects)}gh(T,O,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(pt,ie),me=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,me&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&it.beginShadows();let $=M.state.shadowsArray;if(_t.render($,T,O),mt===!0&&it.endShadows(),(W&&P.hasRenderPass())===!1){let Lt=w.opaque,Mt=w.transmissive;if(M.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(Mt.length>0)for(let Ft=0,ee=Ct.length;Ft<ee;Ft++){let ge=Ct[Ft];Bd(Lt,Mt,T,ge)}me&&F.render(T);for(let Ft=0,ee=Ct.length;Ft<ee;Ft++){let ge=Ct[Ft];Od(w,T,ge,ge.viewport)}}else Mt.length>0&&Bd(Lt,Mt,T,O),me&&F.render(T),Od(w,T,O)}V!==null&&A===0&&(Jt.updateMultisampleRenderTarget(V),Jt.updateRenderTargetMipmap(V)),W&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),vt.resetDefaultState(),N=-1,X=null,S.pop(),S.length>0?(M=S[S.length-1],Jt.setTextureUnits(M.state.textureUnits),mt===!0&&it.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,U!==null&&U.renderEnd()};function gh(T,O,K,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Lt=O.isArrayCamera?xt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){W&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);let Mt=dt.update(T),Ct=T.material;Ct.visible&&w.push(T,Mt,Ct,K,Ot.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=O.isArrayCamera?xt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let Mt=dt.update(T),Ct=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ot.copy(Mt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ct)){let Ft=Mt.groups;for(let ee=0,ge=Ft.length;ee<ge;ee++){let Nt=Ft[ee],xe=Ct[Nt.materialIndex];xe&&xe.visible&&w.push(T,Mt,xe,K,Ot.z,Nt,O)}}else Ct.visible&&w.push(T,Mt,Ct,K,Ot.z,null,O)}}}let Et=T.children;for(let Lt=0,Mt=Et.length;Lt<Mt;Lt++)gh(Et[Lt],O,K,W)}function Od(T,O,K,W){let{opaque:$,transmissive:Et,transparent:Lt}=T;M.setupLightsView(K),mt===!0&&it.setGlobalState(R.clippingPlanes,K),W&&St.viewport(j.copy(W)),$.length>0&&_o($,O,K),Et.length>0&&_o(Et,O,K),Lt.length>0&&_o(Lt,O,K),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Bd(T,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Nt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ve(1,1,{generateMipmaps:!0,type:Nt?xn:Pn,minFilter:di,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Et=M.state.transmissionRenderTarget[W.id],Lt=W.viewport||j;Et.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(k),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),me&&F.render(K);let ee=R.toneMapping;R.toneMapping=Ni;let ge=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),mt===!0&&it.setGlobalState(R.clippingPlanes,W),_o(T,K,W),Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let xe=0,en=O.length;xe<en;xe++){let Oe=O[xe],{object:Fe,geometry:wn,material:Ut,group:Nn}=Oe;if(Ut.side===Mn&&Fe.layers.test(W.layers)){let Ee=Ut.side;Ut.side=gn,Ut.needsUpdate=!0,zd(Fe,K,W,wn,Ut,Nn),Ut.side=Ee,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et))}R.setRenderTarget(Mt,Ct,Ft),R.setClearColor(k,Y),ge!==void 0&&(W.viewport=ge),R.toneMapping=ee}function _o(T,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let $=0,Et=T.length;$<Et;$++){let Lt=T[$],{object:Mt,geometry:Ct,group:Ft}=Lt,ee=Lt.material;ee.allowOverride===!0&&W!==null&&(ee=W),Mt.layers.test(K.layers)&&zd(Mt,O,K,Ct,ee,Ft)}}function zd(T,O,K,W,$,Et){U!==null&&$.isNodeMaterial&&U.setObject(T,$),T.onBeforeRender(R,O,K,W,$,Et),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,O,K,W,T,Et),$.transparent===!0&&$.side===Mn&&$.forceSinglePass===!1?($.side=gn,$.needsUpdate=!0,R.renderBufferDirect(K,O,W,$,T,Et),$.side=ys,$.needsUpdate=!0,R.renderBufferDirect(K,O,W,$,T,Et),$.side=Mn):R.renderBufferDirect(K,O,W,$,T,Et),T.onAfterRender(R,O,K,W,$,Et)}function Hd(T){let O=0;for(let K of T)K.texture!==null&&O++;return O}function Yr(T,O,K){O.isScene!==!0&&(O=fe);let W=Gt.get(T),$=M.state.lights,Et=M.state.shadowsArray,Lt=$.state.version,Mt=at.getParameters(T,$.state,Et,O,K,M.state.lightProbeGridArray),Ct=at.getProgramCacheKey(Mt),Ft=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=C.get(T.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Ie),Ft=new Map,W.programs=Ft,W.programVariants=new Map);let ge=Ft.get(Ct);if(ge!==void 0){if(W.currentProgram===ge&&W.lightsStateVersion===Lt)return Vd(T,Mt),ge}else Mt.uniforms=at.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,K,Mt),T.onBeforeCompile(Mt,R),ge=at.acquireProgram(Mt,Ct),Ft.set(Ct,ge),W.uniforms=Mt.uniforms;let Nt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=it.uniform),Vd(T,Mt),W.needsLights=Rm(T),W.lightsStateVersion=Lt,W.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.lightProbe.value=$.state.probe,Nt.sunLights.value=$.state.sun,Nt.sunLightShadows.value=$.state.sunShadow,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.sunShadowMatrix.value=$.state.sunShadowMatrix,Nt.sunShadowCascade.value=$.state.sunShadowCascade,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=Hd(M.state.lightProbeGridArray),W.currentProgram=ge,W.uniformsList=null,ge}function Em(T,O,K,W,$){let Et=Gt.get(T),Lt=Et.currentProgram.id+","+W+","+$,Mt=Et.programVariants.get(Lt);return Mt===void 0?(Mt=Yr(T,O,K),Et.programVariants.set(Lt,Mt)):(Et.currentProgram=Mt,Et.uniformsList=null,Et.outputColorSpace=W,Et.toneMapping=$),Mt}function Gd(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Vd(T,O){let K=Gt.get(T);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Tm(T,O,K,W,$){O.isScene!==!0&&(O=fe),Jt.resetTextureUnits();let Et=O.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Mt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ye.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ft=C.get(W.envMap||Lt,Ct),ee=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ge=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!K.morphAttributes.position,xe=!!K.morphAttributes.normal,en=!!K.morphAttributes.color,Oe=Ni;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wn=Fe!==void 0?Fe.length:0,Ut=Gt.get(W),Nn=M.state.lights;if(mt===!0&&(Pt===!0||T!==X)){let Xe=T===X&&W.id===N;it.setState(W,T,Xe)}let Ee=!1,Rs=!1;W.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Nn.state.version||$.isBatchedMesh&&Ut.batching===!1||!$.isBatchedMesh&&Ut.batching===!0||$.isBatchedMesh&&Ut.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ut.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ut.instancing===!1||!$.isInstancedMesh&&Ut.instancing===!0||$.isSkinnedMesh&&Ut.skinning===!1||!$.isSkinnedMesh&&Ut.skinning===!0||$.isInstancedMesh&&Ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ut.instancingMorph===!1&&$.morphTexture!==null||Ut.envMap!==Ft||W.fog===!0&&Ut.fog!==Et||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==ee||Ut.vertexTangents!==ge||Ut.morphTargets!==Nt||Ut.morphNormals!==xe||Ut.morphColors!==en||Ut.morphTargetsCount!==wn||Ut.numLightProbeGrids!==Hd(M.state.lightProbeGridArray)?Ee=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Oe)&&(Rs=!0):(Ee=!0,Ut.__version=W.version);let En=Ut.currentProgram;(Ee===!0||Rs===!0)&&(En=Rs===!0?Em(W,O,$,Mt,Oe):Yr(W,O,$),U&&W.isNodeMaterial&&U.onUpdateProgram(W,En,Ut));let bo=!1,as=!1,Cs=!1,Me=En.getUniforms(),vn=Ut.uniforms;if(St.useProgram(En.program)&&(bo=!0,as=!0,Cs=!0),W.id!==N&&(N=W.id,as=!0),bo||X!==T){St.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",T.projectionMatrix),Me.setValue(B,"viewMatrix",T.matrixWorldInverse);let un=Me.map.cameraPosition;un!==void 0&&un.setValue(B,ne.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,as=!0,Cs=!0)}if(Ut.needsLights&&(Nn.state.sunShadowMap.length>0&&Me.setValue(B,"sunShadowMap",Nn.state.sunShadowMap,Jt),Nn.state.directionalShadowMap.length>0&&Me.setValue(B,"directionalShadowMap",Nn.state.directionalShadowMap,Jt),Nn.state.spotShadowMap.length>0&&Me.setValue(B,"spotShadowMap",Nn.state.spotShadowMap,Jt),Nn.state.pointShadowMap.length>0&&Me.setValue(B,"pointShadowMap",Nn.state.pointShadowMap,Jt)),$.isSkinnedMesh){Me.setOptional(B,$,"bindMatrix"),Me.setOptional(B,$,"bindMatrixInverse");let Xe=$.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(B,"boneTexture",Xe.boneTexture,Jt))}$.isBatchedMesh&&(Me.setOptional(B,$,"batchingTexture"),Me.setValue(B,"batchingTexture",$._matricesTexture,Jt),Me.setOptional(B,$,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",$._indirectTexture,Jt),Me.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",$._colorsTexture,Jt));let xi=K.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&st.update($,K,En),(as||Ut.receiveShadow!==$.receiveShadow)&&(Ut.receiveShadow=$.receiveShadow,Me.setValue(B,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=L_()),as){if(Me.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&Am(vn,Cs),Et&&W.fog===!0&&yt.refreshFogUniforms(vn,Et),yt.refreshMaterialUniforms(vn,W,et,ot,M.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Xe=_,un=0;for(let Hi of M.state.lightProbeGridArray)Hi.texture!==null&&(Xe.textures[un]=Hi.texture,Xe.min[un]=Hi.boundingBox.min,Xe.max[un]=Hi.boundingBox.max,Xe.resolution[un]=Hi.resolution,un++);for(let Hi in Xe)Xe[Hi].length=un;vn.probesSH.value=Xe.textures,vn.probesMin.value=Xe.min,vn.probesMax.value=Xe.max,vn.probesResolution.value=Xe.resolution}Ur.upload(B,Gd(Ut),vn,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ur.upload(B,Gd(Ut),vn,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(B,"center",$.center),Me.setValue(B,"modelViewMatrix",$.modelViewMatrix),Me.setValue(B,"normalMatrix",$.normalMatrix),Me.setValue(B,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let Xe=W.uniformsGroups;for(let un=0,Hi=Xe.length;un<Hi;un++){let Xd=Xe[un];Bt.update(Xd,En),Bt.bind(Xd,En)}}return En}function Am(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Rm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,O,K){let W=Gt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=O,Gt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let K=Gt.get(T);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,K=0){V=T,J=O,A=K;let W=null,$=!1,Et=!1;if(T){let Mt=Gt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),j.copy(T.viewport),lt.copy(T.scissor),G=T.scissorTest,St.viewport(j),St.scissor(lt),St.setScissorTest(G),N=-1;return}else if(Mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Jt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);let Ft=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?W=Ft[O][K]:W=Ft[O],$=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?W=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?W=Ft[K]:W=Ft,j.copy(T.viewport),lt.copy(T.scissor),G=T.scissorTest}else j.copy(Dt).multiplyScalar(et).floor(),lt.copy(re).multiplyScalar(et).floor(),G=he;if(K!==0&&(W=z),St.bindFramebuffer(B.FRAMEBUFFER,W)&&St.drawBuffers(T,W),St.viewport(j),St.scissor(lt),St.setScissorTest(G),$){let Mt=Gt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,K)}else if(Et){let Mt=O;for(let Ct=0;Ct<T.textures.length;Ct++){let Ft=Gt.get(T.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,Ft.__webglTexture,K,Mt)}}else if(T!==null&&K!==0){let Mt=Gt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,K)}N=-1};function Wd(T){let O=Gt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ue.textureFormatReadable(T.format),O.__typeReadable=Ue.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,K,W,$,Et,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){St.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let Ft=T.textures[Mt],ee=Ft.format,ge=Ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Nt=Wd(Ft);if(Nt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&K>=0&&K<=T.height-$&&B.readPixels(O,K,W,$,gt.convert(ee),gt.convert(ge),Et)}finally{let Ft=V!==null?Gt.get(V).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,O,K,W,$,Et,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=T.width-W&&K>=0&&K<=T.height-$){St.bindFramebuffer(B.FRAMEBUFFER,Ct);let Ft=T.textures[Mt],ee=Ft.format,ge=Ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Nt=Wd(Ft);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(O,K,W,$,gt.convert(ee),gt.convert(ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let en=V!==null?Gt.get(V).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,en);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await c0(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(xe),B.deleteSync(Oe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,K=0){let W=Math.pow(2,-K),$=Math.floor(T.image.width*W),Et=Math.floor(T.image.height*W),Lt=O!==null?O.x:0,Mt=O!==null?O.y:0;Jt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Lt,Mt,$,Et),St.unbindTexture()},this.copyTextureToTexture=function(T,O,K=null,W=null,$=0,Et=0){let Lt,Mt,Ct,Ft,ee,ge,Nt,xe,en,Oe=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(K!==null)Lt=K.max.x-K.min.x,Mt=K.max.y-K.min.y,Ct=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,ee=K.min.y,ge=K.isBox3?K.min.z:0;else{let Me=Math.pow(2,-$);Lt=Math.floor(Oe.width*Me),Mt=Math.floor(Oe.height*Me),T.isDataArrayTexture?Ct=Oe.depth:T.isData3DTexture?Ct=Math.floor(Oe.depth*Me):Ct=1,Ft=0,ee=0,ge=0}W!==null?(Nt=W.x,xe=W.y,en=W.z):(Nt=0,xe=0,en=0);let Fe=gt.convert(O.format),wn=gt.convert(O.type),Ut;O.isData3DTexture?(Jt.setTexture3D(O,0),Ut=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Ut=B.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Ut=B.TEXTURE_2D),St.activeTexture(B.TEXTURE0),St.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),St.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),St.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Nn=St.getParameter(B.UNPACK_ROW_LENGTH),Ee=St.getParameter(B.UNPACK_IMAGE_HEIGHT),Rs=St.getParameter(B.UNPACK_SKIP_PIXELS),En=St.getParameter(B.UNPACK_SKIP_ROWS),bo=St.getParameter(B.UNPACK_SKIP_IMAGES);St.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),St.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),St.pixelStorei(B.UNPACK_SKIP_ROWS,ee),St.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let as=T.isDataArrayTexture||T.isData3DTexture,Cs=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Me=Gt.get(T),vn=Gt.get(O),xi=Gt.get(Me.__renderTarget),Xe=Gt.get(vn.__renderTarget);St.bindFramebuffer(B.READ_FRAMEBUFFER,xi.__webglFramebuffer),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let un=0;un<Ct;un++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,$,ge+un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,Et,en+un)),B.blitFramebuffer(Ft,ee,Ft+Lt,ee+Mt,Nt,xe,Nt+Lt,xe+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Gt.has(T)){let Me=Gt.get(T),vn=Gt.get(O);St.bindFramebuffer(B.READ_FRAMEBUFFER,D),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let xi=0;xi<Ct;xi++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,$,ge+xi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,$),Cs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vn.__webglTexture,Et,en+xi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vn.__webglTexture,Et),$!==0?B.blitFramebuffer(Ft,ee,Ft+Lt,ee+Mt,Nt,xe,Nt+Lt,xe+Mt,B.COLOR_BUFFER_BIT,B.NEAREST):Cs?B.copyTexSubImage3D(Ut,Et,Nt,xe,en+xi,Ft,ee,Lt,Mt):B.copyTexSubImage2D(Ut,Et,Nt,xe,Ft,ee,Lt,Mt);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ut,Et,Nt,xe,en,Lt,Mt,Ct,Fe,wn,Oe.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,Et,Nt,xe,en,Lt,Mt,Ct,Fe,Oe.data):B.texSubImage3D(Ut,Et,Nt,xe,en,Lt,Mt,Ct,Fe,wn,Oe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Nt,xe,Lt,Mt,Fe,wn,Oe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Nt,xe,Oe.width,Oe.height,Fe,Oe.data):B.texSubImage2D(B.TEXTURE_2D,Et,Nt,xe,Lt,Mt,Fe,wn,Oe);St.pixelStorei(B.UNPACK_ROW_LENGTH,Nn),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee),St.pixelStorei(B.UNPACK_SKIP_PIXELS,Rs),St.pixelStorei(B.UNPACK_SKIP_ROWS,En),St.pixelStorei(B.UNPACK_SKIP_IMAGES,bo),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ut),St.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){J=0,A=0,V=null,St.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ri=new Set,_e={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},$n=new Set,Yu=null,j0=()=>{};function Q0(i){j0=i}function tp(i){Yu=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ri.has(t.code)||$n.add(t.code),ri.add(t.code),j0(t))}),addEventListener("keyup",t=>ri.delete(t.code)),addEventListener("blur",()=>{ri.clear(),_e.down=_e.right=!1}),addEventListener("mousemove",t=>{_e.locked&&(_e.dx+=t.movementX,_e.dy+=t.movementY)}),addEventListener("mousedown",t=>{_e.locked&&(t.button===0&&(_e.down=!0,_e.pressed=!0),t.button===2&&(_e.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(_e.down=!1),t.button===2&&(_e.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{_e.locked=document.pointerLockElement===Yu,_e.locked||(_e.down=_e.right=!1)})}function Zu(){try{let i=Yu.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function Ku(){document.pointerLockElement&&document.exitPointerLock()}function ep(){_e.dx=_e.dy=0,_e.pressed=!1,$n.clear()}var ji=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Zt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u5B50\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0},a556:{name:"5.56 \u5B50\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1},a12:{name:"12 \u53F7\u9730\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0},a762:{name:"7.62 \u5B50\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40,cut:.3}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70,cut:.5}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100,cut:.62}},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},bs={solstice:{id:"solstice",name:"\u81F3\u65E5\u9152\u5E97 \xB7 47F \u7A7A\u4E2D\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},On={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},np={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},Ya={body:.1,head:.16,pause:.08},ip=6,Za={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,bag2:2}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},sp={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},rp={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",loot:{a9:30,band:16,medkit:10,cash:10,watch:2},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",loot:{a556:30,medkit:14,ssd:8,goldbar:2,stim:6},color:5906196}},ap=["p9","vesper","breaker","halcyon","marrow","a9","a12","a556","a762","vest1","vest2","vest3","bag1","bag2","bag3","band","medkit","stim"],Ka=1,op=900,lp=[2,2],cp=[4,1];var D_=Date.now()%1e6,N_=()=>"i"+(D_++).toString(36);function cn(i,t={}){let e=Zt[i];if(!e)throw new Error("unknown item "+i);let n={id:N_(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mag=On[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur),Object.assign(n,t)}var De=i=>Zt[i.key],Qi=i=>i.rot?De(i).h:De(i).w,Js=i=>i.rot?De(i).w:De(i).h;function Ri(i){let t=De(i),e=t.value;return t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),Math.round(e)}function ki(i,t){return{w:i,h:t,items:[]}}function Ja(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let a of i.items){if(a.item===r)continue;let o=Qi(a.item),l=Js(a.item);if(n<a.x+o&&n+t>a.x&&s<a.y+l&&s+e>a.y)return!1}return!0}function ja(i,t,e,n){i.items.push({item:t,x:e,y:n})}function ai(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function hp(i,t){return i.items.find(e=>e.item===t)}function U_(i,t){for(let e of[t.rot,!t.rot]){let n=De(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Ja(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}function Le(i,t){let e=De(t);if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let a=Math.min(r,t.qty);if(s.item.qty+=a,t.qty-=a,t.qty<=0)return!0}let n=U_(i,t);return n?(t.rot=n.rot,ja(i,t,n.x,n.y),!0):!1}function Ci(i){return i.items.reduce((t,e)=>t+Ri(e.item),0)}function Rc(i,t){let e=0;for(let n of i)for(let s of n.items){let r=De(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function up(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){let a=De(r.item);if(a.type!=="ammo"||a.caliber!==t)continue;let o=Math.min(e-n,r.item.qty);if(r.item.qty-=o,n+=o,r.item.qty<=0&&ai(s,r.item),n>=e)return n}return n}function dp(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function fp(i,t=Math.random,e=0){let n=Za[i],s=ki(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let a=0;a<r;a++){let o=dp(n.table,t),l=cn(o);Zt[o].stack&&(l.qty=Math.max(1,Math.round(Zt[o].stack*(.25+t()*.5)))),Zt[o].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Zt[o].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),Le(s,l)}return s}function pp(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=dp(i,e),a=cn(r);Zt[r].stack&&(a.qty=Math.max(1,Math.round(Zt[r].stack*(.2+e()*.5)))),n.push(a)}return n}var mp="gh-extract-save-v1",F_=10,Ju=30;function ju(){return{primary:null,sidearm:null,armor:null,backpack:null,pockets:ki(...cp),secure:ki(...lp)}}function Sn(i){return i?(i.grid||(i.grid=ki(...Zt[i.key].grid)),i.grid):null}function k_(){let i={money:25e3,stash:ki(F_,Ju),loadout:ju(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=cn("p9"),i.loadout.backpack=cn("bag1");let t=cn("a9");t.qty=45,Le(i.loadout.pockets,t),Le(i.loadout.pockets,cn("band")),Le(i.stash,cn("vesper"));let e=cn("a9");return Le(i.stash,e),Le(i.stash,cn("medkit")),i}var js=null;function gp(){try{let i=localStorage.getItem(mp);if(i)return js=JSON.parse(i),O_(js),js}catch{}return js||(js=k_()),js}function Ms(i){js=i;try{localStorage.setItem(mp,JSON.stringify(i))}catch{}}function O_(i){let t=e=>{e&&(e.items=e.items.filter(n=>Zt[n.item.key]))};t(i.stash),t(i.loadout.pockets),t(i.loadout.secure);for(let e of["primary","sidearm","armor","backpack"])i.loadout[e]&&!Zt[i.loadout[e].key]&&(i.loadout[e]=null);i.loadout.backpack&&t(Sn(i.loadout.backpack)),i.stash.h<Ju&&(i.stash.h=Ju)}function xp(i){let t=i.loadout;t.sidearm||(t.sidearm=cn("p9"));let e=cn("a9");e.qty=30,Le(t.pockets,e),Le(t.pockets,cn("band"))}function B_(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Qu={lobby:{name:"\u7A7A\u4E2D\u5927\u5802",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function Cc(i,t="solstice"){let e=t==="matrix",n=B_(i),s=(A,V)=>A+Math.floor(n()*(V-A+1)),r=new Uint8Array(2116).fill(1),a=(A,V)=>A<0||V<0||A>=46||V>=46?1:r[V*46+A],o=(A,V,N)=>{A>0&&V>0&&A<45&&V<45&&(r[V*46+A]=N)},l=new Uint32Array(2116).fill(e?1713190:8006434),c=new Uint8Array(2116).fill(e?2:0),u=[];(function A(V,N,X,j,lt){let G=X>=14,k=j>=14;if(lt>4||!G&&!k||lt>2&&n()<.18){u.push({x:V,y:N,w:X,h:j});return}if(G&&(!k||X>j?!0:n()<.5)){let Q=s(6,X-7);A(V,N,Q,j,lt+1),A(V+Q,N,X-Q,j,lt+1)}else{let Q=s(6,j-7);A(V,N,X,Q,lt+1),A(V,N+Q,X,j-Q,lt+1)}})(1,1,44,44,0);let h=u.map((A,V)=>{let N=Math.max(4,A.w-s(2,3)),X=Math.max(4,A.h-s(2,3)),j=A.x+1+Math.floor(n()*Math.max(1,A.w-N-1)),lt=A.y+1+Math.floor(n()*Math.max(1,A.h-X-1));return{id:V,x:j,y:lt,w:N,h:X,cx:j+N/2,cy:lt+X/2}});for(let A of h)for(let V=A.y;V<A.y+A.h;V++)for(let N=A.x;N<A.x+A.w;N++)o(N,V,0);let m=(A,V)=>{let N=Math.floor(A.cx),X=Math.floor(A.cy),j=Math.floor(V.cx),lt=Math.floor(V.cy),G=n()<.5,k=(Y,Q)=>{for(let ot=0;ot<2;ot++)for(let et=0;et<2;et++)a(Y+et,Q+ot)===1&&(o(Y+et,Q+ot,0),l[(Q+ot)*46+Y+et]=e?1713190:8006434,c[(Q+ot)*46+Y+et]=e?2:0)};if(G){for(;N!==j;)k(N,X),N+=Math.sign(j-N);for(;X!==lt;)k(N,X),X+=Math.sign(lt-X)}else{for(;X!==lt;)k(N,X),X+=Math.sign(lt-X);for(;N!==j;)k(N,X),N+=Math.sign(j-N)}k(N,X)},p=[...h].sort((A,V)=>A.cx+A.cy*.7-(V.cx+V.cy*.7));for(let A=1;A<p.length;A++)m(p[A-1],p[A]);for(let A=0;A<3;A++){let V=h[s(0,h.length-1)],N=h[s(0,h.length-1)];V!==N&&m(V,N)}let d=[...h].sort((A,V)=>V.w*V.h-A.w*A.h);d[0].type=e?"dome":"lobby";let x=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],g=d.slice(1);g.sort((A,V)=>A.w*A.h-V.w*V.h),g[0].type="vault";for(let A of g.slice(1))A.type=x.length>1&&n()<.7?x.splice(s(0,x.length-2),1)[0]:e?"bridge":"room";let f={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let A of h){A.type||(A.type=e?"bridge":"room"),A.type==="vault"&&A!==g[0]&&(A.type=e?"server":"room"),A.name=e&&f[A.type]||Qu[A.type].name;for(let V=A.y;V<A.y+A.h;V++)for(let N=A.x;N<A.x+A.w;N++)l[V*46+N]=Qu[A.type].floor,c[V*46+N]=Qu[A.type].hard??(e?2:0)}let y=[],b=[],_=A=>{let V=[];for(let N=A.y;N<A.y+A.h;N++)for(let X=A.x;X<A.x+A.w;X++){if(a(X,N)!==0)continue;let j=a(X,N-1)===1,lt=a(X,N+1)===1,G=a(X-1,N)===1,k=a(X+1,N)===1;if(!(j||lt||G||k))continue;let Y=!1;for(let Q=-1;Q<=1;Q++)for(let ot=-1;ot<=1;ot++){let et=X+ot,pt=N+Q;(et<A.x||pt<A.y||et>=A.x+A.w||pt>=A.y+A.h)&&a(et,pt)===0&&(Y=!0)}Y||V.push({x:X,y:N,face:j?0:lt?2:G?3:1})}return V},w=A=>A.length?A.splice(s(0,A.length-1),1)[0]:null,M=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},v=e?{dome:["pillar","plinth","bench","serverbank"],server:["serverbank","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["desk","serverbank","locker"],gallery:["plinth","plinth","bench"],office:["desk","serverbank"],security:["desk","locker"],vault:["pillar","plinth","serverbank"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]};for(let A of h){let V=_(A),N=Math.min(M[A.type].length,1+Math.floor(A.w*A.h/22));for(let j=0;j<N;j++){let lt=w(V);if(!lt)break;o(lt.x,lt.y,3),b.push({x:lt.x,y:lt.y,face:lt.face,kind:M[A.type][j%M[A.type].length],room:A.id})}let X=Math.floor(A.w*A.h/16);for(let j=0;j<X;j++){let lt=v[A.type][s(0,v[A.type].length-1)],G=lt==="pillar"||lt==="shelf"||lt==="locker"||lt==="serverbank",k;if(lt==="pillar"||lt==="plinth"||lt==="table"||lt==="sofa"||lt==="stool"||lt==="planter"){let Y=s(A.x+1,A.x+A.w-2),Q=s(A.y+1,A.y+A.h-2);if(a(Y,Q)!==0)continue;k={x:Y,y:Q,face:s(0,3)}}else k=w(V);k&&(o(k.x,k.y,G?2:3),y.push({x:k.x,y:k.y,face:k.face,kind:lt,tall:G}))}}z_(r,y,b,a);let S=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u897F\u4FA7\u6D88\u9632\u68AF","\u8D27\u8FD0\u7535\u68AF","\u5C4B\u9876\u76F4\u5347\u673A\u576A","\u540E\u53A8\u5783\u573E\u901A\u9053","\u89C2\u666F\u53F0\u7EF3\u964D\u70B9"],P=[];for(let A=1;A<45;A++)for(let V=1;V<45;V++)a(V,A)===0&&P.push({x:V,y:A});let R=A=>Math.min(A.x,A.y,45-A.x,45-A.y),I=P.filter(A=>R(A)<7&&a(A.x+1,A.y)===0&&a(A.x,A.y+1)===0&&a(A.x+1,A.y+1)===0),U=[];for(let A=0;A<4&&I.length;A++){let V=null,N=-1;for(let X=0;X<60;X++){let j=I[s(0,I.length-1)],lt=99;for(let G of U)lt=Math.min(lt,Math.hypot(G.x-j.x,G.y-j.y));lt>N&&(N=lt,V=j)}U.push({x:V.x+1,y:V.y+1,name:S[A],active:!0})}let z=[...U].sort(()=>n()-.5).slice(0,Math.max(0,U.length-2));for(let A of z)A.active=!1;let D=U.filter(A=>A.active),H=null,J=-1;for(let A=0;A<200;A++){let V=P[s(0,P.length-1)],N=99;for(let X of D)N=Math.min(N,Math.hypot(X.x-V.x,X.y-V.y));N>J&&a(V.x,V.y)===0&&(J=N,H=V)}return{seed:i,theme:t,g:r,at:a,floorCol:l,floorHard:c,rooms:h,props:y,containers:b,extracts:U,spawn:H,floorCells:P,rng:n}}function z_(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let o=0;o<2116;o++)if(i[o]===0){r=o;break}let a=()=>{let o=0;for(let l=0;l<2116;l++)i[l]===0&&o++;return o};for(let o=0;o<6;o++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let h=l.pop(),m=h%46,p=h/46|0;for(let[d,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=(p+x)*46+m+d;!s[g]&&i[g]===0&&(s[g]=1,c++,l.push(g))}}if(c===a())return;let u=!1;for(let h=t.length-1;h>=0;h--){let m=t[h],p=m.y*46+m.x,d=!1,x=!1;for(let[g,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(m.y+f)*46+m.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,t.splice(h,1),u=!0)}if(!u)for(let h=e.length-1;h>=0;h--){let m=e[h],p=m.y*46+m.x,d=!1,x=!1;for(let[g,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(m.y+f)*46+m.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,e.splice(h,1),u=!0)}if(!u)return}}var oi=i=>i!==0;function H_(i,t,e,n,s,r,a,o){let l=-1/0,c=1/0;for(let[u,h,m,p]of[[i,e,s,a],[t,n,r,o]]){if(Math.abs(h)<1e-9){if(u<m||u>p)return-1;continue}let d=(m-u)/h,x=(p-u)/h;if(d>x&&([d,x]=[x,d]),l=Math.max(l,d),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function td(i,t,e,n,s,r){let a=Math.floor(t/2),o=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,u=Math.abs(2/(n||1e-9)),h=Math.abs(2/(s||1e-9)),m=(n>0?(a+1)*2-t:t-a*2)/Math.abs(n||1e-9),p=(s>0?(o+1)*2-e:e-o*2)/Math.abs(s||1e-9),d=0,x=r,g=(f,y)=>{let b=i.colGrid&&f>=0&&y>=0&&f<46&&y<46?i.colGrid[y*46+f]:null;if(b)for(let _ of b){if(!_.tall)continue;let w=H_(t,e,n,s,_.x0,_.z0,_.x1,_.z1);w>=0&&w<x&&(x=w)}};for(i.at(a,o)===2&&g(a,o);d<x&&(m<p?(d=m,m+=u,a+=l):(d=p,p+=h,o+=c),!(d>=x));){let f=i.at(a,o);if(f===1)return Math.min(d,x);if(f===2){if(!i.colGrid)return Math.min(d,x);g(a,o)}}return x}function Qa(i,t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<.01?!0:td(i,t,e,r/o,a/o,o)>=o-.05}function yp(i,t,e,n,s){if(oi(i.at(n,s))){let x=null,g=1e9;for(let f=-2;f<=2;f++)for(let y=-2;y<=2;y++)if(!oi(i.at(n+y,s+f))){let b=y*y+f*f;b<g&&(g=b,x=[n+y,s+f])}if(!x)return null;[n,s]=x}let r=[],a=new Float32Array(2116).fill(1e9),o=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,u=s*46+n;a[c]=0;let h=x=>{let g=x%46,f=x/46|0,y=Math.abs(g-n),b=Math.abs(f-s);return Math.max(y,b)+.41*Math.min(y,b)};r.push([h(c),c]);let m=0;for(;r.length&&m++<4e3;){let x=0;for(let b=1;b<r.length;b++)r[b][0]<r[x][0]&&(x=b);let[,g]=r.splice(x,1)[0];if(g===u)break;if(l[g])continue;l[g]=1;let f=g%46,y=g/46|0;for(let b=-1;b<=1;b++)for(let _=-1;_<=1;_++){if(!_&&!b)continue;let w=f+_,M=y+b;if(oi(i.at(w,M))||_&&b&&(oi(i.at(f+_,y))||oi(i.at(f,y+b))))continue;let v=M*46+w,S=a[g]+(_&&b?1.414:1);S<a[v]&&(a[v]=S,o[v]=g,r.push([S+h(v),v]))}}if(o[u]<0&&c!==u)return null;let p=[],d=u;for(;d!==c&&d>=0;)p.push([(d%46+.5)*2,((d/46|0)+.5)*2]),d=o[d];return p.reverse()}function to(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function Qs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],m=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[m].attributes.position.count}l.setIndex(h)}for(let u in r){let h=vp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][m]);let d=vp(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function vp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Te(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let m=0,p=u.count;m<p;m++)for(let d=0;d<e;d++){let x=u.getComponent(m,d);o.setComponent(m+h,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var eo=new L;function pi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;eo.copy(t),eo[n]=0,eo.normalize();let c=.5*a/(a+o),u=1-eo.angleTo(i)/l;return Math.sign(eo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ss=class i extends sn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,x=new L,g=.5/a;for(let f=0,y=0;f<h.length;f+=3,y+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,m[f+0]=c.x,m[f+1]=c.y,m[f+2]=c.z,Math.floor(f/d)){case 0:x.set(1,0,0),p[y+0]=pi(x,c,"z","y",r,n),p[y+1]=1-pi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-pi(x,c,"z","y",r,n),p[y+1]=1-pi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-pi(x,c,"x","z",r,t),p[y+1]=pi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-pi(x,c,"x","z",r,t),p[y+1]=1-pi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-pi(x,c,"x","y",r,t),p[y+1]=1-pi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=pi(x,c,"x","y",r,t),p[y+1]=1-pi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Yn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let m=0;for(let p=-1;p<=1;p++)for(let d=-1;d<=1;d++)m+=r[(u+p+i)%i*i+(h+d+i)%i];c[u*i+h]=m/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let a=1e9,o=-1e9;for(let l of r)l<a&&(a=l),l>o&&(o=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-a)/(o-a||1);return r}function _p(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i);for(let o=0;o<i*i;o++){let l=t(o);a.data[o*4]=l[0],a.data[o*4+1]=l[1],a.data[o*4+2]=l[2],a.data[o*4+3]=255}return r.putImageData(a,0,0),Zn(s,e,n)}function Zn(i,t=1,e=!1){let n=new Wn(i);return n.wrapS=n.wrapT=fs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=qe),n}function Bn(i,t,e=2,n=1){return _p(t,s=>{let r=s%t,a=s/t|0,o=i[a*t+(r+1)%t]-i[a*t+(r-1+t)%t],l=i[(a+1)%t*t+r]-i[(a-1+t)%t*t+r],c=-o*e,u=-l*e,h=Math.hypot(c,u,1);return[(c/h*.5+.5)*255,(u/h*.5+.5)*255,(1/h*.5+.5)*255]},n)}function ws(i,t,e,n,s=1){return _p(t,r=>{let a=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[a,a,a]},s)}function tr(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),Zn(s,n,!0)}var Kn=ut,Pc=null;function id(){if(Pc)return Pc;let i=128,t=Yn(i,{blur:1}),e=Yn(i,{blur:1,dots:2600}),n=Yn(i,{blur:0,fn:(f,y)=>(Math.sin(f*Math.PI/2)*.5+.5)*(Math.sin(y*Math.PI/2+(f>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Bn(t,i,.7,30),r=ws(t,i,.55,.16,30),a=Bn(e,i,3,26),o=ws(e,i,.8,.2,26),l=Bn(n,i,2.2,40),c=tr(256,256,(f,y,b)=>{f.fillStyle="#5b3420",f.fillRect(0,0,y,b);for(let _=0;_<90;_++){let w=Math.random()*b,M=2+Math.random()*5,v=.01+Math.random()*.02,S=Math.random()*6;f.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,f.lineWidth=.6+Math.random()*1.8,f.beginPath();for(let P=0;P<=y;P+=4)f.lineTo(P,w+Math.sin(P*v+S)*M);f.stroke()}},7),u=tr(256,256,(f,y,b)=>{f.fillStyle="#272d35",f.fillRect(0,0,y,b);let _=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let w=0;w<80;w++){f.fillStyle=_[w%_.length],f.globalAlpha=.88,f.beginPath();let M=Math.random()*y,v=Math.random()*b,S=8+Math.random()*22;for(let P=0;P<9;P++){let R=P/9*6.283,I=S*(.5+Math.random()*.6);f.lineTo(M+Math.cos(R)*I*1.4,v+Math.sin(R)*I)}f.fill()}f.globalAlpha=1},5),h=tr(256,256,(f,y,b)=>{f.fillStyle="#4e5258",f.fillRect(0,0,y,b),f.strokeStyle="rgba(20,22,25,0.35)",f.lineWidth=2;for(let _=0;_<b;_+=64)f.beginPath(),f.moveTo(0,_),f.lineTo(y,_),f.stroke();for(let _=0;_<y;_+=64)f.beginPath(),f.moveTo(_,0),f.lineTo(_,b),f.stroke();f.strokeStyle="#c4c9cf",f.lineWidth=2,f.setLineDash([7,5]);for(let _=14;_<b;_+=64)f.beginPath(),f.moveTo(4,_),f.lineTo(y-4,_),f.stroke();for(let _=14;_<y;_+=64)f.beginPath(),f.moveTo(_,4),f.lineTo(_,b-4),f.stroke();f.setLineDash([])},6),m=tr(128,128,(f,y,b)=>{f.fillStyle="#040a0b",f.fillRect(0,0,y,b),f.strokeStyle="#44e6d2",f.lineWidth=2.2,f.beginPath(),f.arc(64,64,54,0,7),f.stroke(),f.strokeStyle="rgba(68,230,210,0.28)",f.lineWidth=1.2,f.beginPath(),f.arc(64,64,42,0,7),f.stroke();for(let _=0;_<12;_++){let w=_*Math.PI/6;f.strokeStyle=_%3===0?"#7ef2e2":"#257a72",f.lineWidth=_%3===0?2.2:1.2,f.beginPath(),f.moveTo(64+Math.cos(w)*44,64+Math.sin(w)*44),f.lineTo(64+Math.cos(w)*51,64+Math.sin(w)*51),f.stroke()}f.strokeStyle="#8af5e6",f.lineWidth=2.5,f.lineCap="round",f.beginPath(),f.moveTo(64,64),f.lineTo(64,34),f.stroke(),f.beginPath(),f.moveTo(64,64),f.lineTo(88,76),f.stroke(),f.fillStyle="#44e6d2",f.beginPath(),f.arc(64,64,3.5,0,7),f.fill()},1);m.wrapS=m.wrapT=Un,m.repeat.set(1,1);let p=tr(128,64,(f,y,b)=>{f.fillStyle="#1e2024",f.fillRect(0,0,y,b),f.strokeStyle="#363a42",f.lineWidth=2,f.strokeRect(2,2,y-4,b-4),f.fillStyle="#e2e6ec",f.font="bold 20px sans-serif",f.textAlign="center",f.fillText("GH-HOLO",y/2,30),f.font="bold 13px monospace",f.fillStyle="#aeb6c2",f.fillText("UP \u25B8  |  R \u25B8",y/2,50)},1);p.wrapS=p.wrapT=Un,p.repeat.set(1,1);let d=tr(128,32,(f,y,b)=>{f.clearRect(0,0,y,b),f.font="bold 18px monospace",f.fillStyle="rgba(190,200,206,0.75)",f.textBaseline="middle",f.fillText("P9 \xB7 GH-0417",4,b/2)},1);d.wrapS=d.wrapT=Un,d.repeat.set(1,1);let x=f=>new mn(f),g=f=>x({color:f,metalness:.05,roughness:.88,roughnessMap:o,normalMap:a,normalScale:new Kn(.45,.45)});return Pc={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Kn(.25,.25)}),alum:x({color:2369324,metalness:.78,roughness:.66,roughnessMap:r,normalMap:s,normalScale:new Kn(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:Mn}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new Kn(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new Kn(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:a,normalScale:new Kn(1.4,1.4)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:d,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Kn(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:h,color:11580602,roughness:.88,normalMap:l,normalScale:new Kn(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new Kn(.35,.35)}),sleeve:x({map:u,roughness:.94,normalMap:l,normalScale:new Kn(.65,.65)}),lcd:x({map:m,emissiveMap:m,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:p,roughness:.45,metalness:.5}),dot:new Ce({color:16722458}),trit:new Ce({color:11075440})},Pc}function Be(i,t,e=.0025,n=null,s=6){let r=new Os(i.map(l=>new Kn(l[0],l[1])));if(n)for(let l of n)r.holes.push(new ks(l.map(c=>new Kn(c[0],c[1]))));let a=Math.max(5e-4,t-2*e),o=new Ir(r,{depth:a,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return o.rotateY(Math.PI/2),o.translate(-a/2,0,0),o}function pe(i,t,e=16,n=i){let s=new kn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function Ic(i,t=24){let e=new zs(i.map(n=>new Kn(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function bp(i,t,e=.001){let n=new Ir(new Os(i.map(s=>new Kn(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var $t=(i,t,e)=>new sn(i,t,e),Ke=(i,t,e,n=.004)=>new Ss(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),G_=(i,t)=>new Us(i,t,4,10);function zn(i,t,e,n,s,r=.0032){return Z(i,pe(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function ed(i,t,e,n){Z(i,Ke(.024,.009,.028,.002),t.alum,0,n,e),Z(i,Ke(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),Z(i,$t(.008,.004,.006),t.bore,0,n+.008,e-.006)}function Z(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new Xt(t,e);return c.position.set(n,s,-r),c.rotation.set(a,o,l),i.add(c),c}function Pi(i,t,e,n,s){let r=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]).clone().sub(r),l=o.length(),c=new Xt(G_(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(c),c}function no(i,t,e,n,s,r=.021){Z(i,$t(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let a=e+.004;a<n-.003;a+=.01)Z(i,$t(r,.0035,.0052),t.alum,0,s+.0062,a)}function Mp(i,t,e,n,s,r=8){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,u=s*c*c;a.push([i+u,e-n*c]),o.push([t+u*.9,e-n*c*.985])}return[...a,...o.reverse()]}function io(i,t,e,n,s,r,a){let o=[[n,r],[s,r],[s+.002,r-.006],[s-.004,a],[n-.004,a],[n-.006,a+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,a+.005],[n,a+.005]];Z(i,Be(o,.009,.0015,[l]),e),Z(i,$t(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function V_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s)),l,c;r>=a&&r>=o?(l=t.getZ(s),c=t.getY(s)):a>=o?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Te(n,2))}function sd(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);V_(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&sd(e);for(let[e,n]of t){let s=Qs(n);n.forEach(r=>r.dispose()),i.add(new Xt(s,e))}}var mi=(i,t,e)=>{let n=new ke;return n.name=t,i.add(n),e[t]=n,n};function so(i,t,e,n,s,r){let a=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]),l=s.isObject3D?s:new Xt(s,r);return l.position.lerpVectors(a,o,n),l.quaternion.setFromUnitVectors(new L(0,0,1),o.sub(a).normalize()),i.add(l),l}function rd(i,t,e,n,s){let r=new L(e[0],e[1],-e[2]),o=new L(n[0],n[1],-n[2]).clone().sub(r),l=o.length(),c=new kn(s*1.18,s*.88,l,18,16,!1),u=c.attributes.position;for(let m=0;m<u.count;m++){let p=u.getX(m),d=u.getY(m),x=u.getZ(m),g=(d+l*.5)/l;if(Math.hypot(p,x)>1e-4){let y=Math.atan2(x,p),b=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),w=1+(Math.sin(y*2+g*13)*.08+Math.sin(y*3-g*9)*.045)*b;u.setX(m,p*w),u.setZ(m,x*w)}}c.computeVertexNormals();let h=new Xt(c,t.sleeve);h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(h),so(i,e,n,.08,new Xn(s*.94,s*.22,6,16),t.sleeve)}function Sp(i,t,e,n){let s=so(i,e,n,.11,new ke,null);s.add(new Xt(new Xn(.032,.0055,6,18),t.rubber));for(let u of[-.008,.008]){let h=new Xt(new Xn(.0335,.0022,5,16),t.rubber);h.position.z=u,s.add(h)}let r=new ke;s.add(r);let a=new Xt(new kn(.022,.023,.011,24),t.alum);a.position.y=.036,r.add(a);let o=new Xt(new Xn(.0195,.0026,8,24),t.steel);o.rotation.x=Math.PI/2,o.position.y=.0415,r.add(o);for(let u of[-.022,.022]){let h=new Xt($t(.004,.005,.007),t.steel);h.position.set(u,.036,.007),r.add(h)}let l=new Xt(new Fs(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new Xt(new Fs(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function W_(i,t,[e,n],s=.32,r=-.035){let a=new ke;a.position.set(0,n,-e),a.rotation.x=-s,i.add(a),Z(a,Ke(.022,.09,.07,.007),t.glove,.024,0,.004);for(let o=0;o<3;o++)Pi(a,[.026,-.008-o*.022,.03],[-.02,-.008-o*.022,.036],.0095,t.glove);Pi(a,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Pi(a,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Pi(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),Z(a,Ke(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let o=0;o<3;o++)Z(a,Ke(.006,.014,.012,.002),t.gloveD,.031,-.008-o*.022,-.03);rd(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Pi(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),so(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new Xn(.031,.007,6,14),t.gloveD)}function X_(i,t,[e,n],s=.024){Z(i,Ke(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Pi(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Pi(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),Z(i,Ke(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),rd(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Pi(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),so(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new Xn(.029,.0065,6,14),t.gloveD),Sp(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function q_(i,t,[e,n],s=.3){let r=new ke;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),Z(r,Ke(.02,.082,.064,.006),t.glove,-.024,-.006,.01),Z(r,Ke(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let a=0;a<4;a++)Pi(r,[-.024,.014-a*.019,.036],[.022,.01-a*.019,.044],.0085,t.glove);for(let a=0;a<3;a++)Z(r,Ke(.006,.013,.011,.002),t.gloveD,-.03,.008-a*.019,.03);Pi(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Pi(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),so(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new Xn(.029,.0065,6,14),t.gloveD),rd(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),Sp(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var ad={p9(i,t,e){let n=mi(i,"slide",e);Z(n,bp([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),Z(n,bp([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),Z(n,Ke(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let a=0;a<9;a++)Z(n,$t(.0014,.019,.0017),t.bore,r*.0124,0,-.058+a*.0042,.16);for(let a=0;a<5;a++)Z(n,$t(.0014,.016,.0017),t.bore,r*.0124,.001,.088+a*.0042,-.16);Z(n,$t(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),Z(n,$t(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),Z(n,$t(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),Z(n,$t(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}Z(n,$t(.006,.0012,.17),t.edge,0,.0208,.03),Z(n,$t(.0026,.01,.036),t.bore,.0121,.009,.022),Z(n,$t(.0095,.0014,.036),t.bore,.0044,.0207,.022),Z(n,Ke(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)Z(n,$t(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);Z(n,Ke(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])Z(n,$t(.0052,.0028,.008),t.steel,r,.0278,-.056),Z(n,new rn(.0011,6,4),t.trit,r,.0276,-.0518);Z(n,Ke(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),Z(n,new rn(.0012,6,4),t.trit,0,.0274,.1128),Z(i,pe(.0066,.006),t.steel,0,.002,.123),Z(i,pe(.0045,.002),t.bore,0,.002,.128),Z(i,Ic([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),Z(i,$t(.0098,.0075,.034),t.brassD,0,.0132,.022),Z(i,Be([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)Z(i,$t(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])Z(i,$t(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),Z(i,$t(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);Z(i,Ke(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),Z(i,Ke(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),Z(i,Ke(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),Z(i,Ke(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),zn(i,t,-.0125,-.019,.012,.0022),zn(i,t,.0125,-.019,.012,.0022),zn(i,t,-.0135,-.022,-.052,.0022),zn(i,t,.0135,-.022,-.052,.0022),Z(i,new Ze(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,Z(i,Be([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),Z(i,Be([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])Z(i,Be([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),Z(i,Be([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)Z(i,$t(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);io(i,t,t.poly,-.012,.036,-.028,-.054);let s=mi(i,"mag",e);return Z(s,$t(.024,.006,.046),t.steel,0,-.1225,-.058,.12),Z(s,Ke(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),Z(s,$t(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){Z(i,Be([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.alum),Z(i,Be([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),Z(i,Be([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),io(i,t,t.poly,-.028,.03,-.044,-.07),Z(i,Be([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=mi(i,"mag",e);Z(n,Be([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),Z(n,$t(.028,.01,.055),t.poly,0,-.209,.079,.07),Z(i,pe(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8);for(let l=0;l<4;l++)Z(i,$t(.0455,.005,.016),t.bore,0,-.004,.2+l*.024);Z(i,pe(.008,.06),t.steel,0,0,.29),Z(i,pe(.012,.036),t.steel,0,0,.35),Z(i,pe(.0048,.002),t.bore,0,0,.386),no(i,t,-.11,.165,.03),Z(i,$t(.018,.016,.03),t.alum,0,.047,.025);let s=Z(i,new Ze(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,Z(i,Ic([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),Z(i,pe(.006,.012),t.alum,0,.087,.022,Math.PI/2),Z(i,pe(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=Z(i,pe(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let a=Z(i,new rn(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,ed(i,t,-.088,.037);for(let l of[-.0215,.0215])zn(i,t,l,-.018,-.015),zn(i,t,l,-.018,.045);for(let l of[.012,-.02])Z(i,pe(.005,.19),t.alum,0,l,-.31);Z(i,Be([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),Z(i,pe(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),Z(i,$t(.002,.016,.036),t.bore,.0212,.008,.03);let o=mi(i,"bolt",e);return Z(o,$t(.002,.011,.03),t.steel,.0205,.008,.03),{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.084,-.132,-.3]}},halcyon(i,t,e){Z(i,Be([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),Z(i,Be([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),Z(i,Be([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),io(i,t,t.alum,-.025,.03,-.038,-.062);let n=mi(i,"mag",e);Z(n,Be(Mp(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)Z(n,$t(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);Z(i,pe(.015,.17),t.alum,0,.004,-.27),Z(i,Be([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),Z(i,$t(.042,.118,.012),t.rubber,0,-.017,-.36),Z(i,pe(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8);for(let c=0;c<5;c++)Z(i,$t(.0465,.006,.024),t.bore,0,-.002,.16+c*.05),Z(i,$t(.047,.005,.02),t.bore,0,.012,.16+c*.05);no(i,t,-.1,.125,.03),no(i,t,.13,.42,.024),Z(i,pe(.0085,.08),t.steel,0,0,.42),Z(i,pe(.0155,.145,18),t.alum,0,0,.5),Z(i,pe(.016,.016,18),t.steel,0,0,.5),Z(i,pe(.0065,.002),t.bore,0,0,.646),ed(i,t,.405,.03),Z(i,Ke(.048,.007,.016,.002),t.steel,0,.027,-.098),Z(i,pe(.006,.026),t.steel,.019,.012,-.08),Z(i,$t(.002,.016,.04),t.bore,.0152,.01,.02);let s=mi(i,"bolt",e);Z(s,$t(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])zn(i,t,c,-.014,-.085),zn(i,t,c,-.014,.025),zn(i,t,c,-.026,-.025),zn(i,t,c,-.026,.005);Z(i,Ke(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),Z(i,Ke(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),Z(i,Be([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])Z(i,Be([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);Z(i,Ke(.044,.006,.048,.0025),t.alum,0,.099,.032),Z(i,pe(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),Z(i,$t(.012,.008,.018),t.alum,0,.056,-.012),Z(i,$t(.002,.005,.012),t.brass,-.0225,.068,.022);let r=Z(i,new Ze(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,ed(i,t,-.075,.037);let a=Z(i,$t(.033,.042,.002),t.clear,0,.074,.056);a.userData.keep=!0;let o=Z(i,new Xn(.0045,35e-5,6,32),t.dot,0,.074,.055);o.userData.keep=!0;let l=Z(i,new rn(6e-4,6,4),t.dot,0,.074,.055);return l.userData.keep=!0,{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.646,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){Z(i,Be([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),Z(i,pe(.0115,.44),t.steel,0,.012,.12),Z(i,pe(.0085,.002),t.bore,0,.012,.561),Z(i,pe(.011,.37),t.steel,0,-.016,.12),Z(i,pe(.0125,.016),t.steel,0,-.016,.49),Z(i,$t(.012,.03,.012),t.steel,0,-.002,.47),Z(i,new rn(.0028,8,6),t.brass,0,.0255,.552),Z(i,$t(.034,.004,.18),t.steel,0,.0255,.2);let n=mi(i,"pump",e);Z(n,pe(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)Z(n,pe(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);Z(i,Be([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),Z(i,$t(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),io(i,t,t.steel,-.02,.035,-.028,-.054),Z(i,$t(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let a=-.02+r*.022;Z(i,pe(.0105,.044,12),t.hull,-.031,-.012,a,Math.PI/2),Z(i,pe(.011,.011,12),t.brass,-.031,-.023,a,Math.PI/2)}Z(i,$t(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])zn(i,t,r,-.01,-.04),zn(i,t,r,-.01,.03);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){Z(i,Be([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),Z(i,Be([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),Z(i,Be([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),io(i,t,t.alum,-.028,.032,-.043,-.068);let n=mi(i,"mag",e);Z(n,Be(Mp(.11,.046,-.07,.13,.016),.028,.003),t.steel),Z(n,$t(.032,.01,.072),t.poly,0,-.2,.094),Z(i,pe(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8);for(let o=0;o<6;o++)Z(i,$t(.052,.007,.026),t.bore,0,0,.17+o*.05);no(i,t,-.115,.14,.034),no(i,t,.145,.49,.029),Z(i,pe(.0095,.12),t.steel,0,0,.5),Z(i,pe(.015,.065),t.steel,0,0,.62);for(let o=0;o<3;o++)for(let l of[-.0152,.0152])Z(i,$t(.003,.016,.009),t.bore,l,0,.634+o*.016);Z(i,pe(.0055,.002),t.bore,0,0,.686),Z(i,pe(.016,.19),t.alum,0,.004,-.31),Z(i,Be([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),Z(i,$t(.047,.138,.012),t.rubber,0,-.032,-.41),Z(i,$t(.046,.006,.016),t.alum,0,.031,-.112),Z(i,$t(.002,.017,.045),t.bore,.0167,.012,.02);let s=mi(i,"bolt",e);Z(s,$t(.002,.012,.04),t.steel,.016,.012,.02);for(let o of[-.016,.016])zn(i,t,o,-.015,-.095),zn(i,t,o,-.015,.03),zn(i,t,o,-.028,-.028);for(let o of[-.03,.085])Z(i,$t(.03,.026,.016),t.alum,0,.05,o),Z(i,Ic([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,o);Z(i,Ic([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),Z(i,pe(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),Z(i,pe(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),Z(i,pe(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),Z(i,pe(.0225,.001,28),t.glass,0,.074,.209);let r=mi(i,"lens",e),a=Z(r,new Fs(.0172,32),t.glass,0,.074,-.114);return a.userData.keep=!0,{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},nd={};function wp(i){if(nd[i])return nd[i];let t=id(),e=new ke,n=ad[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&o.deleteAttribute(h);let l=a.material.color||new kt(.2,.2,.2),c=o.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([l.r,l.g,l.b],h*3);o.setAttribute("color",new Te(u,3)),o.setAttribute("uv",new Te(new Float32Array(c*2),2)),s.push(o),a.geometry.dispose()});let r=Qs(s);return s.forEach(a=>a.dispose()),r.rotateY(Math.PI),nd[i]={geo:r,meta:n}}function Ep(i){let t=id(),e=new ke;return ad[i](e,t,{}),sd(e),e}function Tp(i){let t=id(),e=new ke,n={},s=ad[i](e,t,n);return W_(e,t,s.grip,s.tilt,s.trigV),s.fore?X_(mi(e,"lh",n),t,s.fore,s.foreR):q_(mi(e,"lh",n),t,s.grip,s.tilt),sd(e),s.ads=[0,-s.sightH,s.eyeU-s.eyeDist],{group:e,meta:s,parts:n}}function Lc(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var Jn={tRefl:{value:null},uReflMat:{value:new qt},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},ro=new L,Dc=new L,Nc=new L,od=new qt,ao=new ei,Ap=new we,ts=new we,Fc=class{constructor(){this.rt=new Ve(4,4,{type:xn,generateMipmaps:!0,minFilter:di}),this.cam=new $e,this.hide=[],this.scale=.5,this.on=!0,Jn.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(Jn.uReflOn.value=this.on?1:0,Jn.tRefl.value=this.rt.texture,!this.on)return;let s=this.cam;n.updateMatrixWorld(),ro.setFromMatrixPosition(n.matrixWorld),od.extractRotation(n.matrixWorld),Dc.set(0,0,-1).applyMatrix4(od).add(ro),Nc.set(0,1,0).applyMatrix4(od),s.position.set(ro.x,-ro.y,ro.z),s.up.set(Nc.x,-Nc.y,Nc.z),s.lookAt(Dc.x,-Dc.y,Dc.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,Jn.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),ao.set(new L(0,1,0),0).applyMatrix4(s.matrixWorldInverse),ts.set(ao.normal.x,ao.normal.y,ao.normal.z,ao.constant);let a=r.elements;Ap.set((Math.sign(ts.x)+a[8])/a[0],(Math.sign(ts.y)+a[9])/a[5],-1,(1+a[10])/a[14]),ts.multiplyScalar(2/ts.dot(Ap)),a[2]=ts.x,a[6]=ts.y,a[10]=ts.z+1-.003,a[14]=ts.w,s.projectionMatrixInverse.copy(r).invert();for(let l of this.hide)l.visible=!1;let o=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(o);for(let l of this.hide)l.visible=!0}dispose(){this.rt.dispose(),Jn.tRefl.value===this.rt.texture&&(Jn.tRefl.value=null)}},Cp=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function Pp(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Jn,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Cp),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam; varying vec3 vLkW; varying vec4 vLkR;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = max(0.03, roughnessFactor * (1.0 - uWet));`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
  float lkAO = texture2D(tAO, vLkW.xz / uWorld).r;
  // \u77F3\u6750\u62FC\u7F1D\uFF1AuSeam \u4E3A\u7816\u5757\u8FB9\u957F\uFF08\u7C73\uFF09\uFF0C0 \u8868\u793A\u4E0D\u753B
  float lkSeam = 0.0;
  if (uSeam > 0.0) { vec2 sq = vLkW.xz / uSeam, sd = abs(fract(sq + 0.5) - 0.5) * uSeam, sw = max(fwidth(vLkW.xz), vec2(1e-4));
    lkSeam = max(1.0 - smoothstep(0.0025, 0.0025 + sw.x * 1.5, sd.x), 1.0 - smoothstep(0.0025, 0.0025 + sw.y * 1.5, sd.y)); }
  lkAO *= 1.0 - lkSeam * 0.8;
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.6);
  reflectedLight.indirectSpecular *= lkAO * mix(1.0, 0.12, uReflOn * min(1.0, uReflK * 1.5)); // \u6709\u771F\u5B9E\u5012\u5F71\u65F6\uFF0C\u73AF\u5883\u8D34\u56FE\u7684\u5047\u53CD\u5149\u5927\u5E45\u51CF\u5F31`).replace("#include <opaque_fragment>",`
  if (uReflOn > 0.5) {
    vec2 ruv = vLkR.xy / vLkR.w + (normal.xy - nonPerturbedNormal.xy) * 0.035;
    float rr = roughnessFactor;
    vec3 rc = min(textureLod(tRefl, ruv, rr * 6.0).rgb, vec3(1.6)); // \u9650\u4EAE\uFF0C\u907F\u514D\u7B52\u706F\u5012\u5F71\u53D8\u6210\u523A\u773C\u65B9\u5757
    float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 4.0);
    float s = uReflK * (1.0 - rr) * (1.0 - rr) * mix(0.16, 1.0, fr) * mix(0.55, 1.0, lkAO) * (1.0 - lkSeam * 0.7);
    outgoingLight = outgoingLight * (1.0 - s * 0.5) + rc * s;
  }
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function Ip(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=Jn.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Cp),e.fragmentShader=`varying vec3 vLkW;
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
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function Lp(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function Dp(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let o=0;o<46;o++)for(let l=0;l<46;l++)i.at(l,o)===1&&s.fillRect(l*8-1.5,o*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let o of i.colliders||[])o.y1>.25&&s.fillRect(o.x0*r-1,o.z0*r-1,(o.x1-o.x0)*r+2,(o.z1-o.z0)*r+2);s.filter="none";let a=new Wn(n);return a.colorSpace=Ai,a.flipY=!1,a.minFilter=pn,a.generateMipmaps=!1,Jn.tAO.value&&Jn.tAO.value.dispose(),Jn.tAO.value=a,Jn.uWorld.value=92,a}var Rp={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},$_=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Y_=`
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
}`,Uc=[];function Np(i="solstice"){let t=Rp[i]||Rp.solstice,e=s=>new L(...s),n=new bn({uniforms:{uTime:{value:0},uRain:{value:t.rain},uLit:{value:t.lit},uFogK:{value:t.fog},uTop:{value:e(t.top)},uHor:{value:e(t.hor)},uHaze:{value:e(t.haze)},uBld:{value:e(t.bld)},uWin:{value:e(t.win)},uWin2:{value:e(t.win2)},uAcc:{value:e(t.acc)},uSunC:{value:e(t.sun)},uSun:{value:new L(-40,7,-25).normalize()}},vertexShader:$_,fragmentShader:Y_});return Uc.push(n),Uc.length>3&&Uc.shift(),n}function Up(i){Jn.uTime.value+=i;for(let t of Uc)t.uniforms.uTime.value+=i}function Fp(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=Jn.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var zt=Math.random,Hn=ut,Pe=i=>new mn(i),Es=(i,t,e)=>new Ce({color:new kt(i,t,e)});function an(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function Z_(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function es(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let a=(zt()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function lo(i,t,e,n,s,r){let a=Z_(e);return{map:Zn(t,r,!0),normalMap:Bn(a,i,s,r),roughnessMap:n?Zn(n,r):null}}function K_(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let u=-20;u<=20;u++){let h=c*128+u*32,m=-c*128+u*32;for(let p of[[h,m,128,32],[h+128,m+32-128,32,128]]){let d=(p[0]%512+512)%512,x=(p[1]%512+512)%512,g=d+","+x+","+p[2];n.has(g)||(n.add(g),s.push([d,x,p[2],p[3]]))}}let r=(c,u)=>{for(let h of s)for(let m of[0,-512])for(let p of[0,-512])u(c,h[0]+m,h[1]+p,h[2],h[3])},a=an(512,512,c=>{for(let u of s)u.c=`hsl(${24+zt()*9},${38+zt()*16}%,${25+zt()*13}%)`;r(c,(u,h,m,p,d)=>{let x=s.find(f=>(f[0]-h)%512===0&&(f[1]-m)%512===0&&f[2]===p);u.fillStyle=x.c,u.fillRect(h,m,p,d),u.save(),u.beginPath(),u.rect(h,m,p,d),u.clip();let g=p>d;for(let f=0;f<7;f++){u.strokeStyle=`rgba(${zt()<.5?"35,18,8":"120,72,38"},${.12+zt()*.18})`,u.lineWidth=.6+zt()*1.4,u.beginPath();let y=zt()*(g?d:p),b=.02+zt()*.05,_=1+zt()*2,w=zt()*6;for(let M=0;M<=(g?p:d);M+=4)g?u.lineTo(h+M,m+y+Math.sin(M*b+w)*_):u.lineTo(h+y+Math.sin(M*b+w)*_,m+M);u.stroke()}u.restore(),u.strokeStyle="rgba(18,9,4,.75)",u.lineWidth=1.5,u.strokeRect(h+.5,m+.5,p-1,d-1)}),es(c,512,512,10)}),o=an(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(u,h,m,p,d)=>{u.fillStyle=`rgb(${215+zt()*40|0},0,0)`,u.strokeStyle="#000",u.lineWidth=2.5,u.strokeRect(h,m,p,d)})}),l=an(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(u,h,m,p,d)=>{u.strokeStyle="rgb(220,220,220)",u.lineWidth=2,u.strokeRect(h,m,p,d)}),es(c,512,512,30)});return lo(512,a,o,l,3,1)}function ld(i="solstice"){let n=i==="matrix",s=(l,c,u)=>{let h=n?6:4;for(let m=0;m<h;m++){let p=c+zt()*256,d=u+zt()*256,x=zt()*6.28,g=[];for(let y=0;y<70;y++)g.push([p,d]),x+=(zt()-.5)*.5,p+=Math.cos(x)*6,d+=Math.sin(x)*6;let f=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[y,b]of f)l.lineWidth=y*(.5+zt()),l.strokeStyle=b,l.beginPath(),g.forEach(_=>l.lineTo(_[0],_[1])),l.stroke()}},r=an(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=c*256,m=u*256,p=l.createLinearGradient(h,m,h+256,m+256);if(n){let d=26+zt()*10;p.addColorStop(0,`rgb(${d},${d+5},${d+7})`),p.addColorStop(1,`rgb(${d-6},${d-1},${d+1})`)}else{let d=222+zt()*10;p.addColorStop(0,`rgb(${d},${d-8},${d-18})`),p.addColorStop(1,`rgb(${d-12},${d-20},${d-32})`)}l.fillStyle=p,l.fillRect(h,m,256,256),l.save(),l.beginPath(),l.rect(h,m,256,256),l.clip(),l.filter="blur(3px)";for(let d=0;d<4;d++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+zt()*35|0},${145+zt()*30|0},${100+zt()*25|0},0.08)`,l.beginPath(),l.ellipse(h+zt()*256,m+zt()*256,28+zt()*55,16+zt()*38,zt()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,h,m),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();es(l,512,512,4)}),a=an(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),o=an(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=(n?42:32)+(zt()*(n?16:24)|0);l.fillStyle=`rgb(${h},${h},${h})`,l.fillRect(c*256,u*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(zt()*512,zt()*512,30+zt()*75,16+zt()*40,zt()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();es(l,512,512,n?12:10)});return lo(512,r,a,o,n?2.6:2,1)}function J_(){let t=an(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,a,o)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,a),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,o*.55,o*.18,o*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,a,o*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,a,o*.14,0,7),n.fill()};s(128,128,44);for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s(r,a,30);n.fillStyle="#ababab";for(let[r,a]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,a,6,0,7),n.fill();es(n,256,256,34)}),e=Yn(256,{blur:0});return{map:Zn(t,2,!0),normalMap:Bn(e,256,2.2,2),roughnessMap:null}}function j_(){let e=an(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32){let l=228+zt()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(o+1.5,a+1.5,29,29)}es(r,256,256,6)}),n=an(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)}),s=an(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)});return lo(256,e,n,s,2,1)}var kc={};function Op(i="solstice"){if(kc[i])return kc[i];let t=i==="matrix",e=J_(),n=K_(),s=ld(i),r=j_();return kc[i]=[Pe({...e,roughness:.97,normalScale:new Hn(.7,.7)}),Pe({...n,roughness:1,normalScale:new Hn(.6,.6),envMapIntensity:1.15}),Pe({...s,roughness:1,normalScale:new Hn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Pe({...r,color:t?new kt(2239534):new kt(16777215),roughness:t?.5:1,normalScale:new Hn(.6,.6),envMapIntensity:t?1.4:.8})],kc[i]}var Oc={};function Bp(i="solstice"){if(Oc[i])return Oc[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,a=Math.round(e-1*n),o=a+12,l=e-22,c=(d,x,g)=>{d.save(),d.translate(x,g),d.scale(1,s),d.beginPath();for(let f of[1,-1])d.moveTo(0,-46),d.bezierCurveTo(f*34,-34,f*38,2,f*10,12),d.bezierCurveTo(f*34,20,f*22,44,0,50);d.fill(),d.beginPath(),d.arc(0,-56,6,0,7),d.fill(),d.lineWidth=3;for(let f of[1,-1])d.beginPath(),d.arc(f*30,-6,10,.5,5.6),d.stroke(),d.beginPath(),d.moveTo(f*8,54),d.quadraticCurveTo(f*30,64,f*44,52),d.stroke();d.restore()},u=(d,x,g,f,y,b,_,w)=>{if(d.fillStyle=x,d.fillRect(0,0,e,a),w){d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let M=0;M<8;M++)for(let v=-1;v<5;v++)w(d,v*128+M%2*64+64,r+30+M*128*s);d.restore()}d.fillStyle=g,d.fillRect(0,0,e,r),d.fillStyle=f,d.fillRect(0,a,e,o-a),d.fillStyle=y,d.fillRect(0,o,e,l-o);for(let M of[18,e/2+10])d.fillStyle=b,d.fillRect(M,o+14,e/2-28,l-o-28);d.fillStyle=_,d.fillRect(0,l,e,e-l)},h=an(e,e,d=>{if(t){u(d,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let f=0;f<14;f++){let y=zt()*e,b=r+zt()*(a-r),_=Math.PI*.48+(zt()-.5)*.6;d.strokeStyle=f%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",d.lineWidth=1.2+zt()*2.8,d.beginPath();for(let w=0;w<45;w++)d.lineTo(y,b),_+=(zt()-.5)*.4,y+=Math.cos(_)*6,b+=Math.sin(_)*6;d.stroke()}d.restore(),d.fillStyle="rgba(6,10,11,0.55)";for(let f=0;f<e;f+=128)d.fillRect(f,r,2,a-r);d.fillStyle="rgba(130,114,78,0.28)",d.fillRect(0,r,e,2),d.fillRect(0,a+2,e,2)}else{u(d,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(f,y,b)=>{f.fillStyle="rgba(155,115,62,.14)",f.strokeStyle="rgba(155,115,62,.14)",c(f,y,b)}),d.fillStyle="rgba(110,82,52,.14)";for(let f=0;f<e;f+=128)d.fillRect(f,r,2,a-r);d.fillStyle="#c89e52",d.fillRect(0,r,e,3),d.fillStyle="#2c180c",d.fillRect(0,a-3,e,3),d.fillRect(0,o-2,e,3),d.fillStyle="rgba(255,220,160,.28)",d.fillRect(0,a+2,e,2)}let x=d.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),d.fillStyle=x,d.fillRect(0,0,e,72);let g=d.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),d.fillStyle=g,d.fillRect(0,e-56,e,56),es(d,e,e,6)}),m=an(e,e,d=>u(d,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,f)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,f)})),p=an(e,e,d=>u(d,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Oc[i]=Pe({...lo(e,h,m,p,5,1),roughness:1,normalScale:new Hn(.8,.8),envMapIntensity:t?1.25:.9}),Oc[i]}var Bc={};function zp(i="solstice"){if(Bc[i])return Bc[i];let t=i==="matrix",e=256,n=26,s=an(e,e,a=>{a.fillStyle=t?"#131a1c":"#efe5d2",a.fillRect(0,0,e,e);let o=a.createLinearGradient(0,n,0,e-n);t?(o.addColorStop(0,"#0c1113"),o.addColorStop(.2,"#182124"),o.addColorStop(1,"#131a1c")):(o.addColorStop(0,"#bfa98c"),o.addColorStop(.16,"#f2e8d4"),o.addColorStop(1,"#e6dac4")),a.fillStyle=o,a.fillRect(n,n,e-2*n,e-2*n),a.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",a.lineWidth=2.5,a.strokeRect(n,n,e-2*n,e-2*n),a.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),es(a,e,e,5)}),r=an(e,e,a=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),a.fillStyle="#555",a.fillRect(n,n,e-2*n,e-2*n),a.fillStyle="#888",a.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return Bc[i]=Pe({...lo(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Hn(.7,.7)}),Bc[i]}var zc=null;function cd(){if(zc)return zc;let i=(d,x)=>an(256,256,(g,f,y)=>{g.fillStyle=d,g.fillRect(0,0,f,y);for(let b=0;b<80;b++){let _=zt()*y,w=2+zt()*6,M=.01+zt()*.03,v=zt()*6;g.strokeStyle=`rgba(${zt()<.6?x:"160,110,70"},${.12+zt()*.25})`,g.lineWidth=.6+zt()*2,g.beginPath();for(let S=0;S<=f;S+=4)g.lineTo(S,_+Math.sin(S*M+v)*w);g.stroke()}es(g,f,y,8)}),t=Yn(128,{blur:1}),e=Yn(128,{blur:0}),n=Bn(t,128,1.5,3),s=Bn(e,128,2.5,12),r=ws(t,128,.5,.25,3),a=d=>(d.userData.box=!0,d),o=a(Pe({map:Zn(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Hn(.2,.2),envMapIntensity:1.1})),l=a(Pe({map:Zn(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Hn(.2,.2)})),c=d=>a(Pe({color:d,roughness:.95,normalMap:s,normalScale:new Hn(.5,.5)})),u=ld(),h=ld("matrix"),m=Zn(an(512,512,(d,x,g)=>{d.fillStyle="#0b1012",d.fillRect(0,0,x,g);for(let f=0;f<16;f++){let y=f*32+2;d.fillStyle=f%3===0?"#141c1f":"#101618",d.fillRect(8,y,x-16,28),d.strokeStyle="#222e32",d.lineWidth=1,d.strokeRect(8,y,x-16,28),d.fillStyle="#070a0b";for(let b=22;b<x-110;b+=14)d.fillRect(b,y+7,8,14);for(let b=0;b<4;b++){let _=x-92+b*18,w=zt();d.fillStyle=w<.55?"#4ce8d8":w<.8?"#58e078":"#e8a848",d.fillRect(_,y+11,5,5)}}}),1,!0),p=Zn(an(256,192,(d,x,g)=>{d.fillStyle="#081416",d.fillRect(0,0,x,g),d.strokeStyle="#2b7a74",d.lineWidth=2,d.strokeRect(6,6,x-12,g-12),d.fillStyle="#4ce0cf",d.fillRect(14,14,x-28,18),d.fillStyle="#081416",d.font="bold 11px monospace",d.fillText("MATRIX // NODE_60F",20,27),d.fillStyle="rgba(76,224,207,0.75)";for(let f=0;f<6;f++)d.fillRect(16,44+f*16,80+f*53%110,6);d.strokeStyle="#6cf5e6",d.lineWidth=2,d.beginPath();for(let f=16;f<x-16;f+=6)d.lineTo(f,158+Math.sin(f*.08)*12);d.stroke()}),1,!0);return zc={wood:o,oak:l,dark:a(Pe({map:o.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Hn(.2,.2)})),leather:a(Pe({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Hn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:a(Pe({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,roughness:1,normalScale:new Hn(.3,.3)})),darkMarble:a(Pe({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Hn(.4,.4),envMapIntensity:1.3})),darkMetal:Pe({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Hn(.18,.18)}),rackFace:Pe({map:m,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Pe({map:p,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Pe({color:13936212,metalness:.95,roughness:.24}),steel:Pe({color:9409947,metalness:.85,roughness:.35}),black:Pe({color:1908257,metalness:.6,roughness:.45}),ceramic:Pe({color:1710620,roughness:.25}),white:Pe({color:16052714,roughness:.3}),plant:Pe({color:2905128,roughness:.7}),green:Pe({color:4147770,roughness:.7}),red:Pe({color:9053216,roughness:.5}),amber:Pe({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Pe({color:1853988,roughness:.08,emissive:666128}),bottleC:Pe({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:Lp(Pe({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:Es(2.2,1.45,.8),bulb:Es(3.6,2.6,1.6),led:Es(2.1,1.4,.85),cyanLed:Es(.45,2.05,1.95),whiteLed:Es(1.85,2.15,2.2),back:Es(1.1,.62,.32),candle:Es(3,1.6,.6),screen:Es(.4,1.4,2.6)},zc}var Je=(i,t,e,n=.04)=>new Ss(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),Wt=(i,t,e)=>new sn(i,t,e),Qe=(i,t,e=16,n=i,s=!1)=>new kn(n,i,t,e,1,s),oo=(i,t=20)=>new zs(i.map(e=>new Hn(e[0],e[1])),t);function ht(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,u=1,h=1){let m=new Xt(t,e);return m.position.set(n,s,r),m.rotation.set(a,o,l),m.scale.set(c,u,h),i.add(m),m}function Hc(i,t,e,n){let s=new ke;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function Q_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s));n[s*2]=r>=a&&r>=o?t.getZ(s):t.getX(s),n[s*2+1]=a>r&&a>o?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Te(n,2))}function hd(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[];i.traverse(r=>{if(!r.isMesh)return;let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(r.matrixWorld);for(let o of Object.keys(a.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&a.deleteAttribute(o);(r.material.userData.box||!a.attributes.uv)&&Q_(a),n.has(r.material)||n.set(r.material,[]),n.get(r.material).push(a),s.push(r.geometry)});for(let[r,a]of n){let o=Qs(a);a.forEach(c=>c.dispose());let l=new Xt(o,r);l.receiveShadow=!0,l.castShadow=e,t.add(l)}s.forEach(r=>r.dispose())}function kp(i,t,e,n,s){let r=Hc(i,e,n,s);ht(r,Je(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[a,o]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])ht(r,Qe(.018,.44,8),t.wood,a,.22,o);ht(r,Je(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),ht(r,Wt(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),ht(r,Wt(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var tb=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],ud={bed:(i,t)=>{ht(i,Je(1.85,.3,2,.03),t.wood,0,.15,.02),ht(i,Je(1.74,.24,1.9,.07),t.cloth,0,.42,.02),ht(i,Je(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])ht(i,Je(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);ht(i,Je(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)ht(i,new rn(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{ht(i,Je(1.9,.3,.86,.05),t.leather,0,.25,0),ht(i,Je(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])ht(i,Je(.18,.56,.86,.07),t.leather,e*.86,.38,0),ht(i,Je(.8,.14,.64,.06),t.leather,e*.41,.46,.06),ht(i,Je(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])ht(i,Qe(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{ht(i,Qe(.3,.03,24),t.black,0,.015,0),ht(i,Qe(.06,.72,12),t.black,0,.37,0),ht(i,Qe(.55,.04,32),t.oak,0,.74,0),ht(i,Qe(.585,.02,32),t.cloth,0,.77,0),ht(i,Qe(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])ht(i,Qe(.11,.012,20),t.white,e,.787,0),ht(i,Qe(.025,.1,10,.03),t.glass,e*.6,.83,.25);ht(i,Qe(.035,.07,10),t.candle,0,.82,0),ht(i,oo([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),kp(i,t,-.74,0,Math.PI/2),kp(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{ht(i,Qe(.2,.02,20),t.brass,0,.01,0),ht(i,Qe(.025,.68,10),t.brass,0,.35,0),ht(i,new Xn(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),ht(i,Je(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{ht(i,oo([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),ht(i,Qe(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;ht(i,new rn(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+zt()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){ht(i,Je(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),ht(i,Wt(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),ht(i,Je(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])ht(i,Wt(.045,3.4-.44,.045),t.black,n,3.4/2,s),ht(i,Wt(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}ht(i,Je(1.52,.14,1.52,.025),t.dark,0,.07,0),ht(i,Je(1.42,.22,1.42,.02),t.brass,0,.24,0),ht(i,Wt(1.22,3.4-.56,1.22),t.wood,0,3.4/2,0),ht(i,Je(1.42,.22,1.42,.02),t.brass,0,3.4-.22,0),ht(i,Je(1.5,.12,1.5,.02),t.dark,0,3.4-.06,0);for(let n of[.38,1.15,3.4-.36])ht(i,Wt(1.27,.032,1.27),t.brass,0,n,0)},shelf:(i,t)=>{for(let s of[-1,1])ht(i,Wt(.06,2.3,.46),t.wood,s*.9,1.15,-.74);ht(i,Wt(1.76,2.3,.03),t.back,0,1.15,-.96),ht(i,Wt(1.84,.5,.46),t.wood,0,.25,-.74),ht(i,Wt(1.9,.08,.5),t.wood,0,2.34,-.74);let e=oo(tb,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){ht(i,Wt(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+zt()*.08)if(zt()<.8){let a=.8+zt()*.45;ht(i,e,n[zt()*3|0],r,s+.013,-.74+(zt()-.5)*.12,0,0,0,a,a,a)}}ht(i,Wt(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{ht(i,Wt(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])ht(i,Wt(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)ht(i,Wt(.3,.012,.012),t.black,e,1.78+n*.05,-.345);ht(i,Wt(.02,.14,.03),t.black,e+.18,1.1,-.34)}ht(i,Wt(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{ht(i,Wt(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])ht(i,Je(.54,.62,.04,.015),t.wood,e,.52,-.06);ht(i,Je(2,.06,.86,.02),t.marble,0,1.01,-.4),ht(i,Wt(1.9,.015,.02),t.led,0,.975,.01),ht(i,Qe(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])ht(i,Wt(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])ht(i,oo([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{ht(i,Je(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){ht(i,Wt(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)ht(i,Wt(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}ht(i,Qe(.08,.02,14),t.brass,.55,.785,-.62),ht(i,Qe(.01,.36,6),t.brass,.55,.96,-.62),ht(i,Qe(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),ht(i,Wt(.34,.015,.24),t.black,-.15,.785,-.36),ht(i,Wt(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){ht(i,Wt(.9,.92,.9),t.darkMarble,0,.46,0),ht(i,Wt(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])ht(i,Wt(.025,.88,.025),t.darkMetal,n,1.38,s);ht(i,Wt(.84,.88,.84),t.glass,0,1.38,0),ht(i,Wt(.9,.06,.9),t.darkMetal,0,1.82,0),ht(i,Wt(.72,.02,.72),t.whiteLed,0,1.78,0),ht(i,new Lr(.14,.04,80,10),t.steel,0,1.26,0,.4,zt()*3,0),ht(i,new Hs(.09),t.cyanLed,0,1.26,0);return}ht(i,Wt(.9,1.1,.9),t.marble,0,.55,0),ht(i,Wt(.96,.03,.96),t.brass,0,1.115,0),ht(i,new Lr(.15,.045,80,10),t.brass,0,1.42,0,.4,zt()*3,0)},bench:(i,t)=>{ht(i,Je(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])ht(i,Wt(.08,.3,.56),t.darkMetal,e,.15,0);ht(i,Wt(1.6,.03,.06),t.steel,0,.28,0)},serverbank:(i,t)=>{ht(i,Wt(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),ht(i,Wt(1.12,2.08,.03),t.rackFace,0,1.16,-.095),ht(i,Wt(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])ht(i,Wt(.025,.45,.03),t.black,e,1.16,-.055)}};function Hp(i,t,e,n){let s=cd(),r=new ke,a=t.theme==="matrix",o=a?s.darkMetal:s.led,l=Pe({color:a?1449761:15260872,roughness:.85,emissive:a?198664:1840142}),c=[],u=.32,h=.55,m=3.4-u;for(let b of t.rooms){let _=b.x*2,w=(b.x+b.w)*2,M=b.y*2,v=(b.y+b.h)*2,S=(_+w)/2,P=(M+v)/2,R=w-_,I=v-M;if(!(R<5||I<5)){for(let[U,z,D,H]of[[S,M+h/2,R,h],[S,v-h/2,R,h],[_+h/2,P,h,I-2*h],[w-h/2,P,h,I-2*h]])ht(r,Wt(D,u,H),l,U,3.4-u/2,z);for(let[U,z,D,H]of[[S,M+h,R-2*h,.03],[S,v-h,R-2*h,.03],[_+h,P,.03,I-2*h],[w-h,P,.03,I-2*h]])ht(r,Wt(D,.03,H),o,U,m+.02,z);if(R>=10)for(let U=_+6;U<w-4;U+=6){ht(r,Wt(.36,u,I-2*h),l,U,3.4-u/2,P);for(let z of[-.19,.19])ht(r,Wt(.025,.025,I-2*h),o,U+z,m+.02,P)}if(I>=10)for(let U=M+6;U<v-4;U+=6){ht(r,Wt(R-2*h,u,.36),l,S,3.4-u/2,U);for(let z of[-.19,.19])ht(r,Wt(R-2*h,.025,.025),o,S,m+.02,U+z)}for(let U=_+1.2;U<w-.6;U+=2.4)c.push([U,m,M+h/2],[U,m,v-h/2]);if(!a&&(b.type==="bar"||b.type==="lobby"||b.type==="suite"||b.type==="gallery")){let U=Math.max(1,Math.floor(R/5));for(let z=0;z<U;z++){let D=_+R*(z+.5)/U,H=2.35;ht(r,Qe(.006,3.4-H,4),s.black,D,(3.4+H)/2,P),ht(r,oo([[.012,.3],[.08,.27],[.2,.15],[.29,0],[.28,-.01],[.19,.13],[.07,.25],[.01,.28]],24),s.brass,D,H-.3+.01,P),ht(r,new rn(.07,10,8),s.bulb,D,H-.27,P)}}else for(let U=_+2;U<w-1;U+=3)for(let z=M+2;z<v-1;z+=3)c.push([U,3.4,z])}}for(let b=0;b<46;b+=2)for(let _=0;_<46;_+=2)t.at(_,b)===0&&!t.rooms.some(w=>_>=w.x&&b>=w.y&&_<w.x+w.w&&b<w.y+w.h)&&c.push([(_+.5)*2,3.4,(b+.5)*2]);let p=Qe(.075,.02,14),d=new Vn(p,a?s.whiteLed:s.bulb,c.length),x=new qt;c.forEach((b,_)=>{x.makeTranslation(b[0],b[1]-.008,b[2]),d.setMatrixAt(_,x)}),i.add(d);let g=Zn(an(128,96,(b,_,w)=>{let M=b.createLinearGradient(0,0,_,w);a?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),b.fillStyle=M,b.fillRect(0,0,_,w),b.fillStyle=a?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",b.beginPath(),b.arc(_*.65,w*.42,22,0,7),b.fill(),b.fillStyle="rgba(12,14,16,0.65)",b.fillRect(0,w*.66,_,w*.34)}),1,!0),f=Pe({map:g,roughness:.45}),y=[];for(let[b,_]of e)for(let[w,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(b+w,_+M))continue;let v=b-w,S=_-M,P=!0;for(;v>=0&&S>=0&&v<46&&S<46;){if(t.at(v,S)!==1){P=!1;break}v-=w,S-=M}let R=(b+.5+w*.5)*2,I=(_+.5+M*.5)*2,U=Math.atan2(w,M);if(a&&(b*3+_*5)%3===0){let z=Hc(r,R,I,U),D=2/2-.02;ht(z,Wt(.14,3.4-.1,P?.1:.05),s.darkMetal,D,3.4/2,P?.04:.02),ht(z,Wt(.028,3.4-.5,.03),s.cyanLed,D,3.4/2,P?.1:.05)}if(!P){if((b*7+_*3)%4===0){let z=Hc(r,R,I,U);a?(ht(z,Wt(.08,.65,.03),s.darkMetal,0,1.85,.015),ht(z,Wt(.022,.54,.02),s.cyanLed,0,1.85,.03)):(ht(z,Wt(.1,.22,.03),s.brass,0,1.85,.015),ht(z,Qe(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),ht(z,Qe(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let D=new He;D.position.set(R+w*.025,1.88,I+M*.025),D.rotation.y=U,D.updateMatrix(),y.push(D.matrix)}else if((b*5+_*11)%6===0&&t.at(b+w,_+M)===0){let z=Hc(r,R,I,U);ht(z,Wt(1.15,.85,.04),a?s.ceramic:s.wood,0,1.88,.02),ht(z,Wt(1.06,.76,.045),a?s.steel:s.brass,0,1.88,.022),ht(z,Wt(1,.7,.05),f,0,1.88,.025)}}}if(y.length){let b=Zn(an(64,128,(w,M,v)=>{let S=w.createRadialGradient(M/2,v/2,2,M/2,v/2,v*.5);a?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),w.fillStyle=S,w.fillRect(0,0,M,v)}),1,!0),_=new Vn(new Ze(1.1,2.1),new Ce({map:b,transparent:!0,opacity:a?.22:.36,blending:Ei,depthWrite:!1,fog:!1}),y.length);y.forEach((w,M)=>_.setMatrixAt(M,w)),i.add(_)}hd(r,i)}var eb=-.62,Gc={};function Br(i,t="solstice"){if(Gc[t])return Gc[t];let e=t==="matrix",n=new ui,s=(l,c=1)=>new Ce({color:new kt(l).multiplyScalar(c),side:gn}),r=new Xt(new sn(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let a=(l,c,u,h,m,p,d,x=0,g=0)=>{let f=new Xt(new Ze(l,c),new Ce({color:new kt(u).multiplyScalar(h),side:Mn}));f.position.set(m,p,d),f.rotation.set(g,x,0),n.add(f)};if(e){for(let l of[-6,-2,2,6])a(3.4,4.4,6191744,1.2,l,3.2,-9.9);a(18,.25,10273992,1.6,0,1.2,-9.85),a(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])a(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])a(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);a(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{a(18,4,16761976,4.2,0,3,-9.9),a(18,1.2,16770744,6,0,1.2,-9.85),a(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])a(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);a(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let o=new kr(i);return Gc[t]=o.fromScene(n,.03).texture,o.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),Gc[t]}var Vc=null;function nb(){if(Vc)return Vc;let i=128,t=Yn(i,{blur:2}),e=Yn(i,{blur:0});return Vc={nFine:Bn(t,i,1.2,2),rHard:ws(t,i,.38,.3,2),nFib:Bn(e,i,2.5,3),rWall:ws(t,i,.82,.2,2)},Vc}function Gp(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Wn(s);return r.wrapS=r.wrapT=fs,r.repeat.set(n,n),r.colorSpace=qe,r.anisotropy=4,r}function Wc(i,t){let e=i.theme||"solstice",n=e==="matrix",s=new ui;s.background=new kt(n?857367:2628114),s.fog=n?new da(3953238,.03):new wr(3810584,18,74);let r=92;s.environment=Br(t,e),s.environmentIntensity=n?1.1:.9;let a=new Zi(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(a);let o=new wi(n?11718354:16756312,n?1.55:1.75);o.position.set(r/2-58,12,r/2-34),o.target.position.set(r/2,0,r/2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(o,o.target),s.add(new Da(n?2900036:4862500,n?.65:.16));let l=nb(),c=[],u=new Fc,h={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:a,hemiBase:a.intensity,refl:u};i.colliders=[],i.colGrid=Array.from({length:2116},()=>null);let m=[],p=(G,k,Y,Q,ot,et)=>{let pt={x0:G,z0:k,x1:Y,z1:Q,y1:ot,tall:et};i.colliders.push(pt);let ie=Math.max(0,Math.floor(G/2)),Dt=Math.min(45,Math.floor(Y/2)),re=Math.max(0,Math.floor(k/2)),he=Math.min(45,Math.floor(Q/2));for(let xt=re;xt<=he;xt++)for(let mt=ie;mt<=Dt;mt++){let Pt=xt*46+mt;i.colGrid[Pt]||(i.colGrid[Pt]=[]),i.colGrid[Pt].push(pt)}let rt=new qt;rt.compose(new L((G+Y)*.5,.006,(k+Q)*.5),new _n().setFromEuler(new Rn(-Math.PI/2,0,0)),new L(Math.max(.4,(Y-G)*1.28),Math.max(.4,(Q-k)*1.28),1)),m.push(rt)},d=new Ze(2,2);d.rotateX(-Math.PI/2);let x=new qt,g=new kt,f=new kt(1,1,1),y=Op(e);for(let G=0;G<4;G++){let k=pt=>i.floorHard?i.floorHard[pt]:0,Y=0;for(let pt=0;pt<2116;pt++)i.g[pt]!==1&&k(pt)===G&&Y++;if(!Y)continue;let Q=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];Pp(y[G],Q[G][0],Q[G][1],n&&G===2?1:0);let ot=new Vn(d,y[G],Y);u.hide.push(ot),ot.receiveShadow=!0;let et=0;for(let pt=0;pt<46;pt++)for(let ie=0;ie<46;ie++){let Dt=pt*46+ie;i.g[Dt]===1||k(Dt)!==G||(x.makeTranslation((ie+.5)*2,0,(pt+.5)*2),ot.setMatrixAt(et,x),g.setHex(i.floorCol[Dt]),G===0?g.multiplyScalar(1.15):G===1||n&&G===2?g.copy(f):n&&G===3?g.setHex(14213346):g.lerp(f,.3).multiplyScalar(.85),g.multiplyScalar(.95+(ie*7+pt*13)%5*.012),ot.setColorAt(et,g),et++)}s.add(ot)}let b=new Xt(new Ze(r,r),zp(e));b.rotation.x=Math.PI/2,b.position.set(r/2,3.4,r/2),b.receiveShadow=!0,b.castShadow=!0,s.add(b);let _=(G,k)=>i.at(G,k)!==1,w=[];for(let G=0;G<46;G++)for(let k=0;k<46;k++)i.at(k,G)===1&&(_(k+1,G)||_(k-1,G)||_(k,G+1)||_(k,G-1))&&w.push([k,G]);let M=(G,k,Y,Q)=>{let ot=G,et=k;for(;ot>=0&&et>=0&&ot<46&&et<46;){if(i.at(ot,et)!==1)return!1;ot+=Y,et+=Q}return!0},v=Np(e),S=new Ze(2,3.4-.75),P=[],R=[],I=[],U=new Set;for(let[G,k]of w)for(let[Y,Q,ot]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!_(G+Y,k+Q)||!M(G-Y,k-Q,-Y,-Q))continue;U.add(k*46+G);let et=new He;et.position.set((G+.5+Y*.502)*2,.4+(3.4-.75)/2,(k+.5+Q*.502)*2),et.rotation.y=ot,et.updateMatrix(),P.push(et.matrix);let pt=new He;if(pt.position.set((G+.5+Y*.505-Q*.5)*2,(3.4-.35)/2+.2,(k+.5+Q*.505+Y*.5)*2),pt.updateMatrix(),I.push(pt.matrix),(G*3+k)%5===0&&c.push({x:(G+.5+Y*1.2)*2,y:2.2,z:(k+.5+Q*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(G+k)%2===0){let ie=new He;if(ie.position.set((G+.5+Y*1.45)*2,1.55,(k+.5+Q*1.45)*2),ie.rotation.set(0,ot,0),ie.rotateX(-.62),ie.updateMatrix(),R.push(ie.matrix),n){let Dt=new He;Dt.position.set((G+.5+Y*1.2)*2,1.6,(k+.5+Q*1.2)*2),Dt.rotation.set(0,ot+Math.PI/2,0),Dt.rotateZ(eb),Dt.updateMatrix(),R.push(Dt.matrix)}}}let z=w.filter(([G,k])=>!U.has(k*46+G)),D=w.filter(([G,k])=>U.has(k*46+G)),H=new sn(2,3.4,2);H.translate(0,3.4/2,0);let J=Ip(Bp(e),n);if(z.length){let G=new Vn(H,J,z.length);G.castShadow=!0,G.receiveShadow=!0,z.forEach(([k,Y],Q)=>{x.makeTranslation((k+.5)*2,0,(Y+.5)*2),G.setMatrixAt(Q,x)}),s.add(G)}if(D.length){let G=new Vn(H,J,D.length);G.castShadow=!1,G.receiveShadow=!0,D.forEach(([k,Y],Q)=>{x.makeTranslation((k+.5)*2,0,(Y+.5)*2),G.setMatrixAt(Q,x)}),s.add(G)}if(I.length){let G=new Vn(new sn(.14,3.4-.35,.14),new mn({color:1446416,roughness:.4,metalness:.65}),I.length);G.castShadow=!0,G.receiveShadow=!0,I.forEach((k,Y)=>G.setMatrixAt(Y,k)),s.add(G)}if(P.length){let G=new Vn(S,v,P.length);P.forEach((k,Y)=>G.setMatrixAt(Y,k)),s.add(G)}if(R.length){let G=Gp(64,128,(Y,Q,ot)=>{let et=Y.createLinearGradient(0,0,0,ot);n?(et.addColorStop(0,"rgba(175,212,216,0)"),et.addColorStop(.22,"rgba(175,212,216,0.82)"),et.addColorStop(.7,"rgba(120,168,174,0.32)"),et.addColorStop(1,"rgba(80,125,130,0)")):(et.addColorStop(0,"rgba(255,214,138,0)"),et.addColorStop(.22,"rgba(255,214,138,0.85)"),et.addColorStop(.7,"rgba(255,196,112,0.35)"),et.addColorStop(1,"rgba(255,180,96,0)")),Y.fillStyle=et,Y.fillRect(0,0,Q,ot),Y.globalCompositeOperation="destination-in";let pt=Y.createLinearGradient(0,0,Q,0);pt.addColorStop(0,"rgba(0,0,0,0)"),pt.addColorStop(.3,"rgba(0,0,0,1)"),pt.addColorStop(.7,"rgba(0,0,0,1)"),pt.addColorStop(1,"rgba(0,0,0,0)"),Y.fillStyle=pt,Y.fillRect(0,0,Q,ot),Y.globalCompositeOperation="source-over"}),k=new Vn(new Ze(1.75,3.8),Fp(new Ce({map:G,transparent:!0,opacity:n?.16:.12,blending:Ei,depthWrite:!1,side:Mn,fog:!1})),R.length);R.forEach((Y,Q)=>k.setMatrixAt(Q,Y)),s.add(k)}for(let G of i.rooms){let k=Math.max(1,Math.floor(G.w*G.h/30));for(let Y=0;Y<k;Y++){let Q=(G.x+G.w*(Y+.5)/k)*2,ot=(G.y+G.h/2)*2;c.push({x:Q,y:3,z:ot,c:n?12769500:16763024,i:n?2.1:3.2,d:n?17:14,k:n?1.4:1.15})}}Hp(s,i,w,_);let A=cd(),V=(G,k=.8,Y=0)=>new mn({color:G,roughness:k,metalness:Y}),N=(G,k,Y,Q,ot=0,et=0,pt=0)=>{let ie=new Xt(new sn(G,k,Y),Q);return ie.position.set(ot,et+k/2,pt),ie},X=new ke;for(let G of i.props){let k=new ke;(ud[G.kind]||ud.table)(k,A,e);let Y=(G.x+.5)*2,Q=(G.y+.5)*2;k.position.set(Y,0,Q),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][G.face]??0,k.updateMatrixWorld(!0);let ot=new Cn().setFromObject(k);if(G.kind==="planter")p(Y-.36,Q-.36,Y+.36,Q+.36,ot.max.y,!!G.tall);else{let et=ot.max.x-ot.min.x>.4?.02:0,pt=ot.max.z-ot.min.z>.4?.02:0;p(ot.min.x+et,ot.min.z+pt,ot.max.x-et,ot.max.z-pt,ot.max.y,!!G.tall)}X.add(k)}hd(X,s,!0);let j={drawer:()=>[N(1.3,.9,.7,A.wood,0,0,-.55),N(1.1,.04,.02,A.brass,0,.6,-.19)],suitcase:()=>[N(.9,.35,.6,A.red,0,0,-.3),N(.3,.06,.06,A.dark,0,.35,-.3)],minibar:()=>[N(.8,1,.7,A.dark,0,0,-.55),N(.7,.85,.02,V(4872796),0,.08,-.19)],medbox:()=>[N(.9,.6,.5,A.cream,0,.6,-.7),N(.3,.1,.02,A.red,0,.85,-.44)],weaponcase:()=>[N(1.5,.45,.7,V(4147770),0,0,-.45),N(1.5,.04,.72,A.steel,0,.45,-.45)],pc:()=>[N(.5,.9,.9,A.dark,0,0,-.45),N(.04,.5,.6,V(2797823),.26,.2,-.45)],safe:()=>[N(1,1.1,.9,V(3815996),0,0,-.45),N(.18,.18,.04,A.brass,.15,.6,0)],gallery:()=>[N(1,.9,1,A.marble,0,0,-.3),N(.9,.8,.9,A.glass,0,.9,-.3)],serverrack:()=>[N(1.25,2.25,.72,A.darkMetal,0,0,-.46),N(1.08,2.02,.03,A.rackFace,0,.11,-.095),N(1.12,2.08,.025,A.glass,0,.1,-.075),N(.025,.42,.03,A.black,-.5,.95,-.055),N(.025,.42,.03,A.black,.5,.95,-.055)],cybercase:()=>[N(.96,.88,.96,A.darkMarble,0,0,-.32),N(.86,.9,.86,A.glass,0,.88,-.32),N(.9,.06,.9,A.darkMetal,0,1.78,-.32),N(.78,.02,.78,A.whiteLed,0,1.75,-.32),N(.32,.24,.32,A.steel,0,1.18,-.32),N(.14,.14,.14,A.cyanLed,0,1.23,-.32)],terminal:()=>[N(.68,1.05,.56,A.darkMetal,0,0,-.42),N(.56,.4,.03,A.termScreen,0,1.05,-.3)]},lt=new Hs(.16);for(let G of i.containers){let k=new ke;(j[G.kind]||j.drawer)().forEach(et=>k.add(et)),k.position.set((G.x+.5)*2,0,(G.y+.5)*2),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][G.face]??0,k.traverse(et=>{et.isMesh&&(et.castShadow=!0,et.receiveShadow=!0)}),s.add(k),k.updateMatrixWorld(!0);let Y=new Cn().setFromObject(k),Q=G.kind==="serverrack"||G.kind==="cybercase";Q&&(i.g[G.y*46+G.x]=2),p(Y.min.x,Y.min.z,Y.max.x,Y.max.z,Y.max.y,Q);let ot=new Xt(lt,new Ce({color:n?6092768:16757596,fog:!1}));ot.position.set((G.x+.5)*2,Q?2.45:1.9,(G.y+.5)*2),s.add(ot),G.mesh=k,G.marker=ot}if(m.length){let G=Gp(64,64,(Y,Q,ot)=>{let et=Y.createRadialGradient(Q/2,ot/2,Q*.12,Q/2,ot/2,Q*.5);et.addColorStop(0,"rgba(14,8,4,0.52)"),et.addColorStop(.55,"rgba(14,8,4,0.24)"),et.addColorStop(1,"rgba(14,8,4,0)"),Y.fillStyle=et,Y.fillRect(0,0,Q,ot)}),k=new Vn(new Ze(1,1),new Ce({map:G,transparent:!0,depthWrite:!1}),m.length);m.forEach((Y,Q)=>k.setMatrixAt(Q,Y)),s.add(k)}for(let G of i.extracts){if(!G.active)continue;let k=G.x*2,Y=G.y*2,Q=new Xt(new Ra(2.3,2.6,48),new Ce({color:8380559,transparent:!0,opacity:.8,side:Mn,fog:!1}));Q.rotation.x=-Math.PI/2,Q.position.set(k,.03,Y),s.add(Q);let ot=new Xt(new kn(2.5,2.5,3.4,40,1,!0),new Ce({color:8380559,transparent:!0,opacity:.09,side:Mn,depthWrite:!1,fog:!1}));ot.position.set(k,3.4/2,Y),s.add(ot),c.push({x:k,y:1.5,z:Y,c:8380559,i:8,d:8,k:1.4}),G.ring=Q,G.col=ot}return Dp(i),t.shadowMap.needsUpdate=!0,h}function Xc(i,t,e){let n=[];for(let a=0;a<e;a++){let o=new Ki(16763024,0,10,1.2);i.add(o),n.push(o)}let s=t.map(()=>0),r=t.map((a,o)=>o);return{pool:n,update(a,o){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-a,t[c].z-o);r.sort((c,u)=>s[c]-s[u]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,u)=>{let h=t[r[u]];if(!h){c.intensity=0;return}c.position.set(h.x,h.y,h.z),c.color.setHex(h.c),c.distance=h.d,c.decay=h.k,c.intensity=h.i*Math.min(1,(l-s[r[u]])/3)})},dispose(){n.forEach(a=>i.remove(a))}}}var Yc={},$c=new Uint8Array(256);for(let i=0;i<256;i++)$c[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function Vp(i){if(Yc.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new ui;e.environment=Br(i),e.environmentIntensity=1.3,e.add(new Zi(16771276,2501174,1));let n=new wi(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new wi(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),a=i.getClearColor(new kt),o=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let u=Zt[c],h=u.w*112,m=u.h*112,p=Ep(c);p.rotation.set(.08,Math.PI/2-.14,-.04),p.updateMatrixWorld(!0);let d=new Cn().setFromObject(p),x=d.getCenter(new L),g=d.getSize(new L);p.position.sub(x),e.add(p);let f=h/m,y=Math.max(g.y*.5,g.x*.5/f)*1.14,b=y*f,_=new Si(-b,b,y,-y,.05,10);_.position.set(0,0,3),_.lookAt(0,0,0);let w=new Ve(h,m,{format:qn,type:Pn,depthBuffer:!0});i.setRenderTarget(w),i.clear(!0,!0,!0),i.render(e,_);let M=new Uint8Array(h*m*4);i.readRenderTargetPixels(w,0,0,h,m,M);let v=document.createElement("canvas");v.width=h,v.height=m;let S=v.getContext("2d"),P=S.createImageData(h,m),R=P.data;for(let I=0;I<m;I++){let U=m-1-I;for(let z=0;z<h;z++){let D=(U*h+z)*4,H=(I*h+z)*4;R[H]=$c[M[D]],R[H+1]=$c[M[D+1]],R[H+2]=$c[M[D+2]],R[H+3]=M[D+3]}}S.putImageData(P,0,0),Yc[c]=v.toDataURL("image/png"),e.remove(p),Lc(p),w.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(a,o),i.shadowMap.enabled=l}}var be=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,oe=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([a,o])=>`<stop offset="${a}" stop-color="${o}"/>`).join("")}</linearGradient>`,qc=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,a])=>`<stop offset="${r}" stop-color="${a}"/>`).join("")}</radialGradient>`,ib={a9:be("0 0 64 64",oe("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+oe("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:be("0 0 64 64",oe("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+oe("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:be("0 0 64 64",oe("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+oe("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:be("0 0 64 64",oe("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+oe("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:be("0 0 64 64",oe("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:be("0 0 64 64",oe("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:be("0 0 64 64",oe("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+oe("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:be("0 0 64 64",oe("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:be("0 0 64 64",oe("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:be("0 0 64 84",oe("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:be("0 0 64 64",oe("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:be("0 0 64 112",oe("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:be("0 0 64 64",oe("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:be("0 0 64 64",oe("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:be("0 0 64 64",oe("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:be("0 0 64 64",oe("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:be("0 0 64 112",oe("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:be("0 0 64 112",oe("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+oe("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:be("0 0 112 64",oe("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:be("0 0 64 64",oe("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:be("0 0 64 64",oe("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:be("0 0 64 64",oe("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:be("0 0 64 64",oe("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:be("0 0 112 64",oe("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:be("0 0 64 64",oe("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+qc("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:be("0 0 64 64",oe("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:be("0 0 64 168",oe("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:be("0 0 64 96",oe("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:be("0 0 64 64",oe("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+oe("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:be("0 0 64 64",qc("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:be("0 0 64 64",oe("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+oe("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:be("0 0 64 64",oe("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+oe("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:be("0 0 64 64",oe("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+qc("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:be("0 0 64 64",qc("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)};function Wp(i){return Yc[i]?`<img src="${Yc[i]}" alt="" draggable="false">`:ib[i]||""}var ho=new Map,fd=()=>{},dd=()=>[],co=()=>{};function Xp(i){i.refresh&&(fd=i.refresh),i.menu&&(dd=i.menu),i.toast&&(co=i.toast)}function pd(){ho.clear()}var yn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function Hr(i,t){let e=De(i),n=ji[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${Qi(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Js(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${On[e.weapon].mag}`:e.type==="armor"?r=`${Math.ceil(i.dur)}/${e.armor.dur}`:e.type==="backpack"&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let a=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${a}>${Wp(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function Gr(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",ho.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=Hr(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||Yp(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function qp(i,t,e,n,s,r){i.innerHTML="";let a=document.createElement("div");a.className="slot-box",a.dataset.drop="1";let o=e();if(a.innerHTML=`<span class="sl-k">${t}</span>`,o){let l=Hr(o);l.classList.add("in-slot"),l.style.width="",l.style.height="",Yp(l,o,{kind:"slot",get:e,set:n,owner:r}),a.appendChild(l)}ho.set(a,{kind:"slot",get:e,set:n,accept:s,owner:r,el:a}),i.appendChild(a)}function $p(i,t){ho.set(i,{kind:"eater",fn:t,el:i})}var te=null;function Yp(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),er();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/Qi(t);te={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),er(),ob(n.clientX,n.clientY,dd(t,e))}),i.addEventListener("pointerenter",n=>lb(t,i)),i.addEventListener("pointerleave",er),i.addEventListener("dblclick",()=>{let n=dd(t,e);n[0]&&n[0].fn()})}addEventListener("pointermove",i=>{if(te&&!(!te.moved&&Math.hypot(i.clientX-te.sx,i.clientY-te.sy)<5)){if(!te.moved){te.moved=!0,te.ghost=Hr(te.item),te.ghost.classList.add("drag-ghost"),document.body.appendChild(te.ghost),te.el.classList.add("dragging");let t=te.el.getBoundingClientRect();te.cellPx=t.width/Qi(te.item)}te.ghost.style.left=i.clientX-te.ox+"px",te.ghost.style.top=i.clientY-te.oy+"px",sb(i)}});addEventListener("keydown",i=>{if(te&&te.moved&&i.code==="KeyR"){let t=De(te.item);if(t.w===t.h)return;te.item.rot=!te.item.rot;let e=Hr(te.item);e.classList.add("drag-ghost"),e.style.left=te.ghost.style.left,e.style.top=te.ghost.style.top,te.ghost.replaceWith(e),te.ghost=e,[te.ox,te.oy]=[te.oy,te.ox]}});function Zp(i,t=te){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?ho.get(e):null}function Kp(i,t,e=te){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var li=null;function sb(i){li&&(li.remove(),li=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=Zp(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(te.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=Kp(t,i),s=!t.readonly&&Ja(t.grid,Qi(te.item),Js(te.item),e,n,te.item)&&Jp(te.item,t);li=document.createElement("div"),li.className="drop-hl "+(s?"ok":"no"),li.style.left=`calc(${e} * var(--cell))`,li.style.top=`calc(${n} * var(--cell))`,li.style.width=`calc(${Qi(te.item)} * var(--cell))`,li.style.height=`calc(${Js(te.item)} * var(--cell))`,t.el.appendChild(li)}function Jp(i,t){let e=De(i);return!(e.type==="backpack"&&i.grid&&i.grid.items.length||e.type==="backpack"&&i.grid===t.grid)}addEventListener("pointerup",i=>{if(!te)return;let t=te;if(te=null,li&&(li.remove(),li=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=Zp(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&rb(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),fd()});function Zc(i,t){if(t.kind==="grid"){let n=hp(t.grid,i);return ai(t.grid,i),()=>ja(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function rb(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Zc(i,t),!0):!1;if(e.kind==="slot"){if(!e.accept(i))return co("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Zc(i,t);if(l){if(De(l).type==="backpack"&&l.grid&&l.grid.items.length)return c(),co("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305"),!1;if(t.kind==="grid"){let u={x:0,y:0},h=ab(t.grid,l);if(!h)return c(),co("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=h.rot,ja(t.grid,l,h.x,h.y)}else if(t.accept?t.accept(l):De(l).slot===De(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!Jp(i,e))return co("\u5148\u6E05\u7A7A\u80CC\u5305\u91CC\u7684\u4E1C\u897F"),!1;let[r,a]=Kp(e,n,s),o=De(i);if(o.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&a>=l.y&&r<l.x+Qi(l.item)&&a<l.y+Js(l.item)){let c=o.stack-l.item.qty;if(c<=0)return!1;let u=Math.min(c,i.qty);return l.item.qty+=u,i.qty-=u,i.qty<=0&&Zc(i,t),!0}}return Ja(e.grid,Qi(i),Js(i),r,a,i)?(Zc(i,t),ja(e.grid,i,r,a),!0):!1}function ab(i,t){for(let e of[!1,!0]){let n=De(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Ja(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}var gi=null;function ob(i,t,e){if(zr(),!e.length)return;gi=document.createElement("div"),gi.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{zr(),s.fn(),fd()},gi.appendChild(r)}document.body.appendChild(gi);let n=gi.getBoundingClientRect();gi.style.left=Math.min(i,innerWidth-n.width-8)+"px",gi.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function zr(){gi&&(gi.remove(),gi=null)}addEventListener("pointerdown",i=>{gi&&!gi.contains(i.target)&&zr()},!0);var Oi=null;function lb(i,t){if(te)return;er();let e=De(i),n=ji[e.rarity],s="";if(e.type==="weapon"){let l=On[e.weapon];s=`<div class="tl">\u4F24\u5BB3 <b>${l.dmg}${l.pellets>1?"\xD7"+l.pellets:""}</b></div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 \u53E3\u5F84 ${Zt[Object.keys(Zt).find(c=>Zt[c].caliber===l.caliber)].short}</div>`}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 \u51CF\u4F24 <b>${Math.round(e.armor.cut*100)}%</b></div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${e.armor.dur}</b></div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Oi=document.createElement("div"),Oi.className="tip",Oi.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${yn(Ri(i))}</b></div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Oi);let r=t.getBoundingClientRect(),a=Oi.getBoundingClientRect(),o=r.right+8;o+a.width>innerWidth-8&&(o=r.left-a.width-8),Oi.style.left=Math.max(8,o)+"px",Oi.style.top=Math.max(8,Math.min(r.top,innerHeight-a.height-8))+"px"}function er(){Oi&&(Oi.remove(),Oi=null)}var md=(i,t=document)=>t.querySelector(i),cb={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},Kc=class{constructor(t){this.root=t,t.innerHTML=`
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
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=md("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=md("#h-mm canvas",t),this.big=md("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let a=t.at(r,s);if(a===0)n.fillStyle="rgba(200,180,150,.42)";else if(a===3)n.fillStyle="rgba(200,180,150,.26)";else if(a===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,a,o)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,u=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=u);let h=r.getContext("2d");h.clearRect(0,0,c,u),h.save();let m=o?c/96:Math.min(c,u)/184;o?(h.translate(c/2,u/2),h.rotate(e.yaw),h.scale(m,m),h.translate(-e.x/2*4,-e.z/2*4)):(h.translate((c-184*m)/2,(u-184*m)/2),h.scale(m,m)),h.drawImage(this.base,0,0);for(let d of t.containers)d.opened||(h.fillStyle="#ffb35c",h.fillRect(d.x*4+1,d.y*4+1,2,2));for(let d of n.extracts)h.beginPath(),h.arc(d.x*4,d.y*4,o?5:6,0,7),h.strokeStyle=d.active?"#7fe08f":"rgba(255,90,60,.7)",h.lineWidth=2,h.stroke(),o||(h.fillStyle=d.active?"#7fe08f":"rgba(255,120,90,.8)",h.font="bold 8px sans-serif",h.textAlign="center",h.fillText(d.name+(d.active?"":"\uFF08\u5173\u95ED\uFF09"),d.x*4,d.y*4-9));for(let d of t.enemies)!d.dead&&d.spotted>0&&(h.fillStyle=`rgba(255,67,38,${Math.min(1,d.spotted)})`,h.beginPath(),h.arc(d.x/2*4,d.z/2*4,2.2,0,7),h.fill());h.restore(),h.save(),o?h.translate(c/2,u/2):(h.translate((c-184*m)/2+e.x/2*4*m,(u-184*m)/2+e.z/2*4*m),h.rotate(-e.yaw));let p=o?7*l:8*l;h.fillStyle="#fff",h.strokeStyle="#000",h.lineWidth=1.5,h.beginPath(),h.moveTo(0,-p),h.lineTo(p*.7,p*.8),h.lineTo(0,p*.35),h.lineTo(-p*.7,p*.8),h.closePath(),h.fill(),h.stroke(),h.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let a=t.zoneName();s["h-zone"].textContent=a;let o=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(o+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor;s["h-armor"].innerHTML=c?`\u26E8 ${Math.ceil(c.dur)}`:"",s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let u=t.curWeapon(),h=u?u.item.key:"";h!==this.silKey&&(this.silKey=h,this.sil.setAttribute("d",cb[u?Zt[h].weapon:""]||"")),u?(s["h-wname"].textContent=t.itemName(u.item),s["h-mag"].textContent=u.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=u.item.mag===0?"empty":u.item.mag<=u.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let m=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,m)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=yn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let p=this.dmgInds.length-1;p>=0;p--){let d=this.dmgInds[p];if(d.t+=e,d.t>=d.dur){d.el.remove(),this.dmgInds.splice(p,1);continue}let x=-Math.atan2(d.x-n.x,d.z-n.z)+n.yaw+Math.PI,g=d.t/d.dur,f=g<.35?1:Math.pow(1-(g-.35)/.65,1.4),y=d.t<.12?1.12-d.t/.12*.12:1;d.el.style.transform=`rotate(${x}rad) scale(${y})`,d.el.style.opacity=f.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var Vr={high:{name:"\u9AD8",lights:6,samples:2,bloom:!0,scale:1,maxDpr:1.5,refl:1,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.5,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.8,maxDpr:1,refl:0,ssao:!1}},gd=["low","mid","high"],uo=i=>Vr[i.quality]||Vr.mid;var Ae=(i,t=document)=>t.querySelector(i),hb=[["primary","\u4E3B\u6B66\u5668"],["sidearm","\u624B\u67AA"],["armor","\u62A4\u7532"],["backpack","\u80CC\u5305"]],Jc=class{constructor(t){this.app=t,this.root=Ae("#ui"),this.mode=null,this.tab="stash",Xp({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,er(),zr(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),pd(),er(),zr()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){pd(),this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult()}gearPanel(t,e){t.innerHTML='<div class="gp-slots"></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div><div class="gp-sec"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div>';let n=Ae(".gp-slots",t);for(let[r,a]of hb){let o=document.createElement("div");o.className="gp-slot s-"+r,n.appendChild(o),qp(o,a,()=>this.lo[r],l=>{this.lo[r]=l,e==="raid"&&(r==="primary"||r==="sidearm")&&this.app.raid?.onGearChanged()},l=>De(l).slot===r,e)}Gr(Ae(".g-pockets",t),this.lo.pockets,{owner:e});let s=Sn(this.lo.backpack);s?(Gr(Ae(".g-bag",t),s,{owner:e}),Ae(".bagv",t).textContent=yn(Ci(s))):Ae(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',Gr(Ae(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${yn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Ae(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(o=>De(o.item).type==="loot"),r=s.reduce((o,l)=>o+Math.round(Ri(l.item)*Ka),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${yn(Ci(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${yn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Ae("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Ae(".gear-host",n),"hideout"),Gr(Ae(".stash-host",n),t.stash,{owner:"stash"});let a=Ae(".mid",n);this.tab==="trader"?this.drawTrader(a):this.drawSummary(a)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",yn(n.best)]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join("")}</div>
      <div class="colh" style="margin-top:2.4rem">\u51FA\u53D1\u68C0\u67E5</div>
      <div class="checks">${r.length?r.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="how"><div class="colh">\u73A9\u6CD5</div>
        <p>\u8FDB\u5165\u9152\u5E97\u9876\u5C42\uFF0C<b>\u641C\u522E</b>\u5BB9\u5668\u548C\u5C38\u4F53\u91CC\u7684\u503C\u94B1\u7269\u54C1\uFF0C\u7136\u540E\u8D76\u5230\u672C\u5C40\u5F00\u653E\u7684<b>\u64A4\u79BB\u70B9</b>\u7AD9\u6EE1 8 \u79D2\u64A4\u79BB\u3002</p>
        <p>\u6210\u529F\u64A4\u79BB\uFF0C\u8EAB\u4E0A\u6240\u6709\u4E1C\u897F\u90FD\u4F1A\u5E26\u56DE\u4ED3\u5E93\uFF1B<b>\u9635\u4EA1</b>\u6216\u8D85\u65F6\u5219\u4E22\u5931\u5168\u90E8\u88C5\u5907\uFF0C\u53EA\u6709<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u80FD\u4FDD\u4F4F\u3002</p>
        <p class="keys"><kbd>WASD</kbd> \u79FB\u52A8 <kbd>Shift</kbd> \u51B2\u523A <kbd>C</kbd> \u8E72\u4E0B <kbd>\u53F3\u952E</kbd> \u7784\u51C6 <kbd>R</kbd> \u6362\u5F39 <kbd>F</kbd> \u641C\u7D22 <kbd>Tab</kbd> \u80CC\u5305 <kbd>4</kbd> \u6CBB\u7597 <kbd>M</kbd> \u5730\u56FE</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">\u76EE\u6807\u533A\u57DF</div>
      <div class="map-pick">${Object.values(bs).map(a=>`<button class="mp-btn ${this.app.selectedMap===a.id?"on":""}" data-map="${a.id}"><b>${a.name}</b><span>${a.tag} \xB7 ${a.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.refresh()}),Ae("#go",t).onclick=()=>this.tryDeploy(),Ae("#kit",t)&&(Ae("#kit",t).onclick=()=>{xp(this.p),Ms(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","sidearm"])if(t[s]){let r=On[Zt[t[s].key].weapon];Rc([t.pockets,Sn(t.backpack)].filter(Boolean),r.caliber)+t[s].mag<r.mag&&e.push(`${Zt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}return t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F"),[t.pockets,Sn(t.backpack)].filter(Boolean).some(s=>s.items.some(r=>Zt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Ae(".shop",t);for(let s of ap){let r=Zt[s],a=this.p.money>=r.price,o=document.createElement("div");o.className="sh-row"+(a?"":" poor");let l=Hr(cn(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",o.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${ji[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1`:r.type==="weapon"?`${On[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${On[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u51CF\u4F24 ${Math.round(r.armor.cut*100)}%`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${yn(r.price)}</button>`,Ae(".sh-ic",o).appendChild(l),Ae("button",o).onclick=()=>this.buy(s),e.appendChild(o)}let n=Ae(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){ub(t,e=>this.sell(e))}buy(t){let e=Zt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=cn(t);if(!Le(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,Ms(this.p),this.refresh()}sell(t){let e=Math.round(Ri(t)*Ka);return De(t).type==="backpack"&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u80CC\u5305"),!1):(this.p.money+=e,Ms(this.p),this.toast(`\u5356\u51FA ${De(t).name}  +${yn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])De(n.item).type==="loot"&&(e+=Math.round(Ri(n.item)*Ka),ai(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,Ms(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${yn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=bs[this.app.selectedMap]||bs.solstice,r=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Ri(o),0)+Ci(e.pockets)+(Sn(e.backpack)?Ci(Sn(e.backpack)):0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(bs).map(a=>`<button class="dp-card ${a.id===s.id?"on":""}" data-map="${a.id}"><span class="kicker">${a.tag} \xB7 ${a.diff}</span><b>${a.name}</b><p>${a.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${a.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${yn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.refresh()}),Ae("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${yn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Ae(".gear-host",this.root),"raid"),t&&Gr(Ae(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Ae(".lp-bar i",this.root),n=Ae(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=De(t),s=[],r=this.mode==="loot"?this.app.raid:null,a=this.lo,o=e.kind==="grid"?e.grid:null,l=()=>{o?ai(o,t):e.set(null)},c=()=>{o?Le(o,t):e.set(t)},u=m=>{l();for(let p of m)if(p&&Le(p,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},h=[a.pockets,Sn(a.backpack)].filter(Boolean);return n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,o)}),r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>u(h)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>u([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==a.secure&&a.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>u([a.secure])}),n.type==="med"&&e.owner==="raid"&&o&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,o),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(n.type==="backpack"){this.toast("\u80CC\u5305\u4E0D\u80FD\u5378\u4E0B\u5230\u81EA\u5DF1\u91CC\u9762");return}u(h),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(n.type==="backpack"&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u80CC\u5305");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(n.type==="backpack"&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag();return}u([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>u(h)}),s.push({label:`\u51FA\u552E <i>${yn(Ri(t)*Ka)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=De(t),s=this.lo[n.slot];if(ai(e,t),s){if(n.type==="backpack"&&s.grid&&s.grid.items.length){let r=Sn(t),a=[];for(let o of[...s.grid.items])ai(s.grid,o.item),Le(r,o.item)||a.push(o.item);for(let o of a)Le(e,o)||Le(s.grid,o)}if(!Le(e,s)){Le(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[n.slot]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(){let t=this.lo.backpack;if(t){for(let e of[...t.grid.items])Le(this.p.stash,e.item)&&ai(t.grid,e.item);if(t.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u80CC\u5305\u91CC\u7684\u4E1C\u897F");return}Le(this.p.stash,t)?this.lo.backpack=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(Vr[t.quality]||Vr.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Ae("#sens",this.root),n=Ae("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Ae("#resume",this.root).onclick=()=>this.app.resume();let s=Ae("#t-q",this.root);s.onclick=()=>{let a=gd.indexOf(t.quality||"mid");t.quality=gd[(a+1)%3],s.textContent=Vr[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[a,o,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Ae("#"+a,this.root);c.onclick=()=>{let u=!(t[o]??l);t[o]=u,c.classList.toggle("on",u),c.textContent=u?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Ae("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?yn(t.value):yn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${yn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${ji[Zt[r].rarity].color}">${Zt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Ae("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function ub(i,t){$p(i,t)}var ns=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},xd=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Bi=(i,t,e)=>xd((i-t)/(e-t)),nr=(i,t)=>Math.max(-t,Math.min(t,i)),jc=class{constructor(t){this.renderer=t,this.scene=new ui,this.scene.environment=Br(t),this.scene.environmentIntensity=1.05,this.hemi=new Zi(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new wi(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new wi(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new $e(52,innerWidth/innerHeight,.01,10),this.root=new ke,this.scene.add(this.root),this.sp={px:new ns(260,30),py:new ns(260,30),pz:new ns(420,40),rx:new ns(300,24),ry:new ns(220,24),rz:new ns(200,20),spr:new ns(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=Br(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t){if(this.gun&&(this.root.remove(this.gun.group),Lc(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?On[t]:null,!t)return;let e=Tp(t);this.gun=e,this.meta=e.meta,this.root.add(e.group),this.rest={};for(let[s,r]of Object.entries(e.parts))this.rest[s]=r.position.clone();let n=-e.meta.muzzleU-.03;this.flash=new Xt(new rn(.035,8,6),new Ce({color:16765834})),this.flash.position.set(0,0,n),this.flash.visible=!1,this.light=new Ki(16756832,0,3,1.5),this.light.position.set(0,.02,n),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&e.parts.lens&&(this.lens=e.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new Ve(512,512),this.scopeCam=new $e(20,1,.05,140),this.lensMat=new Ce({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let o=1;o<=4;o++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*o*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*o*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Wn(t);n.colorSpace=qe;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),a=r.createRadialGradient(128,128,70,128,128,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.72,"rgba(0,0,0,.25)"),a.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=a,r.fillRect(0,0,256,256),this.retScene=new ui,this.retCam=new Si(-1,1,1,-1,0,2),this.ret=new Xt(new Ze(2,2),new Ce({map:n,transparent:!0,toneMapped:!1})),this.vig=new Xt(new Ze(2.6,2.6),new Ce({map:new Wn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=3)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,a=this.gun.parts;this.t+=t;let o=xd(e.adsK);this.e=o;let l=1-o,c=1-o*.75;s.ry.step(t,nr(e.mdx*.0011,.09)*c),s.rx.step(t,nr(e.mdy*8e-4,.07)*c),s.rz.step(t,(nr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,nr(-e.mdx*12e-5,.012)*c),s.py.step(t,nr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let u=s.spr.step(t,e.sprinting?1:0),h=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-o*.8),m=Math.cos(e.bob)*h*.7,p=-Math.abs(Math.sin(e.bob))*h,d=Math.sin(this.t*1.6)*.0012*(1-o*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-xd(this.drawT),g=e.reloadP,f=g==null?0:Bi(g,.04,.16)-Bi(g,.84,.97),y=e.healing?1:0,b=!n.fore,_=n.hip,w=n.ads,M=this.root;M.position.set(_[0]*l+w[0]*o+m+s.px.x-.045*u-.02*f,_[1]*l+w[1]*o+p+d+s.py.x-.012*u-.2*x+.012*f-.25*y,_[2]*l+w[2]*o+s.pz.x-.015*u+.02*f),M.rotation.set(s.rx.x-(b?.18:.08)*u-.7*x+(b?.3:.1)*f,s.ry.x+(b?.28:.62)*u+(b?.22:.045)*l,s.rz.x+(b?.18:.32)*u+(b?.25:.42)*f+(b?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let v=Math.sin(Math.PI*this.cycT);if(a.slide&&(a.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:v*.028)),a.bolt&&(a.bolt.position.z=this.rest.bolt.z+v*.03),a.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let P=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(P=Math.max(P,Bi(g,.8,.86)-Bi(g,.88,.95))),a.pump.position.z=this.rest.pump.z+P*.075,a.lh&&(a.lh.position.z=this.rest.lh.z+P*.075)}if(a.mag||a.lh&&n.magAt){let P=0,R=0;if(g!=null&&(P=Bi(g,.08,.22)-Bi(g,.74,.9),R=Bi(g,.22,.36)-Bi(g,.5,.68)),a.mag&&(a.mag.position.y=this.rest.mag.y-.24*R,a.mag.visible=!(g!=null&&g>.36&&g<.44),a.mag.rotation.x=-.25*R),a.lh&&n.magAt&&!a.pump){let I=n.magAt[0]-n.fore[0],U=n.magAt[1]-n.fore[1];a.lh.position.set(this.rest.lh.x,this.rest.lh.y+U*P-.24*R,this.rest.lh.z-I*P)}else if(a.lh&&b&&g!=null)a.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*R,this.rest.lh.z+.03*R);else if(a.lh&&a.pump&&g!=null){let I=n.magAt[0]-n.fore[0],U=n.magAt[1]-n.fore[1],z=Math.max(0,Math.sin(g*Math.PI*10))*Bi(g,.2,.25)*(1-Bi(g,.7,.74));a.lh.position.set(this.rest.lh.x,this.rest.lh.y+U*P-.03*z,this.rest.lh.z-I*P-.02*z)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*o;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let a=this.e>.35;if(a){let o=this.scopeCam;o.fov=s/this.W.scope,o.updateProjectionMatrix(),o.position.copy(n.position),o.quaternion.copy(n.quaternion).multiply(new _n().setFromEuler(new Rn(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(nr(l,.6),nr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,o),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=a?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Qc(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Wn(e);return n.colorSpace=qe,n}var th=null;function jp(){return th||(th={soft:Qc(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Qc(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,a=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let o=i.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,240,200,1)"),o.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(a,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Qc(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Qc(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},th)}var db=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,fb="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",fo=class{constructor(t,e,n){this.max=e,this.i=0;let s=new Ge;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Te(this.pos,3)),s.setAttribute("tint",new Te(this.col,3)),s.setAttribute("alpha",new Te(this.al,1)),s.setAttribute("size",new Te(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new bn({vertexShader:db,fragmentShader:fb,uniforms:{map:{value:jp().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?Ei:vs}),this.pts=new xa(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:a=[1,1,1],a:o=1,grav:l=0,drag:c=0}={}){let u=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],u*3),this.vel.set([e.x,e.y,e.z],u*3),this.col.set(a,u*3),this.life[u]=n,this.age[u]=0,this.s0[u]=s,this.s1[u]=r,this.a0[u]=o,this.grav[u]=l,this.drag[u]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),a=s*3,o=Math.max(0,1-this.drag[s]*t);this.vel[a]*=o,this.vel[a+1]=this.vel[a+1]*o-this.grav[s]*t,this.vel[a+2]*=o,this.pos[a]+=this.vel[a]*t,this.pos[a+1]+=this.vel[a+1]*t,this.pos[a+2]+=this.vel[a+2]*t,this.pos[a+1]<.01&&(this.pos[a+1]=.01,this.vel[a+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},eh=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new Ze(1,1),this.mat=new Ce({map:jp().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new Xt(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},yd={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},nh=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new mn({color:13145662,metalness:1,roughness:.3}),this.hull=new mn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,a]]of Object.entries(yd)){let o=new kn(r,r,a,8);o.rotateZ(Math.PI/2),this.geo[s]=o}}spawn(t,e,n){let s=new Xt(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new L((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:yd[t]?yd[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,a=s.z+e.v.z*t;oi(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,oi(this.map.at(Math.floor(s.x/2),Math.floor(a/2)))&&s.y<1.2?e.v.z*=-.4:s.z=a,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function po(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let a=Math.floor((t.x-s)/2),o=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),u=[],h=new Set;for(let m=l;m<=c;m++)for(let p=a;p<=o;p++){let d=i.at(p,m);if(d===1||!i.colGrid&&oi(d)){let x=p*2,g=m*2;u.push([x,g,x+2,g+2])}if(i.colGrid&&p>=0&&m>=0&&p<46&&m<46){let x=i.colGrid[m*46+p];if(x)for(let g of x)h.has(g)||(h.add(g),u.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[m,p,d,x]of u)(t.x>=m&&t.x<=d||t.z>=p&&t.z<=x)&&Qp(t,s,m,p,d,x);for(let[m,p,d,x]of u)t.x>=m&&t.x<=d||t.z>=p&&t.z<=x||Qp(t,s,m,p,d,x)}}function Qp(i,t,e,n,s,r){let a=Math.max(e,Math.min(i.x,s)),o=Math.max(n,Math.min(i.z,r)),l=i.x-a,c=i.z-o,u=l*l+c*c;if(!(u>=t*t))if(u>1e-8){let h=Math.sqrt(u),m=(t-h)/h;i.x+=l*m,i.z+=c*m}else{let h=i.x-e,m=s-i.x,p=i.z-n,d=r-i.z,x=Math.min(h,m,p,d);x===h?i.x=e-t:x===m?i.x=s+t:x===p?i.z=n-t:i.z=r+t}}function vd(i,t,e,n,s,r,a,o,l,c,u,h){let m=-1/0,p=1/0;for(let[d,x,g,f]of[[i,n,a,c],[t,s,o,u],[e,r,l,h]]){if(Math.abs(x)<1e-9){if(d<g||d>f)return-1;continue}let y=(g-d)/x,b=(f-d)/x;if(y>b&&([y,b]=[b,y]),m=Math.max(m,y),p=Math.min(p,b),m>p)return-1}return p<0?-1:Math.max(0,m)}var ve=L,im=new ve,pb=new ve,sm=new ve,mb=new ve,tm=new _n,bd=new qt,em={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},gb=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],xb=.29,yb=.26,vb=.44,_b=.43,ih=null;function bb(){if(ih)return ih;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,a=10+Math.random()*24;for(let o=0;o<9;o++){let l=o/9*6.283,c=a*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=Yn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,a=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+a))}});return ih={camo:Zn(i,3,!0),weave:Bn(Yn(128,{blur:0}),128,2.2,14),molle:Bn(e,128,2.4,10)},ih}function nm(i,t,e,n,s,r){let a=mb.subVectors(t,i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,a.length()));a.normalize();let l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),u=sm.copy(s).addScaledVector(a,-s.dot(a)).normalize();return r.copy(i).addScaledVector(a,l).addScaledVector(u,c)}function is(i,t,e){let n=im.copy(t).normalize(),s=pb.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=sm.crossVectors(s,n);bd.makeBasis(s,n,r),tm.setFromRotationMatrix(bd),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(tm),i.updateMatrixWorld(!0)}var sh=(i,t=new ve)=>i.getWorldPosition(t),rh=class{constructor(t,e,n="solstice"){let s=em[t]||em.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,a=bb();this.root=new ke,this.b={};let o=[];for(let[p,d,x]of gb){let g=new Tr;g.name=p,g.position.set(...x),this.b[p]=g,o.push(g),(d?this.b[d]:this.root).add(g)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(p,d,x,g=.02)=>new Ss(p,d,x,2,Math.min(g,p/2.01,d/2.01,x/2.01)),u=(p,d)=>new Us(p,d,3,10),h=(p,d,x,g,f=0,y=0,b=0,_=0,w=0,M=0,v=1,S=1,P=1,R=0)=>{let I=d.index?d.toNonIndexed():d;d!==I&&d.dispose(),I.applyMatrix4(bd.compose(new ve(f,y,b),new _n().setFromEuler(new Rn(_,w,M)),new ve(v,S,P)));let U=o.indexOf(this.b[p]),z=o.indexOf(this.b[p].parent),D=I.attributes.position.count,H=new Uint16Array(D*4),J=new Float32Array(D*4),A=new Float32Array(D*3),V=new kt(g);x==="emissive"&&V.multiplyScalar(2.4);for(let N=0;N<D;N++){let X=I.attributes.position.getY(N),j=R&&X>-R?.5*(1+X/R)*.5:0;H[N*4]=U,H[N*4+1]=z<0?U:z,J[N*4]=1-j,J[N*4+1]=j,A.set([V.r,V.g,V.b],N*3)}I.applyMatrix4(this.b[p].matrixWorld),I.setAttribute("skinIndex",new Te(H,4)),I.setAttribute("skinWeight",new Te(J,4)),I.setAttribute("color",new Te(A,3)),I.attributes.uv||I.setAttribute("uv",new Te(new Float32Array(D*2),2));for(let N of Object.keys(I.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(N)||I.deleteAttribute(N);l[x==="camo"&&!r.camo?"cloth":x].push(I)};h("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),h("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let p of[-.16,.16])h("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,p,0,.02);for(let p of[1,-1]){let d=p>0?"hipL":"hipR",x=p>0?"knL":"knR",g=p>0?"ftL":"ftR";h(d,u(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),h(d,c(.055,.14,.125,.018),"cloth",r.gear,p*.078,-.22,0),p<0&&h(d,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),h(x,u(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),h(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),h(g,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),h(g,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),h(g,u(.068,.1),"cloth",2235416,0,.05,0)}if(h("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),h("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let p=r.lightVest?.34:.36,d=r.lightVest?.31:.34;h("chest",c(p,d,.072,.025),"vest",r.gear,0,.045,.128),h("chest",c(p,d,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])h("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),h("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)h("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);h("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}h("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),h("chest",_d(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),h("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),h("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&h("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||h("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),h("neck",u(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)h("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{h("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let p of[1,-1])h("head",new rn(.028,8,6),"cloth",r.skin,p*.1,.1,0,0,0,0,.45,1,.8);h("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),h("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(h("head",new rn(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){h("head",new rn(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),h("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let p of[1,-1])h("head",_d(.044,.036),"hard",1447706,p*.112,.09,0,0,0,Math.PI/2),h("head",c(.018,.022,.175,.006),"hard",1250327,p*.124,.15,-.005),h("head",c(.014,.016,.046,.004),"emissive",r.iff,p*.132,.155,-.04);h("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),h("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let p of[1,-1])h("head",c(.032,.014,.014,.004),"emissive",r.iff,p*.036,.118,.122)}else h("head",_d(.115,.07,18),"cloth",r.gear,0,.19,0),h("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),h("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let p of[1,-1]){let d=p>0?"shL":"shR",x=p>0?"elL":"elR",g=p>0?"haL":"haR";h(d,u(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),h(d,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),h(x,u(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),h(x,u(.048,.04),"cloth",1710618,0,-.23,0),h(g,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let m=wp(e);this.meta=m.meta;{let p=m.geo.clone(),d=p.attributes.position.count,x=o.indexOf(this.b.gun);p.applyMatrix4(this.b.gun.matrixWorld);let g=new Uint16Array(d*4),f=new Float32Array(d*4);for(let y=0;y<d;y++)g[y*4]=x,f[y*4]=1;p.setAttribute("skinIndex",new Te(g,4)),p.setAttribute("skinWeight",new Te(f,4)),l.hard.push(p)}this.skel=new ga(o),this.mats={camo:new mn({map:a.camo,vertexColors:!0,roughness:.9,normalMap:a.weave,normalScale:new ut(.6,.6)}),cloth:new mn({vertexColors:!0,roughness:.85,normalMap:a.weave,normalScale:new ut(.5,.5)}),vest:new mn({vertexColors:!0,roughness:.78,normalMap:a.molle,normalScale:new ut(1.1,1.1)}),hard:new mn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new Ce({vertexColors:!0,toneMapped:!1})};for(let p of["camo","cloth","vest","hard","emissive"]){if(!l[p].length)continue;let d=Qs(l[p]);if(l[p].forEach(g=>g.dispose()),p==="camo"||p==="vest"){let g=d.attributes.position,f=d.attributes.normal,y=d.attributes.uv;for(let b=0;b<g.count;b++){let _=Math.abs(f.getX(b))>Math.abs(f.getZ(b));y.setXY(b,_?g.getZ(b):g.getX(b),g.getY(b))}}let x=new ma(d,this.mats[p]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new Xt(new rn(.07,6,4),new Ce({color:new kt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,v]of[["px","pv"],["rx","rv"],["hx","hv"]])r[v]+=(-r[M]*220-r[v]*18)*t,r[M]+=r[v]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let a=Math.hypot(e.vx,e.vz),o=new ve(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,u=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*u)*.03*Math.min(1,a/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,a*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let h=this.aimK,m=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),p=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*h-.12*(1-h),p-.02-.32*(1-h),.48*h+.22*(1-h)),n.gun.rotation.set(-e.pitch*h+1*(1-h)+.4*m+r.px*.5,.05*h,0);else{let M=-e.pitch*h+.6*(1-h)+.25*m+r.px*.4;n.gun.rotation.set(M,.06*h+.55*(1-h),-.5*m);let v=new ve(-.15,p+.01,.1),S=new ve(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(v).add(S).add(new ve(.05*(1-h),-.08*(1-h),-.05*(1-h)))}s.updateMatrixWorld(!0);let d=this.meta,x=new ve(0,1,0),g=n.gun.localToWorld(new ve(0,d.grip[1]+.03,d.grip[0]-.05)),f=this.pistol?n.gun.localToWorld(new ve(.03,d.grip[1]-.01,d.grip[0]-.02)):n.gun.localToWorld(new ve(0,d.fore[1]-.05,d.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,v=n.gun.localToWorld(new ve(0,(d.magAt||d.fore)[1]-.06,(d.magAt||d.fore)[0])),S=s.localToWorld(new ve(0,p-.25,.25)),P=Math.min(1,M/.25),R=Math.min(1,Math.max(0,(M-.3)/.2)),I=Math.min(1,Math.max(0,(M-.55)/.2)),U=Math.min(1,Math.max(0,(M-.82)/.15));f=f.clone().lerp(v,P).lerp(S,R).lerp(v,I).lerp(f,U)}for(let[M,v,S,P,R]of[["shR","elR","haR",g,-1],["shL","elL","haL",f,1]]){let I=sh(n[M]),U=new ve(R*.7,-1,-.3).applyQuaternion(s.quaternion),z=nm(I,P,xb,yb,U,new ve);is(n[M],I.clone().sub(z),U),is(n[v],z.clone().sub(P),U),is(n[S],x.clone().lerp(z.clone().sub(P).normalize(),.7),o)}let y=M=>s.localToWorld(new ve(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:y(M),from:new ve,to:new ve,s:0,step:!1})));let b=new ve(e.vx,0,e.vz),_=a>.2?.2+a*.06:.09,w=Math.max(.17,.34-a*.045);for(let M of this.feet){let v=this.feet[M.side>0?1:0],S=y(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/w),M.to.copy(S).addScaledVector(b,w*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+a*.025),M.s>=1&&(M.step=!1,M.s=0)):!v.step&&M.p.distanceTo(S)>_&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(b,w*.6),M.to.y=.08)}for(let[M,v,S,P]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let R=sh(n[M]),I=o.clone().addScaledVector(new ve(Math.cos(e.yaw),0,-Math.sin(e.yaw)),P.side*.15),U=nm(R,P.p,vb,_b,I,new ve);is(n[M],R.clone().sub(U),o),is(n[v],U.clone().sub(P.p),o),is(n[S],x,o)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let a=r.map(h=>sh(s[h]));a[2].y+=.16,a[5].add(new ve(0,-.08,0)),a[8].add(new ve(0,-.08,0));let o=a.map((h,m)=>new ve(t,0,e).multiplyScalar(m<9?2.6:.8).add(new ve((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=a.map((h,m)=>h.clone().addScaledVector(o[m],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:a,prev:l,c:c.map(([h,m])=>[h,m,a[h].distanceTo(a[m])]),t:0,map:n};let u=sh(s.gun);this.gunDrop={y:u.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,a=e.map;for(let g=0;g<s;g++){e.p.forEach((f,y)=>{let b=e.prev[y],_=(f.x-b.x)*.99,w=(f.y-b.y)*.99,M=(f.z-b.z)*.99;b.copy(f),f.x+=_,f.y+=w-9.8*r*r,f.z+=M;let v=y===2?.12:.07;if(f.y<v){f.y=v;let S=.6;f.x=b.x+(f.x-b.x)*S,f.z=b.z+(f.z-b.z)*S}oi(a.at(Math.floor(f.x/2),Math.floor(b.z/2)))&&f.y<1.2&&(f.x=b.x),oi(a.at(Math.floor(f.x/2),Math.floor(f.z/2)))&&f.y<1.2&&(f.z=b.z)});for(let f=0;f<4;f++)for(let[y,b,_]of e.c){let w=e.p[y],M=e.p[b],v=im.subVectors(M,w),S=v.length()||1e-4,P=(S-_)/S*.5;w.addScaledVector(v,P),M.addScaledVector(v,-P)}}let o=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new ve().subVectors(o[3],o[6]),u=new ve().subVectors(o[1],o[0]),h=new ve().crossVectors(c,u).normalize();n.pelvis.position.copy(l.worldToLocal(o[0].clone()));let m=new ve().subVectors(o[9],o[12]),p=new ve().crossVectors(m,u).normalize();is(n.pelvis,u,p),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),is(n.neck,new ve().subVectors(o[2],o[1]),h),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,f,y]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])is(n[g],new ve().subVectors(o[f],o[y]),h);let d=this.gunDrop,x=Math.min(1,t*6);d.y>.04&&(d.v+=9.8*t,d.y=Math.max(.04,d.y-d.v*t),n.gun.position.y=d.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},_d=(i,t,e=10)=>new kn(i,i,t,e);var rm=.36,Mb=0,ah=class{constructor(t,e,n,s,r="solstice"){this.id=++Mb,this.raid=t,this.type=e,this.T=rp[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=On[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?cn(this.T.armor):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new rh(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=to(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,a=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:a},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s){if(this.dead)return{killed:!1,dmg:0};let r=t*(e?2.2:1);if(this.armor&&!e&&this.armor.dur>0){let h=Zt[this.armor.key].armor,m=r*h.cut;r-=m,this.armor.dur=Math.max(0,this.armor.dur-m*.35)}this.hp-=r,this.hitFlash=.12;let a=this.x-n,o=this.z-s,l=Math.hypot(a,o)||1,c=Math.cos(this.yaw),u=Math.sin(this.yaw);return this.hitDir=[a/l,o/l],this.m.hit((a*c-o*u)/l,(a*u+o*c)/l,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:r}):{killed:!1,dmg:r}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=ki(6,5),e=cn(this.T.weapon);e.mag=this.mag,Le(t,e),this.armor&&Le(t,this.armor);for(let n of pp(this.T.loot,1+Math.floor(Math.random()*3)))Le(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!Qa(this.raid.map,this.x,this.z,t.x,t.z))return 0;let o=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(o*=.6),t.sprinting&&(o*=1.3),o}goTo(t,e){let n=yp(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,a=s-this.z,o=Math.hypot(r,a);if(o<.35)return this.path.shift(),!this.path.length;let l=Math.min(o,e*t),c=this.x,u=this.z;if(po(this.raid.map,this,r/o*l,a/o*l,rm),this.turnTo(Math.atan2(r,a),t*6),this.walk+=Math.hypot(this.x-c,this.z-u)*3.2,Math.hypot(this.x-c,this.z-u)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let m=e.map.rooms,p=m.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),d=this.homeRoom&&(Math.random()<.75||!p.length)?this.homeRoom:p.length?p[Math.floor(Math.random()*p.length)]:m[0];d&&this.goTo((d.x+1+Math.random()*Math.max(1,d.w-2))*2,(d.y+1+Math.random()*Math.max(1,d.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let m=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,m&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let m=n.x-this.x,p=n.z-this.z,d=Math.hypot(m,p);this.turnTo(Math.atan2(m,p),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,f=0;if(d>x?(g+=m/d,f+=p/d):d<4&&(g-=m/d,f-=p/d),g+=-p/d*this.strafe*.8,f+=m/d*this.strafe*.8,g||f){let y=this.x,b=this.z;po(e.map,this,g*1.9*t,f*1.9*t,rm),this.walk+=Math.hypot(this.x-y,this.z-b)*3.2,r=!0}this.shoot(t,d);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,Ya.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let a=t>0?(this.x-this.px)/t:0,o=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),u=-Math.cos(n.yaw),h=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*u>-2.5);if(this.m.root.visible=h,h){let m=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:a,vz:o,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:m,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=sp,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let a=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?a*1.15:a+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let o=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*o*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let u=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,u,e)}};var We=null,Ts=null,ss=null,oh=null,Md=null,lm=.6;function Sb(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++)o=o*.6+(Math.random()*2-1)*.4,a[l]=o*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));a[c]+=(Math.random()-.5)*.9}}return s}function Gn(){if(We)return We;try{We=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=We.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,ss=We.createBiquadFilter(),ss.type="lowpass",ss.frequency.value=2e4,ss.Q.value=.5,Ts=We.createGain(),Ts.gain.value=lm,Ts.connect(ss),ss.connect(i),i.connect(We.destination);let t=We.createConvolver();t.buffer=Sb(We,1.7,3.2),oh=We.createGain(),oh.gain.value=.32,oh.connect(t),t.connect(Ts),Md=We.createBuffer(1,We.sampleRate*1.2,We.sampleRate);let e=Md.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return We}function Sd(){let i=Gn();i&&i.state==="suspended"&&i.resume()}function wd(i){lm=i,Ts&&(Ts.gain.value=i)}function jn(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=We.createGain();r.gain.value=t;let a=We.createBiquadFilter();a.type="lowpass",a.frequency.value=n,r.connect(a);let o=We.createStereoPanner?We.createStereoPanner():null;if(o?(o.pan.value=Math.max(-1,Math.min(1,e)),a.connect(o),o.connect(Ts)):a.connect(Ts),s>0){let l=We.createGain();l.gain.value=s,a.connect(l),l.connect(oh)}return r}function Ne(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:a=.8,gain:o=1,att:l=.001,rate:c=1}={}){let u=We.createBufferSource();u.buffer=Md,u.playbackRate.value=c;let h=We.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,t),r&&h.frequency.exponentialRampToValueAtTime(r,t+e),h.Q.value=a;let m=We.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.linearRampToValueAtTime(o,t+l),m.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(h),h.connect(m),m.connect(i),u.start(t,Math.random()*.8,e+.05)}function Ln(i,t,e,n,s,r,a="sine",o=.002){let l=We.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=We.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var lh=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},am={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function Ed(i,t=0,e=0){let n=Gn();if(!n)return;let s=am[i]||am.pistol,r=n.currentTime+e/343,a=Math.min(1,e/50),o=.94+Math.random()*.12,l=jn(r,lh(e,t,{send:s.tail*(.5+a*.9)}));Ne(l,r,.014,{type:"highpass",f:s.cf*o,q:.5,gain:s.crack*(1-a*.7)}),Ne(l,r,s.bd,{f:s.bf*o,f2:s.bf*.45,q:.7,gain:s.bg}),Ln(l,r,s.td,s.tf*1.7*o,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&Ne(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-a)})}var om={magOut:i=>{Ne(i.out,i.t,.05,{f:1900,q:3,gain:.35}),Ne(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{Ne(i.out,i.t,.03,{f:2800,q:5,gain:.35}),Ne(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),Ln(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{Ln(i.out,i.t,.07,220,90,.35),Ne(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{Ne(i.out,i.t,.035,{f:3300,q:8,gain:.5}),Ln(i.out,i.t,.12,1850,1700,.06),Ne(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{Ne(i.out,i.t,.05,{f:1400,q:3,gain:.35}),Ln(i.out,i.t,.05,520,300,.2)},pumpBack:i=>Ne(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{Ne(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),Ne(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>Ne(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{Ne(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),Ne(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function Wr(i){let t=Gn();!t||!om[i]||om[i]({out:jn(t.currentTime,{send:.08}),t:t.currentTime})}function cm(i,t=0,e=0){let n=Gn();if(!n||t>22)return;let s=n.currentTime,r=jn(s,lh(t,e,{send:.15}));if(i==="12g"){Ln(r,s,.06,420,260,.2),Ne(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let a=.9+Math.random()*.25;for(let[o,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])Ln(r,s,c,o*a,0,l)}function Td(i,t=0,e=0){let n=Gn();if(!n)return;let s=n.currentTime,r=jn(s,lh(t,e,{send:.2}));i==="flesh"?(Ne(r,s,.09,{type:"lowpass",f:700,gain:.5}),Ln(r,s,.08,140,70,.35)):(Ne(r,s,.07,{type:"lowpass",f:1600,gain:.35}),Ne(r,s,.02,{f:2900,q:2,gain:.25}))}function hm(i=0){let t=Gn();if(!t)return;let e=t.currentTime,n=jn(e,{pan:i,send:.1});Ne(n,e,.012,{type:"highpass",f:3500,gain:.45}),Ne(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function um(i){let t=Gn();if(!t)return;let e=t.currentTime,n=jn(e,{});Ln(n,e,.08,880,0,.12,"triangle"),Ln(n,e+.06,.14,1320,0,.12,"triangle"),i&&Ln(n,e,.25,2400,2300,.07)}function dm(i=1){let t=Gn();if(!t)return;let e=t.currentTime;Ln(jn(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),ss.frequency.cancelScheduledValues(e),ss.frequency.setValueAtTime(700,e),ss.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function Ad(){let i=Gn();i&&Ne(jn(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function fm(){Wr("cloth")}function pm(i){let t=Gn();if(!t)return;let e=t.currentTime,n=jn(e,{});Ne(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&Ln(n,e,.12,2600,0,.06)}function mm(){let i=Gn();if(!i)return;let t=i.currentTime,e=jn(t,{});Ne(e,t,.18,{type:"lowpass",f:500,gain:.7}),Ln(e,t,.14,95,45,.6)}function Rd(i=0,t=0){let e=Gn();if(!e)return;let n=e.currentTime;Ne(jn(n,lh(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function gm(){let i=Gn();i&&Ne(jn(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function xm(i){let t=Gn();if(!t)return;let e=t.currentTime;Ln(jn(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function Cd(i=880,t=.08){let e=Gn();if(!e)return;let n=e.currentTime;Ln(jn(n,{}),n,t,i,0,.12,"square",.002)}var vm=1.62,wb=1.08,Eb=.34,ch=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=bs[e]||bs.solstice;this.seed=Math.random()*1e9|0,this.map=Cc(this.seed,e),this.objs=Wc(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(uo(t.settings).lights),this.camera=new $e(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new jc(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new fo(this.scene,360,!1),this.glow=new fo(this.scene,220,!0),this.decals=new eh(this.scene),this.shells=new nh(this.scene,this.map,(l,c)=>{let u=this.rel(c.x,c.z);cm(l,u.dist,u.pan)}),this.mLight=new Ki(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:vm},this.timeLeft=op,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.lo.primary?"primary":"sidearm",this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:Za[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),a=n.enemies||11;for(let l=0;l<a&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],u=to(this.map,(c.x+.5)*2,(c.y+.5)*2),h=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";u&&(u.type==="vault"||u.type==="security"||u.type==="suite"||u.type==="dome"||u.type==="server")&&Math.random()<.72&&(h="elite"),this.enemies.push(new ah(this,h,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let o=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${o}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=Xc(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Zt[t.key].name}grids(){let t=[this.lo.pockets],e=Sn(this.lo.backpack);return e&&t.push(e),t}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:On[Zt[t.key].weapon],slot:this.active}:null}reserve(){let t=this.curWeapon();return t?Rc(this.grids(),t.W.caliber):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=Ci(e);return t}zoneName(){let t=to(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let a=Math.hypot(r.x-t,r.z-e);a>=n||(Qa(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&a<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Zt[t.item.key].weapon:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&Wr("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.lo.primary?"primary":"sidearm"),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),Ad())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let r=this.recAcc*Math.min(1,t*ip);this.recAcc-=r,n.pitch-=r}for(let r of this.enemies)r.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t)}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=_e.dx*n,e.pitch-=_e.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),_e.dy>0&&(this.recAcc=Math.max(0,this.recAcc-_e.dy*n)),this.mdx=_e.dx,this.mdy=_e.dy,($n.has("KeyC")||$n.has("ControlLeft"))&&(e.crouch=!e.crouch),$n.has("Digit1")&&this.switchTo("primary"),$n.has("Digit2")&&this.switchTo("sidearm"),$n.has("KeyR")&&this.startReload(),$n.has("Digit4")&&this.startHeal();let s=0,r=0;ri.has("KeyW")&&(r-=1),ri.has("KeyS")&&(r+=1),ri.has("KeyA")&&(s-=1),ri.has("KeyD")&&(s+=1);let a=Math.hypot(s,r);e.moving=a>0;let l=(ri.has("ShiftLeft")||ri.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),a){s/=a,r/=a;let h=Math.sin(e.yaw),m=Math.cos(e.yaw),p=s*m+r*h,d=-s*h+r*m;po(this.map,e,p*c*t,d*c*t,Eb);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(Rd(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?wb:vm)-e.eye)*Math.min(1,t*10),this.ads=_e.right&&!e.sprinting&&this.reloadT<=0;let u=this.curWeapon();u&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(u.W.auto?_e.down:_e.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),u.item.mag>0?this.fire(u):_e.pressed&&(Ad(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),$n.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}startReload(){let t=this.curWeapon();if(!(!t||this.reloadT>0)&&!(t.item.mag>=t.W.mag)){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=t.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?t.W.reloadEmpty:t.W.reload,this.relPrev=0,fm()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,a)=>{n<r&&e>=r&&Wr(a)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=up(this.grids(),t.W.caliber,t.W.mag-t.item.mag);t.item.mag+=e,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,Ed(n.sound),this.noise(e.x,e.z,30,!0),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=np,a=r.v.length,o=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<a?r.v[s]:r.v[a-1])*(.93+Math.random()*.14),l=s<a?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=o,e.yaw-=o*l,this.recAcc+=o*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let u=new L;c.getWorldPosition(u);let h=this.spreadNow(),m=null;for(let p=0;p<n.pellets;p++){let d=new L((Math.random()-.5)*2*h,(Math.random()-.5)*2*h,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(u,d,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),f=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z);this.dmgDealt+=f.dmg,this.hits++,(p===0||Math.random()<.3)&&(pm(x.head),Td("flesh")),this.blood(x.point,d,x.head),x.enemy.stagger=x.head?Ya.head:Ya.body,f.killed?(m="kill",this.onKill(x.enemy,x.head,t)):m!=="kill"&&(m=x.head?"head":"body")}else this.impactFx(x.point,x.normal,p===0||Math.random()<.35);p===0&&this.tracer(u.clone().add(new L(0,-.06,0)),x.point,16767392)}m&&this.hud.hitmark(m)}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);r>1e-4&&(s=Math.min(s,td(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0?s=Math.min(s,t.y/-e.y):e.y>0&&(s=Math.min(s,(3.4-t.y)/e.y));let a=null,o=!1;for(let u of this.enemies){if(u.dead)continue;let h=.3*u.m.ck,m=vd(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.3,0,u.z-.3,u.x+.3,1.58-h,u.z+.3),p=vd(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.17,1.58-h,u.z-.17,u.x+.17,1.98-h,u.z+.17);p>=0&&p<s&&(s=p,a=u,o=!0),m>=0&&m<s&&(s=m,a=u,o=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new L(0,1,0);else if(l.y>3.4-.02)c=new L(0,-1,0);else{let u=l.x/2-Math.round(l.x/2),h=l.z/2-Math.round(l.z/2);c=Math.abs(u)<Math.abs(h)?new L(-Math.sign(e.x),0,0):new L(0,0,-Math.sign(e.z))}return{t:s,enemy:a,head:o,point:l,normal:c}}onKill(t,e,n){um(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Zt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;Ed(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let a=new L(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),o=new L(s.x,s.eye-.3,s.z);if(e||(o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.4)*1.2,o.z+=(Math.random()-.5)*2.4),this.tracer(a,o,16746581),this.flashAt(a,.5),!e&&n>4&&Math.random()<.55&&hm(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let l=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),c=Math.random()<.1;c&&(l*=1.8);let u=this.lo.armor;if(u&&!c&&u.dur>0){let h=Zt[u.key].armor,m=l*h.cut*Math.min(1,.4+u.dur/h.dur);l-=m,u.dur=Math.max(0,u.dur-m*.4)}s.hp-=l,mm(),this.cancelHeal(),this.shake=Math.min(1.2,this.shake+l/30),l>28&&dm(Math.min(1,l/50)),this.hud.damageFrom(t.x,t.z,l),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&Rd(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let o=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-o+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&Qa(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let a of this.interactables()){let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>2.5)continue;let u=Math.abs((Math.atan2(o,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(u>.95&&c>1.2)continue;let h=c+u*1.5;h<s&&(s=h,n=a.c)}if(this.focus=n,n&&!e.dead){let a=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${a} <b>${n.name}</b>`),t&&$n.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&$n.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=fp(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,gm(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(a=>a.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:Za[e.kind].search)*(.55+Zt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,xm(Zt[n.item.key].rarity),Zt[n.item.key].rarity>=3&&this.hud.banner(`<span>${ji[Zt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${ji[Zt[n.item.key].rarity].color}">${Zt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:ki(8,6),opened:!0};let s=new Xt(new sn(.5,.2,.4),new Ca({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return Le(n.grid,t)||(n.grid.w+=2,Le(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Zt[s.item.key];if(r.type!=="med")continue;let a=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||a>e.s)&&(e={s:a,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Zt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Zt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Zt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),ai(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),Cd(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let a=Math.ceil(s-this.extractT);a!==r&&Cd(a<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let a=new Xt(new sn(.018,.018,Math.min(r,6)),new Ce({color:n,transparent:!0,opacity:.9,blending:Ei,depthWrite:!1}));a.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),a.lookAt(e),a.position.copy(t.clone().lerp(e,.55)),this.scene.add(a),this.effects.push({m:a,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new L),r=new L(0,0,-1).applyQuaternion(n),a=new L(1,0,0).applyQuaternion(n),o=new L(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,u=s.clone().addScaledVector(r,c).addScaledVector(a,.1*l).addScaledVector(o,-.07-.04*l);this.flashAt(u,1);let h=t.pellets>1?6:3;for(let p=0;p<h;p++)this.puffs.emit(u,r.clone().multiplyScalar(.4+Math.random()*.9).add(new L((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let m=()=>{let p=s.clone().addScaledVector(r,.3).addScaledVector(a,.08+.05*l).addScaledVector(o,-.06),d=a.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(o,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,p,d)};t.caliber==="12g"?(this.later(.12,()=>Wr("pumpBack")),this.later(.2,m),this.later(.33,()=>Wr("pumpFwd"))):m()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new L(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);Td("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new L(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){Up(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,u=this.elapsed*38;n.rotation.x+=Math.sin(u)*c,n.rotation.y+=Math.sin(u*1.3+1)*c,n.rotation.z=Math.sin(u*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),a=r?r.W.zoom:1,o=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(a-1)*o);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var Tb=new Si(-1,1,1,-1,0,1),Pd=class extends Ge{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},Ab=new Pd,hh=class{constructor(t){this._mesh=new Xt(Ab,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xr={bloom:.42,threshold:1.12,warm:.55,vignette:.38},Rb="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Cb=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
void main() {
  vec3 c = (
    texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2(-uTexel.x,  uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x,  uTexel.y)).rgb
  ) * 0.25;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThresh + 0.35) / 0.7, 0.0, 1.0);
  float w = max(br - uThresh, 0.0) + soft * soft * 0.25;
  gl_FragColor = vec4(c * (w / max(br, 1e-4)), 1.0);
}`,Pb=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  c += (texture2D(tSrc, vUv + uDir * 1.384615).rgb + texture2D(tSrc, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + uDir * 3.230769).rgb + texture2D(tSrc, vUv - uDir * 3.230769).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,Ib=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv);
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
}`,Lb=`
uniform sampler2D tDepth; uniform mat4 uPInv; uniform vec2 uRes; uniform float uRad, uPx; varying vec2 vUv;
vec3 vp(vec2 uv) { vec4 v = uPInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main() {
  if (texture2D(tDepth, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; }
  vec3 P = vp(vUv), N = normalize(cross(dFdx(P), dFdy(P)));
  float rp = clamp(uRad * uPx / -P.z, 3.0, 80.0), a0 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283, ao = 0.0;
  for (int i = 0; i < 10; i++) {
    float f = (float(i) + 0.5) / 10.0, a = a0 + float(i) * 2.39996;
    vec3 v = vp(vUv + vec2(cos(a), sin(a)) * rp * sqrt(f) / uRes) - P; float l = length(v);
    ao += max(dot(N, v / l) - 0.12, 0.0) * smoothstep(uRad * 2.2, uRad * 0.6, l);
  }
  gl_FragColor = vec4(vec3(clamp(1.0 - ao * 0.2, 0.0, 1.0)), 1.0);
}`,Db=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,mo=(i,t)=>new bn({vertexShader:Rb,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),uh=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),a=Math.max(1,s*.25|0);this.sceneRT=new Ve(n,s,{type:xn,samples:0}),this.sceneRT.depthTexture=new Mi(n,s),this.aoRT=new Ve(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=mo(Lb,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new qt},uRes:{value:new ut(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=mo(Db,{tAO:{value:this.aoRT.texture},uT:{value:new ut(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:Nl,blendSrc:Ul,blendDst:Fl}),this.bloomA=new Ve(r,a,{type:xn,depthBuffer:!1}),this.bloomB=new Ve(r,a,{type:xn,depthBuffer:!1}),this.brightMat=mo(Cb,{tSrc:{value:null},uTexel:{value:new ut(1/n,1/s)},uThresh:{value:Xr.threshold}}),this.blurMat=mo(Pb,{tSrc:{value:null},uDir:{value:new ut}}),this.finalMat=mo(Ib,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:Xr.bloom},uWarm:{value:Xr.warm},uVig:{value:Xr.vignette},uSh:{value:new L(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new L},uHi:{value:new L(1.08,1,.86)}}),this.quad=new hh(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=1.18):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=Xr.threshold)}setQuality(t){this.sceneRT.samples!==t.samples&&(this.sceneRT.samples=t.samples,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?Xr.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),a=Math.max(1,s*.25|0),o=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(a,o),this.bloomB.setSize(a,o),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let a=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=a}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var Ld=document.getElementById("c"),Dn=new Ec({canvas:Ld,antialias:!0,powerPreference:"high-performance"});Dn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));Dn.toneMapping=Fa;Dn.toneMappingExposure=1.05;Dn.outputColorSpace=qe;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=Dl;Dn.shadowMap.autoUpdate=!1;Vp(Dn);var $r=new uh(Dn),bm="gh-extract-settings",zi={sens:1,vol:.6};try{Object.assign(zi,JSON.parse(localStorage.getItem(bm)||"{}"))}catch{}var It={renderer:Dn,post:$r,settings:zi,profile:gp(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){yo(),It.raid&&It.raid.setLights(uo(zi).lights)},saveSettings(){wd(zi.vol);try{localStorage.setItem(bm,JSON.stringify(zi))}catch{}}};wd(zi.vol);It.hud=new Kc(document.getElementById("hud"));It.screens=new Jc(It);tp(Ld);function Mm(){let i=Cc(20261213),t=Wc(i,Dn);Xc(t.scene,t.anchors,6).update(92/2,92/2);let e=new $e(55,innerWidth/innerHeight,.1,200);It.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},yo()}function yo(){let i=uo(zi);Dn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),$r.setQuality(i),Dn.setSize(innerWidth,innerHeight,!1),$r.setSize(innerWidth,innerHeight);let t=Dn.getPixelRatio();for(let e of[It.raid?.objs.refl,It.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[It.raid?.camera,It.raid?.vmCam,It.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",yo);var qr=document.getElementById("loading");It.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),It.menu||Mm(),It.screens.tab=It.screens.tab||"stash",It.screens.show("hideout")};It.startRaid=()=>{Sd(),Ms(It.profile),It.screens.hide(),qr.classList.remove("hidden"),qr.style.opacity=1,document.getElementById("ltxt").textContent=It.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{$r.setTheme(It.selectedMap),It.raid=new ch(It,It.selectedMap),yo(),qr.style.opacity=0,setTimeout(()=>qr.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),It.screens.mode=null,Zu(),xo=0},60)};It.openLoot=i=>{!It.raid||It.raid.ended||(It.raid.loot=i,It.screens.show("loot",i),Ku())};It.closeLoot=()=>{It.raid&&(It.raid.closeLoot(),It.screens.hide(),Dd())};It.refreshLoot=()=>{It.screens.mode==="loot"&&It.screens.refresh()};It.lootProgress=i=>{It.screens.mode==="loot"&&It.screens.lootProgress(i)};It.resume=()=>{It.screens.hide(),Dd()};var ir=document.createElement("div");ir.id="click-hint";ir.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";ir.className="hidden";document.body.appendChild(ir);var vo=!1;function Dd(){xo=-.6,Zu().then(i=>{!i&&It.raid&&!It.screens.mode&&(vo=!0,ir.classList.remove("hidden"))})}Ld.addEventListener("mousedown",()=>{vo&&It.raid&&!It.screens.mode&&Dd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(vo=!1,ir.classList.add("hidden"))});It.endRaid=i=>{vo=!1,ir.classList.add("hidden");let t=It.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[e.pockets,Sn(e.backpack),e.secure].filter(Boolean);i.items=[];for(let r of s)for(let a of r.items)a.item.key&&!a.item.hidden&&i.items.push(a.item.key);if(i.items.sort((r,a)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,Sn(e.backpack),e.secure].filter(Boolean))for(let a of[...r.items])Zt[a.item.key].type==="loot"&&(delete a.item.hidden,Le(t.stash,a.item)&&(ai(r,a.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Ri(o),0)+Ci(e.pockets)+(Sn(e.backpack)?Ci(Sn(e.backpack)):0),i.saved=Ci(e.secure),i.items=e.secure.items.map(a=>a.item.key);let r=e.secure;t.loadout=ju(),t.loadout.secure=r}for(let r of[t.loadout.pockets,Sn(t.loadout.backpack),t.loadout.secure].filter(Boolean))for(let a of r.items)delete a.item.hidden;Ms(t),Ku(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),It.screens.show("result",i),It.raid&&(It.raid.dispose(),It.raid=null)},i.result==="dead"?1400:300)};Q0(i=>{It.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),It.closeLoot())});var dh=performance.now(),xo=0,Nd=document.createElement("div");Nd.id="fps";document.body.appendChild(Nd);var Id=0,fh=0,ph=0;function Sm(i){requestAnimationFrame(Sm);let t=Math.min(.05,(i-dh)/1e3);Id++,fh+=i-dh,ph=Math.max(ph,i-dh),dh=i,fh>500&&(Nd.textContent=zi.fps?`${Math.round(Id*1e3/fh)} FPS \xB7 \u6700\u6162 ${ph.toFixed(0)} ms`:"",Id=fh=ph=0);let e=It.raid;if(e&&!e.ended){let n=It.screens.mode;!_e.locked&&!n&&!vo?(xo+=t,xo>.3&&It.screens.show("pause")):_e.locked&&(xo=0),It.screens.mode==="pause"||!_e.locked&&!It.screens.mode||e.update(t,_e.locked&&!It.screens.mode),$r.render(e,zi.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),$r.render(e,zi.post!==!1);else if(It.menu){let n=It.menu;n.t+=t*.04;let s=92/2,r=92/2,a=92*.18;n.cam.position.set(s+Math.cos(n.t)*a,2.2,r+Math.sin(n.t)*a),n.cam.lookAt(s+Math.cos(n.t+1.2)*a*1.6,1.6,r+Math.sin(n.t+1.2)*a*1.6),n.cam.updateMatrixWorld(),n.refl.render(Dn,n.scene,n.cam),Dn.render(n.scene,n.cam)}ep()}var _m=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=_m[Math.floor(Math.random()*_m.length)];var go=0,Nb=document.querySelector("#lbar b"),Ub=document.getElementById("lpct"),Fb=setInterval(()=>{go=Math.min(100,go+9+Math.random()*14),Nb.style.transform=`scaleX(${go/100})`,Ub.textContent=Math.round(go)+"%",go>=100&&(clearInterval(Fb),kb())},70);function kb(){yo(),Mm(),qr.style.opacity=0,setTimeout(()=>qr.classList.add("hidden"),350),It.toHideout(),addEventListener("pointerdown",()=>Sd(),{once:!0})}requestAnimationFrame(Sm);window.__app=It;It.input={mouse:_e,keys:ri,pressed:$n};})();
