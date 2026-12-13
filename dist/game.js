(()=>{var qg=Object.defineProperty;var $g=(i,t)=>{for(var e in t)qg(i,e,{get:t[e],enumerable:!0})};var Af=0,O0=1,Rf=2;var ja=1,sc=2,$r=3,As=0,Mn=1,fn=2,nr=0,Rs=1,oi=2,B0=3,z0=4,rc=5;var ir=100,Cf=101,Pf=102,If=103,Lf=104,ac=200,Df=201,oc=202,Nf=203,H0=204,G0=205,Ff=206,Uf=207,kf=208,Of=209,Bf=210,zf=211,Hf=212,Gf=213,Vf=214,Ml=0,Sl=1,Tl=2,Dr=3,wl=4,El=5,Al=6,Rl=7,to=0,Wf=1,Xf=2,zi=0,V0=1,W0=2,X0=3,eo=4,q0=5,$0=6,Y0=7,w0="attached",qf="detached",Z0=300,sr=301,rr=302,lc=303,cc=304,bs=1e3,Nn=1001,Cl=1002,_n=1003,$f=1004;var no=1005;var bn=1006,hc=1007;var gi=1008;var rn=1009,K0=1010,J0=1011,Yr=1012,uc=1013,Ii=1014,li=1015,xi=1016,dc=1017,fc=1018,ar=1020,Q0=35902,j0=35899,tu=1021,eu=1022,Jn=1023,ts=1026,is=1027,pc=1028,mc=1029,Cs=1030,gc=1031;var xc=1033,io=33776,so=33777,ro=33778,ao=33779,yc=35840,vc=35841,_c=35842,bc=35843,Mc=36196,Sc=37492,Tc=37496,wc=37488,Ec=37489,oo=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,Fc=37815,Uc=37816,kc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,Xc=36283,qc=36284,lo=36285,$c=36286;var Sa=2300,Pl=2301,_l=2302,E0=2303,A0=2400,R0=2401,C0=2402;var Yf=3200;var co=0,Zf=1,Li="",tn="srgb",Ta="srgb-linear",wa="linear",De="srgb";var bl=7680;var Kf=519,Jf=512,Qf=513,jf=514,nu=515,tp=516,ep=517,iu=518,su=519,np=35044;var ru="300 es",pi=2e3,Nr=2001;function Yg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=Ea("canvas");return i.style.display="block",i}var Gd={},Fr=null;function au(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=sp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=sp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _a(...i){let t=i.join(" ");t in Gd||(Gd[t]=!0,Yt(...i))}function rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ap={[Ml]:Ml,[Tl]:Al,[wl]:wl,[Dr]:El,[Sl]:Sl,[Al]:Tl,[Rl]:Rl,[El]:Dr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,Il=180/Math.PI;function or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Kg(i,t){return(i%t+t)%t}function jh(i,t,e){return(1-e)*i+e*t}function op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(i,t){if(t.constructor===Float32Array)return i;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qg(i,t){if(t.constructor===Float32Array)return i;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fu=class fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;var ut=fu,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==p||u!==d){let g=l*f+c*p+u*d+h*x;g<0&&(f=-f,p=-p,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,l=l*m+f*o,c=c*m+p*o,u=u*m+d*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+d*o,h=h*m+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-o*p,t[e+2]=c*d+u*p+o*f-l*h,t[e+3]=u*d-o*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return t0.copy(this).projectOnVector(t),this.sub(t0)}reflect(t){return this.sub(t0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var L=pu,t0=new L,Vd=new An,mu=class mu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],d=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],T=s[2],M=s[5],b=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*g+o*_+l*M,r[6]=a*m+o*v+l*b,r[1]=c*x+u*y+h*T,r[4]=c*g+u*_+h*M,r[7]=c*m+u*v+h*b,r[2]=f*x+p*y+d*T,r[5]=f*g+p*_+d*M,r[8]=f*m+p*v+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,d=e*h+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(e0.makeScale(t,e)),this}rotate(t){return _a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(e0.makeRotation(-t)),this}translate(t,e){return _a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(e0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var ee=mu,e0=new ee,Wd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ta]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ve=jg();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Ea("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t1=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(n0(s[a].image)):r.push(n0(s[a]))}else r=n0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function n0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var e1=0,i0=new L,Xn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=bn,a=gi,o=Jn,l=rn,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=or(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(i0).x}get height(){return this.source.getSize(i0).y}get depth(){return this.source.getSize(i0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Z0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Z0;Xn.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,T=(m+1)/2,M=(u+f)/4,b=(h+x)/4,S=(d+g)/4;return _>v&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=b/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var Re=gu,Dl=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ic=class ic{constructor(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,x=c*h;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=d*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n1,t,i1)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ms.crossVectors(n,ni),ms.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ms.crossVectors(n,ni)),ms.normalize(),Yo.crossVectors(ni,ms),s[0]=ms.x,s[4]=Yo.x,s[8]=ni.x,s[1]=ms.y,s[5]=Yo.y,s[9]=ni.y,s[2]=ms.z,s[6]=Yo.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],d=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],T=n[15],M=s[0],b=s[4],S=s[8],C=s[12],R=s[1],I=s[5],N=s[9],O=s[13],D=s[2],G=s[6],J=s[10],A=s[14],W=s[3],F=s[7],q=s[11],Q=s[15];return r[0]=a*M+o*R+l*D+c*W,r[4]=a*b+o*I+l*G+c*F,r[8]=a*S+o*N+l*J+c*q,r[12]=a*C+o*O+l*A+c*Q,r[1]=u*M+h*R+f*D+p*W,r[5]=u*b+h*I+f*G+p*F,r[9]=u*S+h*N+f*J+p*q,r[13]=u*C+h*O+f*A+p*Q,r[2]=d*M+x*R+g*D+m*W,r[6]=d*b+x*I+g*G+m*F,r[10]=d*S+x*N+g*J+m*q,r[14]=d*C+x*O+g*A+m*Q,r[3]=y*M+_*R+v*D+T*W,r[7]=y*b+_*I+v*G+T*F,r[11]=y*S+_*N+v*J+T*q,r[15]=y*C+_*O+v*A+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],y=l*p-c*f,_=o*p-c*h,v=o*f-l*h,T=a*p-c*u,M=a*f-l*u,b=a*h-o*u;return e*(x*y-g*_+m*v)-n*(d*y-g*T+m*M)+s*(d*_-x*T+m*b)-r*(d*v-x*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],y=e*o-n*a,_=e*l-s*a,v=e*c-r*a,T=n*l-s*o,M=n*c-r*o,b=s*c-r*l,S=u*x-h*d,C=u*g-f*d,R=u*m-p*d,I=h*g-f*x,N=h*m-p*x,O=f*m-p*g,D=y*O-_*N+v*I+T*R-M*C+b*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return t[0]=(o*O-l*N+c*I)*G,t[1]=(s*N-n*O-r*I)*G,t[2]=(x*b-g*M+m*T)*G,t[3]=(f*M-h*b-p*T)*G,t[4]=(l*R-a*O-c*C)*G,t[5]=(e*O-s*R+r*C)*G,t[6]=(g*v-d*b-m*_)*G,t[7]=(u*b-f*v+p*_)*G,t[8]=(a*N-o*R+c*S)*G,t[9]=(n*R-e*N-r*S)*G,t[10]=(d*M-x*v+m*y)*G,t[11]=(h*v-u*M-p*y)*G,t[12]=(o*C-a*I-l*S)*G,t[13]=(e*I-n*C+s*S)*G,t[14]=(x*_-d*T-g*y)*G,t[15]=(u*T-h*_+f*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,d=r*h,x=a*u,g=a*h,m=o*h,y=l*c,_=l*u,v=l*h,T=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*T,s[1]=(p+v)*T,s[2]=(d-_)*T,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(f+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+_)*b,s[9]=(g-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,u=1/o,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===pi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Nr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===pi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Nr)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ic.prototype.isMatrix4=!0;var Kt=ic,vr=new L,Ti=new Kt,n1=new L(0,0,0),i1=new L(1,1,1),ms=new L,Yo=new L,ni=new L,qd=new Kt,$d=new An,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s1=0,Yd=new L,_r=new An,Yi=new Kt,Zo=new L,da=new L,r1=new L,a1=new An,Zd=new L(1,0,0),Kd=new L(0,1,0),Jd=new L(0,0,1),Qd={type:"added"},o1={type:"removed"},br={type:"childadded",child:null},s0={type:"childremoved",child:null},Ge=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Fn,n=new An,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis(Jd,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis(Jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(da,Zo,this.up):Yi.lookAt(Zo,da,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Yi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),br.child=t,this.dispatchEvent(br),br.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),s0.child=t,this.dispatchEvent(s0),s0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,r1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,a1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new L(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function r0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Kg(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=r0(a,r,t+1/3),this.g=r0(a,r,t),this.b=r0(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ve.workingToColorSpace(Dn.copy(this),t),Math.round(fe(Dn.r*255,0,255))*65536+Math.round(fe(Dn.g*255,0,255))*256+Math.round(fe(Dn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=tn){ve.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Ko);let n=jh(gs.h,Ko.h,e),s=jh(gs.s,Ko.s,e),r=jh(gs.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Bt;Bt.NAMES=lp;var Ca=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mi=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new L,Zi=new L,a0=new L,Ki=new L,Mr=new L,Sr=new L,jd=new L,o0=new L,l0=new L,c0=new L,h0=new Re,u0=new Re,d0=new Re,_s=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),Zi.subVectors(n,e),a0.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Zi),l=wi.dot(a0),c=Zi.dot(Zi),u=Zi.dot(a0),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,d=(a*u-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return h0.setScalar(0),u0.setScalar(0),d0.setScalar(0),h0.fromBufferAttribute(t,e),u0.fromBufferAttribute(t,n),d0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(h0,r.x),a.addScaledVector(u0,r.y),a.addScaledVector(d0,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),Zi.subVectors(t,e),wi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),wi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,n),Sr.subVectors(r,n),o0.subVectors(t,n);let l=Mr.dot(o0),c=Sr.dot(o0);if(l<=0&&c<=0)return e.copy(n);l0.subVectors(t,s);let u=Mr.dot(l0),h=Sr.dot(l0);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Mr,a);c0.subVectors(t,r);let p=Mr.dot(c0),d=Sr.dot(c0);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Sr,o);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return jd.subVectors(r,s),o=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(jd,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),Qo.subVectors(this.max,fa),Tr.subVectors(t.a,fa),wr.subVectors(t.b,fa),Er.subVectors(t.c,fa),xs.subVectors(wr,Tr),ys.subVectors(Er,wr),Gs.subVectors(Tr,Er);let e=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Gs.z,Gs.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Gs.z,0,-Gs.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Gs.y,Gs.x,0];return!f0(e,Tr,wr,Er,Qo)||(e=[1,0,0,0,1,0,0,0,1],!f0(e,Tr,wr,Er,Qo))?!1:(jo.crossVectors(xs,ys),e=[jo.x,jo.y,jo.z],f0(e,Tr,wr,Er,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],Ei=new L,Jo=new Un,Tr=new L,wr=new L,Er=new L,xs=new L,ys=new L,Gs=new L,fa=new L,Qo=new L,jo=new L,Vs=new L;function f0(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ln=new L,tl=new ut,c1=0,Pe=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=np,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qg(t,this.array)}};var Pa=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ia=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},h1=new Un,pa=new L,p0=new L,Ai=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):h1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(p0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(p0)),this.expandByPoint(pa.copy(t.center).sub(p0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u1=0,fi=new Kt,m0=new Ge,Ar=new L,ii=new Un,ma=new Un,vn=new L,qe=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yg(t)?Ia:Pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return m0.lookAt(t),m0.updateMatrix(),this.applyMatrix4(m0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(ii.min,ma.min),ii.expandByPoint(vn),vn.addVectors(ii.max,ma.max),ii.expandByPoint(vn)):(ii.expandByPoint(ma.min),ii.expandByPoint(ma.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),vn.add(Ar)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let u=new L,h=new L,f=new L,p=new ut,d=new ut,x=new ut,g=new L,m=new L;function y(C,R,I){c[C]=c[R]=c[I]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),f.sub(u),d.sub(p),x.sub(p);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),o[C].add(g),o[R].add(g),o[I].add(g),l[C].add(m),l[R].add(m),l[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,R=_.length;C<R;++C){let I=_[C],N=I.start,O=I.count;for(let D=N,G=N+O;D<G;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new L,T=new L,M=new L,b=new L;function S(C){M.fromBufferAttribute(s,C),b.copy(M);let R=o[C];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),T.crossVectors(b,R);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[d++]=c[p++]}return new Pe(f,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var g0=new L,d1=new L,f1=new ee,si=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=g0.subVectors(n,e).cross(d1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(g0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f1.getNormalMatrix(t),s=this.coplanarPoint(g0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p1=0,Bi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Rs,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H0,this.blendDst=G0,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new L,x0=new L,el=new L,nl=new L,Br=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){x0.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(x0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(el),o=nl.dot(this.direction),l=-nl.dot(el),c=nl.lengthSq(),u=Math.abs(1-a*a),h,f,p,d;if(u>0)if(h=a*l-o,f=a*o-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(x0).addScaledVector(el,f),p}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(l),T=Math.abs(c),M=Math.abs(u),b,S,C,R,I,N,O,D,G,J,A,W;if(v>=T&&v>=M?(C=l,N=h,G=d,W=m,l>=0?(b=c,S=u,R=f,I=p,O=x,D=g,J=y,A=_):(b=u,S=c,R=p,I=f,O=g,D=x,J=_,A=y)):T>=M?(C=c,N=f,G=x,W=y,c>=0?(b=u,S=l,R=p,I=h,O=g,D=d,J=_,A=m):(b=l,S=u,R=h,I=p,O=d,D=g,J=m,A=_)):(C=u,N=p,G=g,W=_,u>=0?(b=l,S=c,R=h,I=f,O=d,D=x,J=m,A=y):(b=c,S=l,R=f,I=h,O=x,D=d,J=y,A=m)),C===0)return null;let F=b/C,q=S/C,Q=1/C,ht=R-F*N,V=I-q*N,k=O-F*G,K=D-q*G,tt=J-F*W,ct=A-q*W,it=tt*K-ct*k,pt=ht*ct-V*tt,re=k*V-K*ht;if(s){if(it<0||pt<0||re<0)return null}else if((it<0||pt<0||re<0)&&(it>0||pt>0||re>0))return null;let Ft=it+pt+re;if(Ft===0)return null;let ae=Q*(it*N+pt*G+re*W);return(Ft>0?ae<0:ae>0)?null:this.at(ae/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new Kt,Ws=new Br,il=new Ai,ef=new L,sl=new L,rl=new L,al=new L,y0=new L,ol=new L,nf=new L,ll=new L,Zt=class extends Ge{constructor(t=new qe,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(y0.fromBufferAttribute(h,t),a?ol.addScaledVector(y0,u):ol.addScaledVector(y0.sub(e),u))}e.add(ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(il.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(il,ef)===null||Ws.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,T=_;v<T;v+=3){let M=o.getX(v),b=o.getX(v+1),S=o.getX(v+2);s=cl(this,m,t,n,c,u,h,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=cl(this,a,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,T=_;v<T;v+=3){let M=v,b=v+1,S=v+2;s=cl(this,m,t,n,c,u,h,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=cl(this,a,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function m1(i,t,e,n,s,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===As,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,al);let u=m1(i,t,e,n,sl,rl,al,nf);if(u){let h=new L;_s.getBarycoord(nf,sl,rl,al,h),s&&(u.uv=_s.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(u.uv1=_s.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(u.normal=_s.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};_s.getNormal(sl,rl,al,f.normal),u.face=f,u.barycoord=h}return u}var ga=new Re,sf=new Re,rf=new Re,g1=new Re,af=new Kt,hl=new L,v0=new Ai,of=new Kt,_0=new Br,La=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=w0,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hl),this.boundingBox.expandByPoint(hl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hl),this.boundingSphere.expandByPoint(hl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),v0.copy(this.boundingSphere),v0.applyMatrix4(s),t.ray.intersectsSphere(v0)!==!1&&(of.copy(s).invert(),_0.copy(t.ray).applyMatrix4(of),!(this.boundingBox!==null&&_0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===w0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;sf.fromBufferAttribute(s.attributes.skinIndex,t),rf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ga.copy(e),e.set(0,0,0,0)):(ga.set(e.x,e.y,e.z,1),e.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rf.getComponent(r);if(a!==0){let o=sf.getComponent(r);af.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(g1.copy(ga).applyMatrix4(af),a)}}return e.isVector4&&(e.w=ga.w),e.applyMatrix4(this.bindMatrixInverse)}},zr=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ms=class extends Xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_n,u=_n,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new Kt,x1=new Kt,Da=class i{constructor(t=[],e=[]){this.uuid=or(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:x1;lf.multiplyMatrices(o,e[r]),lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ms(e,t,t,Jn,li);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Yt("Skeleton: No bone found with UUID:",r),a=new zr),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Hr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Kt,cf=new Kt,ul=[],hf=new Un,y1=new Kt,xa=new Zt,ya=new Ai,kn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),hf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),ya.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),cf.multiplyMatrices(n,Rr),xa.matrixWorld=cf,xa.raycast(t,ul);for(let a=0,o=ul.length;a<o;a++){let l=ul[a];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,pc,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new Ai,v1=new ut(.5,.5),dl=new L,Ss=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,p-u,m-d,T-y).normalize(),s[1].setComponents(c+a,p+u,m+d,T+y).normalize(),s[2].setComponents(c+o,p+h,m+x,T+_).normalize(),s[3].setComponents(c-o,p-h,m-x,T-_).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,p-f,m-g,T-v).normalize();else if(s[4].setComponents(c-l,p-f,m-g,T-v).normalize(),e===pi)s[5].setComponents(c+l,p+f,m+g,T+v).normalize();else if(e===Nr)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=v1.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=new Kt,Fl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(uf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ul=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},df=new Kt,P0=new Br,fl=new Ai,pl=new L,Na=class extends Ge{constructor(t=new qe,e=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;df.copy(s).invert(),P0.copy(t.ray).applyMatrix4(df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let g=c.getX(d);pl.fromBufferAttribute(h,g),ff(pl,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let d=f,x=p;d<x;d++)pl.fromBufferAttribute(h,d),ff(pl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ff(i,t,e,n,s,r,a){let o=P0.distanceSqToPoint(i);if(o<e){let l=new L;P0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fa=class extends Xn{constructor(t=[],e=sr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends Xn{constructor(t,e,n=Ii,s,r,a,o=_n,l=_n,c,u=ts,h=1){if(u!==ts&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends Ri{constructor(t,e=Ii,n=sr,s,r,a=_n,o=_n,l,c=ts){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function d(x,g,m,y,_,v,T,M,b,S,C){let R=v/b,I=T/S,N=v/2,O=T/2,D=M/2,G=b+1,J=S+1,A=0,W=0,F=new L;for(let q=0;q<J;q++){let Q=q*I-O;for(let ht=0;ht<G;ht++){let V=ht*R-N;F[x]=V*y,F[g]=Q*_,F[m]=D,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=M>0?1:-1,u.push(F.x,F.y,F.z),h.push(ht/b),h.push(1-q/S),A+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<b;Q++){let ht=f+Q+G*q,V=f+Q+G*(q+1),k=f+(Q+1)+G*(q+1),K=f+(Q+1)+G*q;l.push(ht,V,K),l.push(V,k,K),W+=6}o.addGroup(p,W,C),p+=W,f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$s=class i extends qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,d=n*2+r,x=s+1,g=new L,m=new L;for(let y=0;y<=d;y++){let _=0,v=0,T=0,M=0;if(y<=n){let C=y/n,R=C*Math.PI/2;v=-u-t*Math.cos(R),T=t*Math.sin(R),M=-t*Math.cos(R),_=C*h}else if(y<=n+r){let C=(y-n)/r;v=-u+C*e,T=t,M=0,_=h+C*f}else{let C=(y-n-r)/n,R=C*Math.PI/2;v=u+t*Math.sin(R),T=t*Math.cos(R),M=t*Math.sin(R),_=h+f+C*h}let b=Math.max(0,Math.min(1,_/p)),S=0;y===0?S=.5/s:y===d&&(S=-.5/s);for(let C=0;C<=s;C++){let R=C/s,I=R*Math.PI*2,N=Math.sin(I),O=Math.cos(I);m.x=-T*O,m.y=v,m.z=T*N,o.push(m.x,m.y,m.z),g.set(-T*O,M,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,b)}if(y>0){let C=(y-1)*x;for(let R=0;R<s;R++){let I=C+R,N=C+R+1,O=y*x+R,D=y*x+R+1;a.push(I,N,O),a.push(N,D,O)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ys=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function y(){let v=new L,T=new L,M=0,b=(e-t)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,D=O*l+o,G=Math.sin(D),J=Math.cos(D);T.x=I*G,T.y=-R*n+g,T.z=I*J,h.push(T.x,T.y,T.z),v.set(G,b,J).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-R),C.push(d++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],I=x[C+1][S],N=x[C+1][S+1],O=x[C][S+1];(t>0||C!==0)&&(u.push(R,I,O),M+=3),(e>0||C!==r-1)&&(u.push(I,N,O),M+=3)}c.addGroup(m,M,0),m+=M}function _(v){let T=d,M=new ut,b=new L,S=0,C=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),d++;let I=d;for(let N=0;N<=s;N++){let D=N/s*l+o,G=Math.cos(D),J=Math.sin(D);b.x=C*J,b.y=g*R,b.z=C*G,h.push(b.x,b.y,b.z),f.push(0,R,0),M.x=G*.5+.5,M.y=J*.5*R+.5,p.push(M.x,M.y),d++}for(let N=0;N<s;N++){let O=T+N,D=I+N;v===!0?u.push(D,D+1,O):u.push(D+1,D,O),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kl=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new L,v=new L,T=new L;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],v),p(e[M+2],T),l(_,v,T,y)}function l(y,_,v,T){let M=T+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let C=y.clone().lerp(v,S/M),R=_.clone().lerp(v,S/M),I=M-S;for(let N=0;N<=I;N++)N===0&&S===M?b[S][N]=C:b[S][N]=C.clone().lerp(R,N/I)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let R=Math.floor(C/2);C%2===0?(f(b[S][R+1]),f(b[S+1][R]),f(b[S][R])):(f(b[S][R+1]),f(b[S+1][R+1]),f(b[S+1][R]))}}function c(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;a.push(v,1-T)}d(),h()}function h(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],T=a[y+4],M=Math.max(_,v,T),b=Math.min(_,v,T);M>.9&&b<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function d(){let y=new L,_=new L,v=new L,T=new L,M=new ut,b=new ut,S=new ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),b.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(y).add(_).add(v).divideScalar(3);let I=g(T);x(M,R+0,y,I),x(b,R+2,_,I),x(S,R+4,v,I)}}function x(y,_,v,T){T<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Kt;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pf=new L,mf=new L,b0=new lu,M0=new lu,S0=new lu,Vr=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),b0.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,d,x,g),M0.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,d,x,g),S0.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,d,x,g)}else this.curveType==="catmullrom"&&(b0.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),M0.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),S0.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(b0.calc(l),M0.calc(l),S0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function _1(i,t){let e=1-i;return e*e*t}function b1(i,t){return 2*(1-i)*i*t}function M1(i,t){return i*i*t}function ba(i,t,e,n){return _1(i,t)+b1(i,e)+M1(i,n)}function S1(i,t){let e=1-i;return e*e*e*t}function T1(i,t){let e=1-i;return 3*e*e*i*t}function w1(i,t){return 3*(1-i)*i*i*t}function E1(i,t){return i*i*i*t}function Ma(i,t,e,n,s){return S1(i,t)+T1(i,e)+w1(i,n)+E1(i,s)}var Oa=class extends ri{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends ri{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y),Ma(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends ri{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends ri{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends ri{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends ri{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y),ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gf(o,l.x,c.x,u.x,h.x),gf(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Vr,CubicBezierCurve:Oa,CubicBezierCurve3:Bl,EllipseCurve:Gr,LineCurve:Ba,LineCurve3:zl,QuadraticBezierCurve:za,QuadraticBezierCurve3:Ha,SplineCurve:Ga}),Gl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zs=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ba(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new za(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Oa(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ks=class extends Zs{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zs().fromJSON(s))}return this}};function A1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=L1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Va(r,a,e,o,l,c,0),a}function cp(i,t,e,n,s){let r;if(s===V1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xf(a/n|0,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(Xa(r),r=r.next),r}function Js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||nn(e.prev,e,e.next)===0)){if(Xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&k1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?C1(i,n,s,r):R1(i)){t.push(l.i,i.i,c.i),Xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=P1(Js(i),t),Va(i,t,e,n,s,r,2)):a===2&&I1(i,t,e,n,s,r):Va(Js(i),t,e,n,s,r,1);break}}}function R1(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&va(s,o,r,l,a,c,d.x,d.y)&&nn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function C1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),m=I0(p,d,t,e,n),y=I0(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==a&&va(o,u,l,h,c,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=d&&v.y<=g&&v!==s&&v!==a&&va(o,u,l,h,c,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=g&&_!==s&&_!==a&&va(o,u,l,h,c,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=d&&v.y<=g&&v!==s&&v!==a&&va(o,u,l,h,c,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function P1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&up(n,e,e.next,s)&&Wa(n,s)&&Wa(s,n)&&(t.push(n.i,e.i,s.i),Xa(e),Xa(e.next),e=i=s),e=e.next}while(e!==i);return Js(e)}function I1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z1(a,o)){let l=dp(a,o);a=Js(a,a.next),l=Js(l,l.next),Va(a,t,e,n,s,r,0),Va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function L1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(B1(c))}s.sort(D1);for(let r=0;r<s.length;r++)e=N1(s[r],e);return e}function D1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function N1(i,t){let e=F1(i,t);if(!e)return t;let n=dp(e,i);return Js(n,n.next),Js(e,e.next)}function F1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Wa(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&U1(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function U1(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function k1(i,t,e,n){let s=i;do s.z===0&&(s.z=I0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O1(s)}function O1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function I0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function va(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hp(i,t,e,n,s,r,a,o)}function z1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H1(i,t)&&(Wa(i,t)&&Wa(t,i)&&G1(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Wr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function up(i,t,e,n){let s=gl(nn(i,t,e)),r=gl(nn(i,t,n)),a=gl(nn(e,n,i)),o=gl(nn(e,n,t));return!!(s!==r&&a!==o||s===0&&ml(i,e,t)||r===0&&ml(i,n,t)||a===0&&ml(e,i,n)||o===0&&ml(e,t,n))}function ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gl(i){return i>0?1:i<0?-1:0}function H1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&up(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wa(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function G1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dp(i,t){let e=L0(i.i,i.x,i.y),n=L0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xf(i,t,e,n){let s=L0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function L0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var D0=class{static triangulate(t,e,n=2){return A1(t,e,n)}},qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yf(t),vf(n,t);let a=t.length;e.forEach(yf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vf(n,e[l]);let o=D0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class i extends qe{constructor(t=new Ks([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:W1,_,v=!1,T,M,b,S;if(m){_=m.getSpacedPoints(u),v=!0,f=!1;let ot=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ot),M=new L,b=new L,S=new L}f||(g=0,p=0,d=0,x=0);let C=o.extractPoints(c),R=C.shape,I=C.holes;if(!qs.isClockWise(R)){R=R.reverse();for(let ot=0,xt=I.length;ot<xt;ot++){let mt=I[ot];qs.isClockWise(mt)&&(I[ot]=mt.reverse())}}function O(ot){let mt=10000000000000001e-36,It=ot[0];for(let At=1;At<=ot.length;At++){let se=At%ot.length,Ht=ot[se],me=Ht.x-It.x,ge=Ht.y-It.y,Ae=me*me+ge*ge,z=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(It.x),Math.abs(It.y)),an=mt*z*z;if(Ae<=an){ot.splice(se,1),At--;continue}It=Ht}}O(R),I.forEach(O);let D=I.length,G=R;for(let ot=0;ot<D;ot++){let xt=I[ot];R=R.concat(xt)}function J(ot,xt,mt){return xt||jt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(xt,mt)}let A=R.length;function W(ot,xt,mt){let It,At,se,Ht=ot.x-xt.x,me=ot.y-xt.y,ge=mt.x-ot.x,Ae=mt.y-ot.y,z=Ht*Ht+me*me,an=Ht*Ae-me*ge;if(Math.abs(an)>Number.EPSILON){let de=Math.sqrt(z),ze=Math.sqrt(ge*ge+Ae*Ae),Tt=xt.x-me/de,sn=xt.y+Ht/de,$t=mt.x-Ae/ze,te=mt.y+ge/ze,P=(($t-Tt)*Ae-(te-sn)*ge)/(Ht*Ae-me*ge);It=Tt+Ht*P-ot.x,At=sn+me*P-ot.y;let w=It*It+At*At;if(w<=2)return new ut(It,At);se=Math.sqrt(w/2)}else{let de=!1;Ht>Number.EPSILON?ge>Number.EPSILON&&(de=!0):Ht<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(me)===Math.sign(Ae)&&(de=!0),de?(It=-me,At=Ht,se=Math.sqrt(z)):(It=Ht,At=me,se=Math.sqrt(z/2))}return new ut(It/se,At/se)}let F=[];for(let ot=0,xt=G.length,mt=xt-1,It=ot+1;ot<xt;ot++,mt++,It++)mt===xt&&(mt=0),It===xt&&(It=0),F[ot]=W(G[ot],G[mt],G[It]);let q=[],Q,ht=F.concat();for(let ot=0,xt=D;ot<xt;ot++){let mt=I[ot];Q=[];for(let It=0,At=mt.length,se=At-1,Ht=It+1;It<At;It++,se++,Ht++)se===At&&(se=0),Ht===At&&(Ht=0),Q[It]=W(mt[It],mt[se],mt[Ht]);q.push(Q),ht=ht.concat(Q)}let V;if(g===0)V=qs.triangulateShape(G,I);else{let ot=[],xt=[];for(let mt=0;mt<g;mt++){let It=mt/g,At=p*Math.cos(It*Math.PI/2),se=d*Math.sin(It*Math.PI/2)+x;for(let Ht=0,me=G.length;Ht<me;Ht++){let ge=J(G[Ht],F[Ht],se);pt(ge.x,ge.y,-At),It===0&&ot.push(ge)}for(let Ht=0,me=D;Ht<me;Ht++){let ge=I[Ht];Q=q[Ht];let Ae=[];for(let z=0,an=ge.length;z<an;z++){let de=J(ge[z],Q[z],se);pt(de.x,de.y,-At),It===0&&Ae.push(de)}It===0&&xt.push(Ae)}}V=qs.triangulateShape(ot,xt)}let k=V.length,K=d+x;for(let ot=0;ot<A;ot++){let xt=f?J(R[ot],ht[ot],K):R[ot];v?(b.copy(T.normals[0]).multiplyScalar(xt.x),M.copy(T.binormals[0]).multiplyScalar(xt.y),S.copy(_[0]).add(b).add(M),pt(S.x,S.y,S.z)):pt(xt.x,xt.y,0)}for(let ot=1;ot<=u;ot++)for(let xt=0;xt<A;xt++){let mt=f?J(R[xt],ht[xt],K):R[xt];v?(b.copy(T.normals[ot]).multiplyScalar(mt.x),M.copy(T.binormals[ot]).multiplyScalar(mt.y),S.copy(_[ot]).add(b).add(M),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,h/u*ot)}for(let ot=g-1;ot>=0;ot--){let xt=ot/g,mt=p*Math.cos(xt*Math.PI/2),It=d*Math.sin(xt*Math.PI/2)+x;for(let At=0,se=G.length;At<se;At++){let Ht=J(G[At],F[At],It);pt(Ht.x,Ht.y,h+mt)}for(let At=0,se=I.length;At<se;At++){let Ht=I[At];Q=q[At];for(let me=0,ge=Ht.length;me<ge;me++){let Ae=J(Ht[me],Q[me],It);v?pt(Ae.x,Ae.y+_[u-1].y,_[u-1].x+mt):pt(Ae.x,Ae.y,h+mt)}}}tt(),ct();function tt(){let ot=s.length/3;if(f){let xt=0,mt=A*xt;for(let It=0;It<k;It++){let At=V[It];re(At[2]+mt,At[1]+mt,At[0]+mt)}xt=u+g*2,mt=A*xt;for(let It=0;It<k;It++){let At=V[It];re(At[0]+mt,At[1]+mt,At[2]+mt)}}else{for(let xt=0;xt<k;xt++){let mt=V[xt];re(mt[2],mt[1],mt[0])}for(let xt=0;xt<k;xt++){let mt=V[xt];re(mt[0]+A*u,mt[1]+A*u,mt[2]+A*u)}}n.addGroup(ot,s.length/3-ot,0)}function ct(){let ot=s.length/3,xt=0;it(G,xt),xt+=G.length;for(let mt=0,It=I.length;mt<It;mt++){let At=I[mt];it(At,xt),xt+=At.length}n.addGroup(ot,s.length/3-ot,1)}function it(ot,xt){let mt=ot.length;for(;--mt>=0;){let It=mt,At=mt-1;At<0&&(At=ot.length-1);for(let se=0,Ht=u+g*2;se<Ht;se++){let me=A*se,ge=A*(se+1),Ae=xt+It+me,z=xt+At+me,an=xt+At+ge,de=xt+It+ge;Ft(Ae,z,an,de)}}}function pt(ot,xt,mt){l.push(ot),l.push(xt),l.push(mt)}function re(ot,xt,mt){ae(ot),ae(xt),ae(mt);let It=s.length/3,At=y.generateTopUV(n,s,It-3,It-2,It-1);ue(At[0]),ue(At[1]),ue(At[2])}function Ft(ot,xt,mt,It){ae(ot),ae(xt),ae(It),ae(xt),ae(mt),ae(It);let At=s.length/3,se=y.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);ue(se[0]),ue(se[1]),ue(se[3]),ue(se[1]),ue(se[2]),ue(se[3])}function ae(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ue(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return X1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,t.options)}},W1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-h),new ut(f,1-d),new ut(x,1-m)]:[new ut(o,1-l),new ut(u,1-h),new ut(p,1-d),new ut(g,1-m)]}};function X1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends qe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new L,f=new ut,p=new L,d=new L,x=new L,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),T=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*v,h.y=t[M].y,h.z=t[M].x*T,a.push(h.x,h.y,h.z),f.x=y/e,f.y=M/(t.length-1),o.push(f.x,f.y);let b=l[3*M+0]*v,S=l[3*M+1],C=l[3*M+0]*T;c.push(b,S,C)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,T=v,M=v+t.length,b=v+t.length+1,S=v+1;r.push(T,M,S),r.push(b,S,M)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},js=class i extends kl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*f-a;for(let _=0;_<c;_++){let v=_*h-r;d.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,v=y+c*(m+1),T=y+1+c*(m+1),M=y+1+c*m;p.push(_,v,M),p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qa=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,f=(e-t)/s,p=new L,d=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,u.push(d.x,d.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,T=y+n+2,M=y+1;o.push(_,v,M),o.push(v,T,M)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,f=new L,p=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=a+_*o,T=t*Math.cos(v),M=Math.sqrt(t*t-T*T),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=s+C*r;h.x=-M*Math.cos(R),h.y=T,h.z=M*Math.sin(R),d.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(C+b,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=u[m][y+1],v=u[m][y],T=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&p.push(_,v,M),(m!==n-1||l<Math.PI)&&p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new L,p=new L,d=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qr=class i extends qe{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],h=new L,f=new L,p=new L,d=new L,x=new L,g=new L,m=new L;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;y(v,r,a,t,p),y(v+.01,r,a,t,d),g.subVectors(d,p),m.addVectors(d,p),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let T=0;T<=s;++T){let M=T/s*Math.PI*2,b=-e*Math.cos(M),S=e*Math.sin(M);h.x=p.x+(b*m.x+S*x.x),h.y=p.y+(b*m.y+S*x.y),h.z=p.z+(b*m.z+S*x.z),l.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),c.push(f.x,f.y,f.z),u.push(_/n),u.push(T/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let T=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;o.push(T,M,S),o.push(M,b,S)}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2));function y(_,v,T,M,b){let S=Math.cos(_),C=Math.sin(_),R=T/v*_,I=Math.cos(R);b.x=M*(2+I)*.5*S,b.y=M*(2+I)*C*.5,b.z=M*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},$a=class i extends qe{constructor(t=new Ha(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ut,u=new L,h=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){u=t.getPointAt(_/e,u);let v=a.normals[_],T=a.binormals[_];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,S=Math.sin(b),C=-Math.cos(b);l.x=C*v.x+S*T.x,l.y=C*v.y+S*T.y,l.z=C*v.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let T=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;d.push(T,M,S),d.push(M,b,S)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_f(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var fp={clone:lr,merge:On},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=q1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vl=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wl=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:A0,endingEnd:A0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case R0:r=t,o=2*e-n;break;case C0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case R0:a=t,l=2*n-e;break;case C0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,g=x*d,m=-f*g+2*f*x-f*d,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,_=(-1-p)*g+(1.5+p)*x+.5*d,v=p*g-p*x;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+y*a[c+T]+_*a[l+T]+v*a[h+T];return r}},$l=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Yl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=p*f+d*2,y=h[m],_=h[m+1],v=t*f+d*2,T=u[v],M=u[v+1],b=K1(n,e,y,T,s);r[d]=pp(b,x,_,M,g)}return r}};function pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Z1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function K1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Z1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xl(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case E0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return E0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xl(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xl(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let d=0;d!==n;++d){let x=e[h+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Pl;var ws=class extends ai{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Sa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="color";var Jl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="number";var Ql=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Za=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ai{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Sa;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},es=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},T0=new Kt,Sf=new L,Tf=new L,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){T0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(T0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(T0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=new L,vl=new An,ki=new L,Ja=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yl,vl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,vl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yl,vl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,vl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new L,wf=new ut,Ef=new ut,en=class extends Ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Ef),e.subVectors(Ef,wf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var N0=class extends Ka{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new N0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ci=class extends Ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},F0=class extends Ka{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new F0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Qa=class extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Pr=-90,Ir=1,er=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new en(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new en(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new en(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new en(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new en(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},nc=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",J1=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Q1="[^"+hu.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",uu),tx=/(WCOD+)?/.source.replace("WCOD",Q1),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),ix=new RegExp("^"+j1+tx+ex+nx+"$"),sx=["material","materials","bones","map"],U0=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=U0;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var xu=class xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xu.prototype.isMatrix2=!0;var k0=xu;function du(i,t,e,n){let s=rx(n);switch(e){case tu:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case eu:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case _c:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:case wc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case oo:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(i){switch(i){case rn:case K0:return{byteLength:1,components:1};case Yr:case J0:case xi:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Ii:case uc:case li:return{byteLength:4,components:1};case Q0:case j0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fx(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<h.length;p++){let d=h[f],x=h[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,d=h.length;p<d;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,uy=`uniform sampler2D dfgLUT;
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
}`,dy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sy=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform float backgroundBlurriness;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:yx,alphatest_pars_fragment:vx,aomap_fragment:_x,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:Tx,beginnormal_vertex:wx,bsdfs:Ex,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:Ux,common:kx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:zx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Gx,colorspace_fragment:Vx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:$x,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:ry,envmap_vertex:Zx,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:jx,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ey,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:sy,lights_toon_fragment:ay,lights_toon_pars_fragment:oy,lights_phong_fragment:ly,lights_phong_pars_fragment:cy,lights_physical_fragment:hy,lights_physical_pars_fragment:uy,lights_fragment_begin:dy,lights_fragment_maps:fy,lights_fragment_end:py,lightprobes_pars_fragment:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:vy,map_fragment:_y,map_pars_fragment:by,map_particle_fragment:My,map_particle_pars_fragment:Sy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:wy,morphinstance_vertex:Ey,morphcolor_vertex:Ay,morphnormal_vertex:Ry,morphtarget_pars_vertex:Cy,morphtarget_vertex:Py,normal_fragment_begin:Iy,normal_fragment_maps:Ly,normal_pars_fragment:Dy,normal_pars_vertex:Ny,normal_vertex:Fy,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:Oy,clearcoat_pars_fragment:By,iridescence_pars_fragment:zy,opaque_fragment:Hy,packing:Gy,premultiplied_alpha_fragment:Vy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:qy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Jy,shadowmask_pars_fragment:Qy,skinbase_vertex:jy,skinning_pars_vertex:tv,skinning_vertex:ev,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:av,transmission_fragment:ov,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:hv,uv_vertex:uv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:xv,cube_frag:yv,depth_vert:vv,depth_frag:_v,distance_vert:bv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:Tv,linedashed_vert:wv,linedashed_frag:Ev,meshbasic_vert:Av,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Iv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Nv,meshphong_vert:Fv,meshphong_frag:Uv,meshphysical_vert:kv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:zv,points_vert:Hv,points_frag:Gv,shadow_vert:Vv,shadow_frag:Wv,sprite_vert:Xv,sprite_frag:qv},Ct={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Gi={basic:{uniforms:On([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:On([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:On([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:On([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:On([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:On([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:On([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:On([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:On([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:On([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:On([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:On([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:On([Ct.lights,Ct.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Gi.physical={uniforms:On([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Yc={r:0,b:0,g:0},$v=new Kt,Op=new ee;Op.set(-1,0,0,0,1,0,0,0,1);function Yv(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function d(y){let _=!1,v=p(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let v=p(_);v&&v.isCubeTexture?(c===void 0&&(c=new Zt(new cn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:lr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==De,(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new ke(2,2),new un({name:"BackgroundMaterial",uniforms:lr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,_){y.getRGB(Yc,cu(i)),e.buffers.color.setClear(Yc.r,Yc.g,Yc.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:d,addToRenderList:x,dispose:m}}function Zv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,N,O,D,G){let J=!1,A=h(I,D,O,N);r!==A&&(r=A,c(r.object)),J=p(I,D,O,G),J&&d(I,D,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(I,N,O,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,O,D){let G=D.wireframe===!0,J=n[N.id];J===void 0&&(J={},n[N.id]=J);let A=I.isInstancedMesh===!0?I.id:0,W=J[A];W===void 0&&(W={},J[A]=W);let F=W[O.id];F===void 0&&(F={},W[O.id]=F);let q=F[G];return q===void 0&&(q=f(l()),F[G]=q),q}function f(I){let N=[],O=[],D=[];for(let G=0;G<e;G++)N[G]=0,O[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:D,object:I,attributes:{},index:null}}function p(I,N,O,D){let G=r.attributes,J=N.attributes,A=0,W=O.getAttributes();for(let F in W)if(W[F].location>=0){let Q=G[F],ht=J[F];if(ht===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),Q===void 0||Q.attribute!==ht||ht&&Q.data!==ht.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function d(I,N,O,D){let G={},J=N.attributes,A=0,W=O.getAttributes();for(let F in W)if(W[F].location>=0){let Q=J[F];Q===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let ht={};ht.attribute=Q,Q&&Q.data&&(ht.data=Q.data),G[F]=ht,A++}r.attributes=G,r.attributesNum=A,r.index=D}function x(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let O=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;O[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),G[I]!==N&&(i.vertexAttribDivisor(I,N),G[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,D=N.length;O<D;O++)N[O]!==I[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function _(I,N,O,D,G,J,A){A===!0?i.vertexAttribIPointer(I,N,O,G,J):i.vertexAttribPointer(I,N,O,D,G,J)}function v(I,N,O,D){x();let G=D.attributes,J=O.getAttributes(),A=N.defaultAttributeValues;for(let W in J){let F=J[W];if(F.location>=0){let q=G[W];if(q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let Q=q.normalized,ht=q.itemSize,V=t.get(q);if(V===void 0)continue;let k=V.buffer,K=V.type,tt=V.bytesPerElement,ct=K===i.INT||K===i.UNSIGNED_INT||q.gpuType===uc;if(q.isInterleavedBufferAttribute){let it=q.data,pt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,re=q.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Ft=0;Ft<F.locationSize;Ft++)m(F.location+Ft,it.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<F.locationSize;Ft++)g(F.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Ft=0;Ft<F.locationSize;Ft++)_(F.location+Ft,ht/F.locationSize,K,Q,pt*tt,(re+ht/F.locationSize*Ft)*tt,ct)}else{if(q.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)m(F.location+it,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<F.locationSize;it++)g(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,k);for(let it=0;it<F.locationSize;it++)_(F.location+it,ht/F.locationSize,K,Q,ht*tt,ht/F.locationSize*it*tt,ct)}}else if(A!==void 0){let Q=A[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(F.location,Q);break;case 3:i.vertexAttrib3fv(F.location,Q);break;case 4:i.vertexAttrib4fv(F.location,Q);break;default:i.vertexAttrib1fv(F.location,Q)}}}}y()}function T(){C();for(let I in n){let N=n[I];for(let O in N){let D=N[O];for(let G in D){let J=D[G];for(let A in J)u(J[A].object),delete J[A];delete D[G]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let D=N[O];for(let G in D){let J=D[G];for(let A in J)u(J[A].object),delete J[A];delete D[G]}}delete n[I.id]}function b(I){for(let N in n){let O=n[N];for(let D in O){let G=O[D];if(G[I.id]===void 0)continue;let J=G[I.id];for(let A in J)u(J[A].object),delete J[A];delete G[I.id]}}}function S(I){for(let N in n){let O=n[N],D=I.isInstancedMesh===!0?I.id:0,G=O[D];if(G!==void 0){for(let J in G){let A=G[J];for(let W in A)u(A[W].object),delete A[W];delete G[J]}delete O[D],Object.keys(O).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Kv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==rn&&b!==li&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:T,samples:M}}function Qv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||d===null||d.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(d,f,_,p);for(let T=0;T!==_;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,d){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=p;_!==x;++_,v+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Kr=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:nr});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=bn),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gp=256,jv=3,t_=20,Bp=256,zp=16,e_=3,n_=new L,i_=new Bt,Jr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new Zt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=n_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(i_));let g=new er(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gp,op(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xp(t,!1,!1),n=Math.log2(t)-jv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===sr||t.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-e_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function xp(i,t,e){return new Kr(i,{minFilter:gi,generateMipmaps:t,type:xi,colorSpace:Ta,depthBuffer:e})}function fo(i,t,e){return new un({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Mn,blending:nr,depthTest:!1,depthWrite:!1})}function s_(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function r_(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function a_(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function yp(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===lc||p===cc)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Kr(d.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===lc||p===cc,x=p===sr||p===rr;if(d||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Jr(i)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return d&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Jr(i)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===lc?f.mapping=sr:p===cc&&(f.mapping=rr),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function l_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_a("WebGLRenderer: "+n+" extension not supported."),s}}}function c_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Ia:Pa,v=new _(Math.ceil(y/3)*6,1),T=v.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,C=0;S<y;S+=3){let R=b[S+0],I=b[S+1],N=b[S+2];T[C++]=R,T[C++]=I,T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=R}}else{m=g.version;for(let b=0,S=0;b<y;b+=3){let C=b+0,R=b+1,I=b+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=I,T[S++]=I,T[S++]=C}}v.version=m;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function f(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function h_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function u_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d_(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*T*4*h),b=new Aa(M,v,T,h);b.type=li,b.needsUpdate=!0;let S=_*4;for(let R=0;R<h;R++){let I=g[R],N=m[R],O=y[R],D=v*T*4*R;for(let G=0;G<I.count;G++){let J=G*S;p===!0&&(s.fromBufferAttribute(I,G),M[D+J+0]=s.x,M[D+J+1]=s.y,M[D+J+2]=s.z,M[D+J+3]=0),d===!0&&(s.fromBufferAttribute(N,G),M[D+J+4]=s.x,M[D+J+5]=s.y,M[D+J+6]=s.z,M[D+J+7]=0),x===!0&&(s.fromBufferAttribute(O,G),M[D+J+8]=s.x,M[D+J+9]=s.y,M[D+J+10]=s.z,M[D+J+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new ut(v,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var p_={[V0]:"LINEAR_TONE_MAPPING",[W0]:"REINHARD_TONE_MAPPING",[X0]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[$0]:"AGX_TONE_MAPPING",[Y0]:"NEUTRAL_TONE_MAPPING",[q0]:"CUSTOM_TONE_MAPPING"};function m_(i,t,e,n,s,r){let a=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new qe;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Zt(u,h),p=new Ci(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,y=null,_=[],v=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(T,M)}},this.setEffects=function(T){_=T,v=_.length>0&&_[0].isRenderPass===!0;let M=a.width,b=a.height;_.length>0&&o===null&&(o=new Ze(M,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(M,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ri(M,b),r===!0&&(c.format=is,c.type=ar)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(M,b),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,M){if(g||T.toneMapping===zi&&_.length===0)return!1;if(y=M,M!==null){let b=M.width,S=M.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return v===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(T,M){T.toneMapping=m,g=!0;let b=a,S=o;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(T,S,b,M),R.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(d!==T.outputColorSpace||x!==T.toneMapping){d=T.outputColorSpace,x=T.toneMapping,h.defines={},ve.getTransfer(d)===De&&(h.defines.SRGB_TRANSFER="");let C=p_[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(y),T.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Hp=new Xn,Gp=new Ri(1,1),Vp=new Ua(1),Wp=new Aa,Xp=new Nl,qp=new Fa,_p=[],bp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),Tp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Tp.set(n),i.uniformMatrix2fv(this.addr,!1,Tp),mn(e,n)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),mn(e,n)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),mn(e,n)}}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(Gp):r=Hp,e.setTexture2D(t||r,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xp,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(Vp):r=qp,e.setTextureCube(t||r,s)}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function F_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return __;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function U_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function O_(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function B_(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H_(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G_(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V_(i,t){i.uniform1iv(this.addr,t)}function W_(i,t){i.uniform2iv(this.addr,t)}function X_(i,t){i.uniform3iv(this.addr,t)}function q_(i,t){i.uniform4iv(this.addr,t)}function $_(i,t){i.uniform1uiv(this.addr,t)}function Y_(i,t){i.uniform2uiv(this.addr,t)}function Z_(i,t){i.uniform3uiv(this.addr,t)}function K_(i,t){i.uniform4uiv(this.addr,t)}function J_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(Gp):a=Hp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Q_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xp,r[a])}function j_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(Vp):a=qp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function t2(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wp,r[a])}function e2(i){switch(i){case 5126:return U_;case 35664:return k_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return $_;case 36294:return Y_;case 36295:return Z_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return t2}}var _u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e2(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function n2(i,t,e){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(e,c===void 0?new _u(o,i,t):new bu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Mu(o),wp(e,h)),e=h}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);n2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i2=37297,s2=0;function r2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ap=new ee;function a2(i){ve._getMatrix(Ap,ve.workingColorSpace,i);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r2(i.getShaderSource(t),o)}else return r}function o2(i,t){let e=a2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l2={[V0]:"Linear",[W0]:"Reinhard",[X0]:"Cineon",[eo]:"ACESFilmic",[$0]:"AgX",[Y0]:"Neutral",[q0]:"Custom"};function c2(i,t){let e=l2[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new L;function h2(){ve.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function d2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function uo(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(p2,m2)}function m2(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var g2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(g2,x2)}function x2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var y2={[ja]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function v2(i){return y2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _2={[rr]:"ENVMAP_MODE_REFRACTION"};function b2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[to]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function S2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M2[i.combine]||"ENVMAP_BLENDING_NONE"}function T2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=v2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=b2(e),h=S2(e),f=u2(e),p=d2(r),d=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uo).join(`
`),g.length>0&&(g+=`
`)):(x=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),g=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?he.tonemapping_pars_fragment:"",e.toneMapping!==zi?c2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Su(a),a=Cp(a,e),a=Pp(a,e),o=Su(o),o=Cp(o,e),o=Pp(o,e),a=Ip(a),o=Ip(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,_=m+g+o,v=Ep(s,s.VERTEX_SHADER,y),T=Ep(s,s.FRAGMENT_SHADER,_);s.attachShader(d,v),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",D=I.trim(),G=N.trim(),J=O.trim(),A=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,T);else{let F=Rp(s,v,"vertex"),q=Rp(s,T,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+F+`
`+q)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(G===""||J==="")&&(W=!1);W&&(R.diagnostics={runnable:A,programLog:D,vertexShader:{log:G,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(v),s.deleteShader(T),b=new Zr(s,d),S=f2(s,d)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,i2)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=T,this}var w2=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=w2++,this.code=t,this.usedTimes=0}};function E2(i){return i===Cs||i===oo||i===lo}function A2(i,t,e,n,s,r){let a=new Ra,o=new Tu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,S,C,R,I,N){let O=R.fog,D=I.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,A=t.get(b.envMap||G,J),W=f[b.type],F=n.precision;b.precision!==null&&(F=n.getMaxPrecision(b.precision),F!==b.precision&&Yt("WebGLProgram.getParameters:",b.precision,"not supported, using",F,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=q!==void 0?q.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let V,k,K,tt;if(W){let Rt=Gi[W];V=Rt.vertexShader,k=Rt.fragmentShader}else{V=b.vertexShader,k=b.fragmentShader;let Rt=o.getVertexShaderStage(b),Fe=o.getFragmentShaderStage(b);o.update(b,Rt,Fe),K=Rt.id,tt=Fe.id}let ct=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,re=I.isBatchedMesh===!0,Ft=!!b.map,ae=!!b.matcap,ue=!!A,ot=ue&&A.isPMREMTexture===!0,xt=!!b.aoMap,mt=!!b.lightMap,It=!!b.bumpMap&&b.wireframe===!1,At=!!b.normalMap,se=!!b.displacementMap,Ht=!!b.emissiveMap,me=!!b.metalnessMap,ge=!!b.roughnessMap,Ae=b.anisotropy>0,z=b.clearcoat>0,an=b.diffuseRoughness>0,de=b.dispersion>0,ze=b.retroreflectivity>0,Tt=b.iridescence>0,sn=b.sheen>0,$t=b.transmission>0,te=Ae&&!!b.anisotropyMap,P=z&&!!b.clearcoatMap,w=z&&!!b.clearcoatNormalMap,Y=z&&!!b.clearcoatRoughnessMap,dt=an&&!!b.diffuseRoughnessMap,lt=Tt&&!!b.iridescenceMap,vt=Tt&&!!b.iridescenceThicknessMap,wt=sn&&!!b.sheenColorMap,st=sn&&!!b.sheenRoughnessMap,rt=!!b.specularMap,bt=!!b.specularColorMap,U=!!b.specularIntensityMap,at=$t&&!!b.transmissionMap,nt=$t&&!!b.thicknessMap,Mt=!!b.gradientMap,gt=!!b.alphaMap,_t=b.alphaTest>0,Gt=!!b.alphaHash,ce=!!b.extensions,ft=zi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Wt=ot?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,oe={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:k,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:F,batching:re,batchingColor:re&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ft,matcap:ae,envMap:ue,envMapMode:ue&&A.mapping,envMapPMREM:ot,envMapMaxLod:ot?Wt.length-1:null,envMapSize:ot?Wt[0].width:null,aoMap:xt,lightMap:mt,bumpMap:It,normalMap:At,displacementMap:se,emissiveMap:Ht,normalMapObjectSpace:At&&b.normalMapType===Zf,normalMapTangentSpace:At&&b.normalMapType===co,packedNormalMap:At&&b.normalMapType===co&&E2(b.normalMap.format),metalnessMap:me,roughnessMap:ge,anisotropy:Ae,anisotropyMap:te,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:an,diffuseRoughnessMap:dt,dispersion:de,retroreflection:ze,iridescence:Tt,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:sn,sheenColorMap:wt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:bt,specularIntensityMap:U,transmission:$t,transmissionMap:at,thicknessMap:nt,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===Rs&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:Gt,combine:b.combine,mapUv:Ft&&p(b.map.channel),aoMapUv:xt&&p(b.aoMap.channel),lightMapUv:mt&&p(b.lightMap.channel),bumpMapUv:It&&p(b.bumpMap.channel),normalMapUv:At&&p(b.normalMap.channel),displacementMapUv:se&&p(b.displacementMap.channel),emissiveMapUv:Ht&&p(b.emissiveMap.channel),metalnessMapUv:me&&p(b.metalnessMap.channel),roughnessMapUv:ge&&p(b.roughnessMap.channel),anisotropyMapUv:te&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(b.sheenRoughnessMap.channel),specularMapUv:rt&&p(b.specularMap.channel),specularColorMapUv:bt&&p(b.specularColorMap.channel),specularIntensityMapUv:U&&p(b.specularIntensityMap.channel),transmissionMapUv:at&&p(b.transmissionMap.channel),thicknessMapUv:nt&&p(b.thicknessMap.channel),alphaMapUv:gt&&p(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(At||Ae),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ft||gt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&At===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ft&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===De,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===De,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ce&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&b.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let S=f[b.type],C;if(S){let R=Gi[S];C=fp.clone(R.uniforms)}else C=b.uniforms;return C}function _(b,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new T2(i,S,b,s),c.push(C),u.set(S,C)),C}function v(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function T(b){o.remove(b)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:M}}function R2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Np(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,g,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function l(f,p,d,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=o(f,p,d,x,g,m);d.transmission>0?n.push(_):d.transparent===!0?s.push(_):e.push(_)}function c(f,p,d,x,g,m){let y=o(f,p,d,x,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,p){e.length>1&&e.sort(f||C2),n.length>1&&n.sort(p||Dp),s.length>1&&s.sort(p||Dp)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function P2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Np,i.set(n,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Bt};break;case"SpotLight":e={position:new L,direction:new L,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function L2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D2=0;function N2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F2(i){let t=new I2,e=L2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Kt,a=new Kt;function o(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,d=0,x=0,g=0,m=0,y=0,_=0,v=0,T=0,M=0,b=0,S=0,C=0,R=0;c.sort(N2);for(let N=0,O=c.length;N<O;N++){let D=c[N],G=D.color,J=D.intensity,A=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Cs?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*J,h+=G.g*J,f+=G.b*J;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],J);R++}else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[d]=Q,n.sunShadowMap[d]=W;let ht=q.getViewportCount();for(let V=0;V<ht;V++)n.sunShadowMatrix[x+V]=q.getMatrix(V),n.sunShadowCascade[x+V]=q._cascadeData[V];x+=ht,d++}n.sun[p]=F,p++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=F,g++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(G).multiplyScalar(J),F.distance=A,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[y]=F;let q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=q.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=W,b++}y++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(G).multiplyScalar(J),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=F,_++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let q=D.shadow,Q=e.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=F,m++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(J),F.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[v]=F,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==d||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==b||I.numSpotMaps!==S||I.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=d,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=b,I.numSpotMaps=S,I.numLightProbes=R,n.version=D2++)}function l(c,u){let h=0,f=0,p=0,d=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(v.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Fp(i){let t=new F2(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fp(i),t.set(s,[o])):r>=a.length?(o=new Fp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`,B2=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],z2=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Up=new Kt,ho=new L,vu=new L;function H2(i,t,e){let n=new Ss,s=new ut,r=new ut,a=new Re,o=new Wl,l=new Xl,c={},u=e.maxTextureSize,h={[As]:Mn,[Mn]:As,[fn]:fn},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:k2,fragmentShader:O2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new qe;d.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===sc&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(nr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=M.length;D<G;D++){let J=M[D],A=J.shadow;if(A===void 0){Yt("WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let W=A.getFrameExtents();s.multiply(W),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,A.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=F,A.map===null||O===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===$r){if(J.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ze(s.x,s.y,{format:Cs,type:xi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),A.map.texture.name=J.name+".shadowMap",A.map.depthTexture=new Ri(s.x,s.y,li),A.map.depthTexture.name=J.name+".shadowMapDepth",A.map.depthTexture.format=ts,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=_n,A.map.depthTexture.magFilter=_n}else J.isPointLight?(A.map=new Kr(s.x),A.map.depthTexture=new Ua(s.x,Ii)):(A.map=new Ze(s.x,s.y),A.map.depthTexture=new Ri(s.x,s.y,Ii)),A.map.depthTexture.name=J.name+".shadowMap",A.map.depthTexture.format=ts,this.type===ja?(A.map.depthTexture.compareFunction=F?iu:nu,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=_n,A.map.depthTexture.magFilter=_n);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let q=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();J.isPointLight!==!0&&A.updateMatrices(J,S);let Q=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let ht=0;ht<q;ht++){let V=A.getCamera(ht);if(J.isPointLight){let k=A.camera,K=A.matrix,tt=J.distance||k.far;tt!==k.far&&(k.far=tt,k.updateProjectionMatrix()),ho.setFromMatrixPosition(J.matrixWorld),k.position.copy(ho),vu.copy(k.position),vu.add(B2[ht]),k.up.copy(z2[ht]),k.lookAt(vu),k.updateMatrixWorld(),K.makeTranslation(-ho.x,-ho.y,-ho.z),Up.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Up,k.coordinateSystem,k.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(A.map),i.clear());let k=A.getViewport(ht);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),N.viewport(a)}n=A.getFrustum(ht),v(b,S,V,J,Q,this.type)}A.isPointLightShadow!==!0&&this.type===$r&&y(A,S),A.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,I)};function y(M,b){let S=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ze(s.x,s.y,{format:Cs,type:xi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,p,x,null)}function _(M,b,S,C){let R=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=R.uuid,O=b.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let G=D[O];G===void 0&&(G=R.clone(),D[O]=G,b.addEventListener("dispose",T)),R=G}if(R.visible=b.visible,R.wireframe=b.wireframe,C===$r?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:h[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=S}return R}function v(M,b,S,C,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===$r)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),G=M.material;if(Array.isArray(G)){let J=D.groups;for(let A=0,W=J.length;A<W;A++){let F=J[A],q=G[F.materialIndex];if(q&&q.visible){let Q=_(M,q,C,I);M.onBeforeShadow(i,M,b,S,D,Q,F),i.renderBufferDirect(S,null,D,Q,M,F),M.onAfterShadow(i,M,b,S,D,Q,F)}}}else if(G.visible){let J=_(M,G,C,I);M.onBeforeShadow(i,M,b,S,D,J,null),i.renderBufferDirect(S,null,D,J,M,null),M.onAfterShadow(i,M,b,S,D,J,null)}}let O=M.children;for(let D=0,G=O.length;D<G;D++)v(O[D],b,S,C,R,I)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function G2(i,t){function e(){let U=!1,at=new Re,nt=null,Mt=new Re(0,0,0,0);return{setMask:function(gt){nt!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),nt=gt)},setLocked:function(gt){U=gt},setClear:function(gt,_t,Gt,ce,ft){ft===!0&&(gt*=ce,_t*=ce,Gt*=ce),at.set(gt,_t,Gt,ce),Mt.equals(at)===!1&&(i.clearColor(gt,_t,Gt,ce),Mt.copy(at))},reset:function(){U=!1,nt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,nt=null,Mt=null,gt=null;return{setReversed:function(_t){if(at!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),at=_t;let ce=gt;gt=null,this.setClear(ce)}},getReversed:function(){return at},setTest:function(_t){_t?it(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!U&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(at&&(_t=ap[_t]),Mt!==_t){switch(_t){case Ml:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=_t}},setLocked:function(_t){U=_t},setClear:function(_t){gt!==_t&&(gt=_t,at&&(_t=1-_t),i.clearDepth(_t))},reset:function(){U=!1,nt=null,Mt=null,gt=null,at=!1}}}function s(){let U=!1,at=null,nt=null,Mt=null,gt=null,_t=null,Gt=null,ce=null,ft=null;return{setTest:function(Wt){U||(Wt?it(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Wt){at!==Wt&&!U&&(i.stencilMask(Wt),at=Wt)},setFunc:function(Wt,oe,Rt){(nt!==Wt||Mt!==oe||gt!==Rt)&&(i.stencilFunc(Wt,oe,Rt),nt=Wt,Mt=oe,gt=Rt)},setOp:function(Wt,oe,Rt){(_t!==Wt||Gt!==oe||ce!==Rt)&&(i.stencilOp(Wt,oe,Rt),_t=Wt,Gt=oe,ce=Rt)},setLocked:function(Wt){U=Wt},setClear:function(Wt){ft!==Wt&&(i.clearStencil(Wt),ft=Wt)},reset:function(){U=!1,at=null,nt=null,Mt=null,gt=null,_t=null,Gt=null,ce=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,y=null,_=null,v=null,T=null,M=null,b=null,S=new Bt(0,0,0),C=0,R=!1,I=null,N=null,O=null,D=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=W>=2);let q=null,Q={},ht=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),k=new Re().fromArray(ht),K=new Re().fromArray(V);function tt(U,at,nt,Mt){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(U,_t),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(at+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Dr),It(!1),At(O0),it(i.CULL_FACE),xt(nr);function it(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function pt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function re(U,at){return f[U]!==at?(i.bindFramebuffer(U,at),f[U]=at,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=at),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ft(U,at){let nt=d,Mt=!1;if(U){nt=p.get(at),nt===void 0&&(nt=[],p.set(at,nt));let gt=U.textures;if(nt.length!==gt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Gt=gt.length;_t<Gt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=gt.length,Mt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(nt)}function ae(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ue={[ir]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};ue[If]=i.MIN,ue[Lf]=i.MAX;let ot={[ac]:i.ZERO,[Df]:i.ONE,[oc]:i.SRC_COLOR,[H0]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[G0]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Vf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(U,at,nt,Mt,gt,_t,Gt,ce,ft,Wt){if(U===nr){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),U!==rc){if(U!==m||Wt!==R){if((y!==ir||T!==ir)&&(i.blendEquation(i.FUNC_ADD),y=ir,T=ir),Wt)switch(U){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case B0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case z0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case B0:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}_=null,v=null,M=null,b=null,S.set(0,0,0),C=0,m=U,R=Wt}return}gt=gt||at,_t=_t||nt,Gt=Gt||Mt,(at!==y||gt!==T)&&(i.blendEquationSeparate(ue[at],ue[gt]),y=at,T=gt),(nt!==_||Mt!==v||_t!==M||Gt!==b)&&(i.blendFuncSeparate(ot[nt],ot[Mt],ot[_t],ot[Gt]),_=nt,v=Mt,M=_t,b=Gt),(ce.equals(S)===!1||ft!==C)&&(i.blendColor(ce.r,ce.g,ce.b,ft),S.copy(ce),C=ft),m=U,R=!1}function mt(U,at){U.side===fn?pt(i.CULL_FACE):it(i.CULL_FACE);let nt=U.side===Mn;at&&(nt=!nt),It(nt),U.blending===Rs&&U.transparent===!1?xt(nr):xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Mt=U.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function At(U){U!==Af?(it(i.CULL_FACE),U!==N&&(U===O0?i.cullFace(i.BACK):U===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),N=U}function se(U){U!==O&&(A&&i.lineWidth(U),O=U)}function Ht(U,at,nt){U?(it(i.POLYGON_OFFSET_FILL),(D!==at||G!==nt)&&(D=at,G=nt,a.getReversed()&&(at=-at,nt=-nt),i.polygonOffset(at,nt))):pt(i.POLYGON_OFFSET_FILL)}function me(U){U?it(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ge(U){U===void 0&&(U=i.TEXTURE0+J-1),q!==U&&(i.activeTexture(U),q=U)}function Ae(U,at,nt){nt===void 0&&(q===null?nt=i.TEXTURE0+J-1:nt=q);let Mt=Q[nt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Q[nt]=Mt),(Mt.type!==U||Mt.texture!==at)&&(q!==nt&&(i.activeTexture(nt),q=nt),i.bindTexture(U,at||ct[U]),Mt.type=U,Mt.texture=at)}function z(){let U=Q[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ze(){try{i.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function sn(){try{i.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function te(){try{i.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function dt(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function lt(U,at){h[U]!==at&&(i.pixelStorei(U,at),h[U]=at)}function vt(U){k.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function wt(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function st(U,at){let nt=c.get(at);nt===void 0&&(nt=new WeakMap,c.set(at,nt));let Mt=nt.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,U.name),i.uniformBlockBinding(at,Mt,Mt),nt.set(U,Mt))}function rt(U,at,nt){let gt=c.get(at).get(U);l[gt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,nt),l[gt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Q={},f={},l={},p=new WeakMap,d=[],x=null,g=!1,m=null,y=null,_=null,v=null,T=null,M=null,b=null,S=new Bt(0,0,0),C=0,R=!1,I=null,N=null,O=null,D=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:pt,bindFramebuffer:re,drawBuffers:Ft,useProgram:ae,setBlending:xt,setMaterial:mt,setFlipSided:It,setCullFace:At,setLineWidth:se,setPolygonOffset:Ht,setScissorTest:me,activeTexture:ge,bindTexture:Ae,unbindTexture:z,compressedTexImage2D:an,compressedTexImage3D:de,texImage2D:w,texImage3D:Y,pixelStorei:lt,getParameter:dt,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:te,texStorage3D:P,texSubImage2D:ze,texSubImage3D:Tt,compressedTexSubImage2D:sn,compressedTexSubImage3D:$t,scissor:vt,viewport:wt,reset:bt}}function V2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(P=>d.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return g?new OffscreenCanvas(P,w):Ea("canvas")}function y(P,w,Y){let dt=1,lt=te(P);if((lt.width>Y||lt.height>Y)&&(dt=Y/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let vt=Math.floor(dt*lt.width),wt=Math.floor(dt*lt.height);f===void 0&&(f=m(vt,wt));let st=w?m(vt,wt):f;return st.width=vt,st.height=wt,st.getContext("2d").drawImage(P,0,0,vt,wt),Yt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+wt+")."),st}else return"data"in P&&Yt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,w,Y,dt,lt,vt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;dt&&(wt=t.get("EXT_texture_norm16"),wt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=w;if(w===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(st=wt.R16_EXT),Y===i.SHORT&&wt&&(st=wt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(st=wt.RG16_EXT),Y===i.SHORT&&wt&&(st=wt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(st=wt.RGB16_EXT),Y===i.SHORT&&wt&&(st=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),w===i.RGBA){let rt=vt?wa:ve.getTransfer(lt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=rt===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(st=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(st=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(P,w){let Y;return P?w===null||w===Ii||w===ar?Y=i.DEPTH24_STENCIL8:w===li?Y=i.DEPTH32F_STENCIL8:w===Yr&&(Y=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===ar?Y=i.DEPTH_COMPONENT24:w===li?Y=i.DEPTH_COMPONENT32F:w===Yr&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,w){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);n.get(P).__ref=w,d.add(w),x.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(d.delete(w),x.unregister(w))}function I(P){O(P.target)}function N(P){D(P.target)}function O(P){P.removeEventListener("dispose",I),R(P),J(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",N),R(P),W(P)}function G(){for(let P of d){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):O(w))}d.clear(),h.clear()}function J(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Y=P.source,dt=p.get(Y);if(dt){let lt=dt[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(P),Object.keys(dt).length===0&&p.delete(Y)}n.remove(P)}function A(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Y=P.source,dt=p.get(Y);delete dt[w.__cacheKey],a.memory.textures--}function W(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&O(Y),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(w.__webglFramebuffer[lt]))for(let vt=0;vt<w.__webglFramebuffer[lt].length;vt++)i.deleteFramebuffer(w.__webglFramebuffer[lt][vt]);else i.deleteFramebuffer(w.__webglFramebuffer[lt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[lt])}else{if(Array.isArray(w.__webglFramebuffer))for(let lt=0;lt<w.__webglFramebuffer.length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[lt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let lt=0;lt<w.__webglColorRenderbuffer.length;lt++)w.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[lt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=P.textures;for(let lt=0,vt=dt.length;lt<vt;lt++){let wt=n.get(dt[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(P)}let F=0;function q(){F=0}function Q(){return F}function ht(P){F=P}function V(){let P=F;return P>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function k(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function K(P,w){let Y=n.get(P);if(P.isVideoTexture&&sn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let dt=P.image;if(dt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Y,P,w);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function tt(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,w);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function ct(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function it(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){It(Y,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let pt={[bs]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},re={[_n]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ft={[Jf]:i.NEVER,[su]:i.ALWAYS,[Qf]:i.LESS,[nu]:i.LEQUAL,[jf]:i.EQUAL,[iu]:i.GEQUAL,[tp]:i.GREATER,[ep]:i.NOTEQUAL};function ae(P,w){if(w.type===li&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===hc||w.magFilter===no||w.magFilter===gi||w.minFilter===bn||w.minFilter===hc||w.minFilter===no||w.minFilter===gi)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==no&&w.minFilter!==gi||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),C(w));let dt=w.source,lt=p.get(dt);lt===void 0&&(lt={},p.set(dt,lt));let vt=k(w);if(vt!==P.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[vt].usedTimes++;let wt=lt[P.__cacheKey];wt!==void 0&&(lt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&A(w)),P.__cacheKey=vt,P.__webglTexture=lt[vt].texture}return Y}function ot(P,w,Y){return Math.floor(Math.floor(P/Y)/w)}function xt(P,w,Y,dt){let vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,dt,w.data);else{vt.sort((U,at)=>U.start-at.start);let wt=0;for(let U=1;U<vt.length;U++){let at=vt[wt],nt=vt[U],Mt=at.start+at.count,gt=ot(nt.start,w.width,4),_t=ot(at.start,w.width,4);nt.start<=Mt+1&&gt===_t&&ot(nt.start+nt.count-1,w.width,4)===gt?at.count=Math.max(at.count,nt.start+nt.count-at.start):(++wt,vt[wt]=nt)}vt.length=wt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,at=vt.length;U<at;U++){let nt=vt[U],Mt=Math.floor(nt.start/4),gt=Math.ceil(nt.count/4),_t=Mt%w.width,Gt=Math.floor(Mt/w.width),ce=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Gt,ce,ft,Y,dt,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function mt(P,w,Y){let dt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=ue(P,w),vt=w.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+Y);let wt=n.get(vt);if(vt.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=ve.getPrimaries(ve.workingColorSpace),Wt=w.colorSpace===Li?null:ve.getPrimaries(w.colorSpace),oe=w.colorSpace===Li||ft===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=y(w.image,!1,s.maxTextureSize);rt=$t(w,rt);let bt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),at=M(w.internalFormat,bt,U,w.normalized,w.colorSpace,w.isVideoTexture);ae(dt,w);let nt,Mt=w.mipmaps,gt=w.isVideoTexture!==!0,_t=wt.__version===void 0||lt===!0,Gt=vt.dataReady,ce=S(w,rt);if(w.isDepthTexture)at=b(w.format===is,w.type),_t&&(gt?e.texStorage2D(i.TEXTURE_2D,1,at,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,bt,U,null));else if(w.isDataTexture)if(Mt.length>0){gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,at,Mt[0].width,Mt[0].height);for(let ft=0,Wt=Mt.length;ft<Wt;ft++)nt=Mt[ft],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,U,nt.data):e.texImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,bt,U,nt.data);w.generateMipmaps=!1}else gt?(_t&&e.texStorage2D(i.TEXTURE_2D,ce,at,rt.width,rt.height),Gt&&xt(w,rt,bt,U)):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,bt,U,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,at,Mt[0].width,Mt[0].height,rt.depth);for(let ft=0,Wt=Mt.length;ft<Wt;ft++)if(nt=Mt[ft],w.format!==Jn)if(bt!==null)if(gt){if(Gt)if(w.layerUpdates.size>0){let oe=du(nt.width,nt.height,w.format,w.type);for(let Rt of w.layerUpdates){let Fe=nt.data.subarray(Rt*oe/nt.data.BYTES_PER_ELEMENT,(Rt+1)*oe/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Rt,nt.width,nt.height,1,bt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,bt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,at,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,bt,U,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,at,nt.width,nt.height,rt.depth,0,bt,U,nt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,at,Mt[0].width,Mt[0].height);for(let ft=0,Wt=Mt.length;ft<Wt;ft++)nt=Mt[ft],w.format!==Jn?bt!==null?gt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,nt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,U,nt.data):e.texImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,bt,U,nt.data)}else if(w.isDataArrayTexture)if(gt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,at,rt.width,rt.height,rt.depth),Gt)if(w.layerUpdates.size>0){let ft=du(rt.width,rt.height,w.format,w.type);for(let Wt of w.layerUpdates){let oe=rt.data.subarray(Wt*ft/rt.data.BYTES_PER_ELEMENT,(Wt+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,rt.width,rt.height,1,bt,U,oe)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,U,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,rt.width,rt.height,rt.depth,0,bt,U,rt.data);else if(w.isData3DTexture)gt?(_t&&e.texStorage3D(i.TEXTURE_3D,ce,at,rt.width,rt.height,rt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,U,rt.data)):e.texImage3D(i.TEXTURE_3D,0,at,rt.width,rt.height,rt.depth,0,bt,U,rt.data);else if(w.isFramebufferTexture){if(_t)if(gt)e.texStorage2D(i.TEXTURE_2D,ce,at,rt.width,rt.height);else{let ft=rt.width,Wt=rt.height;for(let oe=0;oe<ce;oe++)e.texImage2D(i.TEXTURE_2D,oe,at,ft,Wt,0,bt,U,null),ft>>=1,Wt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),rt.parentNode!==ft){ft.appendChild(rt),h.add(w),ft.onpaint=Wt=>{let oe=Wt.changedElements;for(let Rt of h)oe.includes(Rt.image)&&(Rt.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let oe=i.RGBA,Rt=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,Rt,Fe,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(gt&&_t){let ft=te(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ce,at,ft.width,ft.height)}for(let ft=0,Wt=Mt.length;ft<Wt;ft++)nt=Mt[ft],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,U,nt):e.texImage2D(i.TEXTURE_2D,ft,at,bt,U,nt);w.generateMipmaps=!1}else if(gt){if(_t){let ft=te(rt);e.texStorage2D(i.TEXTURE_2D,ce,at,ft.width,ft.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,U,rt)}else e.texImage2D(i.TEXTURE_2D,0,at,bt,U,rt);_(w)&&w.mipmapsAutoUpdate===!0&&v(dt),wt.__version=vt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function It(P,w,Y){if(w.image.length!==6)return;let dt=ue(P,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let vt=n.get(lt);if(lt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Y);let wt=ve.getPrimaries(ve.workingColorSpace),st=w.colorSpace===Li?null:ve.getPrimaries(w.colorSpace),rt=w.colorSpace===Li||wt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,at=[];for(let Rt=0;Rt<6;Rt++)!bt&&!U?at[Rt]=y(w.image[Rt],!0,s.maxCubemapSize):at[Rt]=U?w.image[Rt].image:w.image[Rt],at[Rt]=$t(w,at[Rt]);let nt=at[0],Mt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),_t=M(w.internalFormat,Mt,gt,w.normalized,w.colorSpace),Gt=w.isVideoTexture!==!0,ce=vt.__version===void 0||dt===!0,ft=lt.dataReady,Wt=S(w,nt);ae(i.TEXTURE_CUBE_MAP,w);let oe;if(w.isDepthTexture){if(_t=b(w.format===is,w.type),ce)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,nt.width,nt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,nt.width,nt.height,0,Mt,gt,null)}else if(bt){Gt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,nt.width,nt.height);for(let Rt=0;Rt<6;Rt++){oe=at[Rt].mipmaps;for(let Fe=0;Fe<oe.length;Fe++){let xn=oe[Fe];w.format!==Jn?Mt!==null?Gt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe,0,0,xn.width,xn.height,Mt,xn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe,_t,xn.width,xn.height,0,xn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe,0,0,xn.width,xn.height,Mt,gt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe,_t,xn.width,xn.height,0,Mt,gt,xn.data)}}}else{if(oe=w.mipmaps,Gt&&ce){oe.length>0&&Wt++;let Rt=te(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(U){Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,at[Rt].width,at[Rt].height,Mt,gt,at[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,at[Rt].width,at[Rt].height,0,Mt,gt,at[Rt].data);for(let Fe=0;Fe<oe.length;Fe++){let fs=oe[Fe].image[Rt].image;Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe+1,0,0,fs.width,fs.height,Mt,gt,fs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe+1,_t,fs.width,fs.height,0,Mt,gt,fs.data)}}else{Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Mt,gt,at[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,Mt,gt,at[Rt]);for(let Fe=0;Fe<oe.length;Fe++){let xn=oe[Fe];Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe+1,0,0,Mt,gt,xn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Fe+1,_t,Mt,gt,xn.image[Rt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function At(P,w,Y,dt,lt,vt){let wt=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),rt=M(Y.internalFormat,wt,st,Y.normalized,Y.colorSpace),bt=n.get(w),U=n.get(Y);if(U.__renderTarget=w,!bt.__hasExternalTextures){let at=Math.max(1,w.width>>vt),nt=Math.max(1,w.height>>vt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,rt,at,nt,w.depth,0,wt,st,null):e.texImage2D(lt,vt,rt,at,nt,0,wt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,U.__webglTexture,0,ze(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,U.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let dt=w.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,vt=b(w.stencilBuffer,lt),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),vt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let dt=w.textures;for(let lt=0;lt<dt.length;lt++){let vt=dt[lt],wt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),rt=M(vt.internalFormat,wt,st,vt.normalized,vt.colorSpace);Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),rt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(P,w,Y){let dt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(w.depthTexture);lt.__renderTarget=w;let vt=dt?w.depthTexture.image[0]:w.depthTexture.image;(!lt.__webglTexture||vt.width!==w.width||vt.height!==w.height)&&(vt.width=w.width,vt.height=w.height,w.depthTexture.needsUpdate=!0),dt?it(w.depthTexture,0):K(w.depthTexture,0);let wt=lt.__webglTexture,st=ze(w),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,bt=w.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,wt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,wt,0);else if(w.depthTexture.format===is)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,wt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(P){let w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),dt){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=dt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Ht(w.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?Ht(w.__webglFramebuffer[0],P,0):Ht(w.__webglFramebuffer,P,0);else if(Y){w.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[dt]),w.__webglDepthbuffer[dt]===void 0)w.__webglDepthbuffer[dt]=i.createRenderbuffer(),se(w.__webglDepthbuffer[dt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),se(w.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,w,Y){let dt=n.get(P);w!==void 0&&At(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&me(P)}function Ae(P){let w=P.texture,Y=n.get(P),dt=n.get(w);P.addEventListener("dispose",N),C(P);let lt=P.textures,vt=P.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=w.version,a.memory.textures++),vt){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let rt=0;rt<w.mipmaps.length;rt++)Y.__webglFramebuffer[st][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let st=0,rt=lt.length;st<rt;st++){let bt=n.get(lt[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Tt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){let rt=lt[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let bt=r.convert(rt.format,rt.colorSpace),U=r.convert(rt.type),at=M(rt.internalFormat,bt,U,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),nt=ze(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),se(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)At(Y.__webglFramebuffer[st][rt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else At(Y.__webglFramebuffer[st],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let st=0,rt=lt.length;st<rt;st++){let bt=lt[st],U=n.get(bt),at=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,U.__webglTexture),ae(at,bt),At(Y.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+st,at,0),_(bt)&&v(at)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),ae(st,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)At(Y.__webglFramebuffer[rt],P,w,i.COLOR_ATTACHMENT0,st,rt);else At(Y.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,st,0);_(w)?v(st):w.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&me(P)}function z(P){let w=P.textures;for(let Y=0,dt=w.length;Y<dt;Y++){let lt=w[Y];if(_(lt)&&lt.mipmapsAutoUpdate===!0){let vt=T(P),wt=n.get(lt).__webglTexture;e.bindTexture(vt,wt),v(vt),e.unbindTexture()}}}let an=[];function de(P){if(P.samples>0){if(Tt(P)===!1){let w=P.textures,Y=P.width,dt=P.height,lt=i.COLOR_BUFFER_BIT,vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),st=w.length>1;if(st)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let U=n.get(w[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,lt,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&an.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let U=n.get(w[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ze(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function sn(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function $t(P,w){let Y=P.colorSpace,dt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Ta&&Y!==Li&&(ve.getTransfer(Y)===De?(dt!==Jn||lt!==rn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),w}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ht,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=it,this.rebindTextures=ge,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Tt,this.dispose=G}function W2(i,t){function e(n,s=Li){let r,a=ve.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Q0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===j0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===K0)return i.BYTE;if(n===J0)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===eu)return i.RGB;if(n===Jn)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===_c||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===Tc||n===wc||n===Ec||n===oo||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Fc||n===Uc||n===kc||n===Oc||n===Bc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Vc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===lo||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new Eu,m={},y=e.getContextAttributes(),_=null,v=null,T=[],M=[],b=new ut,S=null,C=null,R=new en;R.viewport=new Re;let I=new en;I.viewport=new Re;let N=[R,I],O=new nc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=T[k];return K===void 0&&(K=new kr,T[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=T[k];return K===void 0&&(K=new kr,T[k]=K),K.getGripSpace()},this.getHand=function(k){let K=T[k];return K===void 0&&(K=new kr,T[k]=K),K.getHandSpace()};function J(k){let K=M.indexOf(k.inputSource);if(K===-1)return;let tt=T[K];tt!==void 0&&(tt.update(k.inputSource,k.frame,c||a),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function A(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",W);for(let k=0;k<T.length;k++){let K=M[k];K!==null&&(M[k]=null,T[k].disconnect(K))}D=null,G=null,g.reset();for(let k in m)delete m[k];if(t.setRenderTarget(_),p=null,f=null,h=null,s=null,v=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",A),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?is:ts,ct=y.stencil?ar:Ii);let pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ze(f.textureWidth,f.textureHeight,{format:Jn,type:rn,depthTexture:new Ri(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ze(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(k){for(let K=0;K<k.removed.length;K++){let tt=k.removed[K],ct=M.indexOf(tt);ct>=0&&(M[ct]=null,T[ct].disconnect(tt))}for(let K=0;K<k.added.length;K++){let tt=k.added[K],ct=M.indexOf(tt);if(ct===-1){for(let pt=0;pt<T.length;pt++)if(pt>=M.length){M.push(tt),ct=pt;break}else if(M[pt]===null){M[pt]=tt,ct=pt;break}if(ct===-1)break}let it=T[ct];it&&it.connect(tt)}}function F(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,tt=k.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),O.near=I.near=R.near=K,O.far=I.far=R.far=tt,(D!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,G=O.far),O.layers.mask=k.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let ct=k.parent,it=O.cameras;F(O,ct);for(let pt=0;pt<it.length;pt++)F(it[pt],ct);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),q(k,O,ct)};function q(k,K,tt){tt===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Il*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(k){return m[k]};let Q=null;function ht(k,K){if(u=K.getViewerPose(c||a),d=K,u!==null){let tt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let ct=!1;tt.length!==O.cameras.length&&(O.cameras.length=0,ct=!0);for(let Ft=0;Ft<tt.length;Ft++){let ae=tt[Ft],ue=null;if(p!==null)ue=p.getViewport(ae);else{let xt=h.getViewSubImage(f,ae);ue=xt.viewport,Ft===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let ot=N[Ft];ot===void 0&&(ot=new en,ot.layers.enable(Ft),ot.viewport=new Re,N[Ft]=ot),ot.matrix.fromArray(ae.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ae.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ue.x,ue.y,ue.width,ue.height),Ft===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ct===!0&&O.cameras.push(ot)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ft=h.getDepthInformation(tt[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Ft=0;Ft<tt.length;Ft++){let ae=tt[Ft].camera;if(ae){let ue=m[ae];ue||(ue=new ka,m[ae]=ue);let ot=h.getCameraImage(ae);ue.sourceTexture=ot}}}}for(let tt=0;tt<T.length;tt++){let ct=M[tt],it=T[tt];ct!==null&&it!==void 0&&it.update(ct,K,c||a)}Q&&Q(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),d=null}let V=new kp;V.setAnimationLoop(ht),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}},$2=new Kt,$p=new ee;$p.set(-1,0,0,0,1,0,0,0,1);function Y2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($p),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z2(i,t,e,n){let s={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,_){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,b=v.length;M<b;M++){let S=v[M];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],M,C,T);else u(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,_,v,T){if(f(y,_,v,T)===!0){let M=y.__offset,b=y.value;if(Array.isArray(b)){let S=0;for(let C=0;C<b.length;C++){let R=b[C],I=x(R,!0);h(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function f(y,_,v,T){let M=y.value,b=_+"_"+v;if(Array.isArray(M)){T[b]===void 0&&(T[b]=[]);let S=T[b],C=!1;for(let R=0;R<M.length;R++)p(M[R],S,R)===!0&&(C=!0);return C}return p(M,T,b)}function p(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let T=_[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function d(y){let _=y.uniforms,v=0,T=16;for(let b=0,S=_.length;b<S;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,I=C.length;R<I;R++){let N=C[R],O=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(_[b])||Array.isArray(N.value),G=v;for(let A=0,W=O.length;A<W;A++){let F=O[A],q=x(F,D),Q=v%T,ht=Q%q.boundary,V=Q+ht;v+=ht,V!==0&&T-V<q.storage&&(v+=T-V),A===0&&(G=v),v+=q.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((v-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let M=v%T;return M>0&&(v+=T-M),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var K2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function J2(){return Hi===null&&(Hi=new Ms(K2,16,16,Cs,xi),Hi.name="DFG_LUT",Hi.minFilter=bn,Hi.magFilter=bn,Hi.wrapS=Nn,Hi.wrapT=Nn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Kc=class{constructor(t={}){let{canvas:e=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=rn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,g=new Set([xc,gc,mc]),m=new Set([rn,Ii,Yr,ar,dc,fc]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,M=null,b=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,O=null,D=null,G=null;this._outputColorSpace=tn;let J=0,A=0,W=null,F=-1,q=null,Q=new Re,ht=new Re,V=null,k=new Bt(0),K=0,tt=e.width,ct=e.height,it=1,pt=null,re=null,Ft=new Re(0,0,tt,ct),ae=new Re(0,0,tt,ct),ue=!1,ot=new Ss,xt=new Fl,mt=!1,It=!1,At=new Kt,se=new L,Ht=new Re,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ae(){return W===null?it:1}let z=n;function an(E,B){return e.getContext(E,B)}let de,ze,Tt,sn,$t,te,P,w,Y,dt,lt,vt,wt,st,rt,bt,U,at,nt,Mt,gt,_t,Gt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let B="webgl2";if(z=an(B,E),z===null)throw an(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),jt("WebGLRenderer: "+E.message),E}function ce(){de=new l_(z),de.init(),gt=new W2(z,de),ze=new Jv(z,de,t,gt),Tt=new G2(z,de),ze.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),D=z.createFramebuffer(),G=z.createFramebuffer(),sn=new u_(z),$t=new R2,te=new V2(z,de,Tt,$t,ze,gt,sn),P=new o_(R),w=new fx(z),_t=new Zv(z,w),Y=new c_(z,w,sn,_t),dt=new f_(z,Y,w,_t,sn),at=new d_(z,ze,te),rt=new Qv($t),lt=new A2(R,P,de,ze,_t,rt),vt=new Y2(R,$t),wt=new P2,st=new U2(de),U=new Yv(R,P,Tt,dt,d,l),bt=new H2(R,dt,ze),Gt=new Z2(z,sn,ze,Tt),nt=new Kv(z,de,sn),Mt=new h_(z,de,sn),sn.programs=lt.programs,R.capabilities=ze,R.extensions=de,R.properties=$t,R.renderLists=wt,R.shadowMap=bt,R.state=Tt,R.info=sn}x!==rn&&(C=new m_(x,e.width,e.height,o,s,r));let ft=new Au(R,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(E){E!==void 0&&(it=E,this.setSize(tt,ct,!1))},this.getSize=function(E){return E.set(tt,ct)},this.setSize=function(E,B,j=!0){if(ft.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=E,ct=B,e.width=Math.floor(E*it),e.height=Math.floor(B*it),j===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(tt*it,ct*it).floor()},this.setDrawingBufferSize=function(E,B,j){tt=E,ct=B,it=j,e.width=Math.floor(E*j),e.height=Math.floor(B*j),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===rn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(Ft)},this.setViewport=function(E,B,j,$){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,B,j,$),Tt.viewport(Q.copy(Ft).multiplyScalar(Ae()).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,B,j,$){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,B,j,$),Tt.scissor(ht.copy(ae).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){Tt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){pt=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,j=!0){let $=0;if(E){let Z=!1;if(W!==null){let Et=W.texture.format;Z=g.has(Et)}if(Z){let Et=W.texture.type,Nt=m.has(Et),St=U.getClearColor(),Pt=U.getClearAlpha(),zt=St.r,ie=St.g,xe=St.b;Nt?(y[0]=zt,y[1]=ie,y[2]=xe,y[3]=Pt,z.clearBufferuiv(z.COLOR,0,y)):(_[0]=zt,_[1]=ie,_[2]=xe,_[3]=Pt,z.clearBufferiv(z.COLOR,0,_))}else $|=z.COLOR_BUFFER_BIT}B&&($|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),U.dispose(),wt.dispose(),st.dispose(),te.dispose(),$t.dispose(),P.dispose(),dt.dispose(),Y.dispose(),_t.dispose(),Gt.dispose(),lt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ld),ft.removeEventListener("sessionend",Dd),Bs.stop()};function Wt(E){E.preventDefault(),au("WebGLRenderer: Context Lost."),I=!0}function oe(){au("WebGLRenderer: Context Restored."),I=!1;let E=sn.autoReset,B=bt.enabled,j=bt.autoUpdate,$=bt.needsUpdate,Z=bt.type;ce(),sn.autoReset=E,bt.enabled=B,bt.autoUpdate=j,bt.needsUpdate=$,bt.type=Z}function Rt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let B=E.target;B.removeEventListener("dispose",Fe),xn(B)}function xn(E){fs(E),$t.remove(E)}function fs(E){let B=$t.get(E).programs;B!==void 0&&(B.forEach(function(j){lt.releaseProgram(j)}),E.isShaderMaterial&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,j,$,Z,Et){B===null&&(B=me);let Nt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=Vg(E,B,j,$,Z);Tt.setMaterial($,Nt);let Pt=j.index,zt=1;if($.wireframe===!0){if(Pt=Y.getWireframeAttribute(j),Pt===void 0)return;zt=2}let ie=j.drawRange,xe=j.attributes.position,Ut=ie.start*zt,ye=(ie.start+ie.count)*zt;Et!==null&&(Ut=Math.max(Ut,Et.start*zt),ye=Math.min(ye,(Et.start+Et.count)*zt)),Pt!==null?(Ut=Math.max(Ut,0),ye=Math.min(ye,Pt.count)):xe!=null&&(Ut=Math.max(Ut,0),ye=Math.min(ye,xe.count));let on=ye-Ut;if(on<0||on===1/0)return;_t.setup(Z,$,St,j,Pt);let Xe,He=nt;if(Pt!==null&&(Xe=w.get(Pt),He=Mt,He.setIndex(Xe)),Z.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*Ae()),He.setMode(z.LINES)):He.setMode(z.TRIANGLES);else if(Z.isLine){let Pn=$.linewidth;Pn===void 0&&(Pn=1),Tt.setLineWidth(Pn*Ae()),Z.isLineSegments?He.setMode(z.LINES):Z.isLineLoop?He.setMode(z.LINE_LOOP):He.setMode(z.LINE_STRIP)}else Z.isPoints?He.setMode(z.POINTS):Z.isSprite&&He.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))He.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Pn=Z._multiDrawStarts,kt=Z._multiDrawCounts,Wn=Z._multiDrawCount,Ce=Pt?w.get(Pt).bytesPerElement:1,zs=$t.get($).currentProgram.getUniforms();for(let In=0;In<Wn;In++)zs.setValue(z,"_gl_DrawID",In),He.render(Pn[In]/Ce,kt[In])}else if(Z.isInstancedMesh)He.renderInstances(Ut,on,Z.count);else if(j.isInstancedBufferGeometry){let Pn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,kt=Math.min(j.instanceCount,Pn);He.renderInstances(Ut,on,kt)}else He.render(Ut,on)};function Id(E,B,j,$){N!==null&&E.isNodeMaterial&&N.setObject($,E),mt===!0&&rt.setState(E,j,!1),E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,ua(E,B,$),E.side=As,E.needsUpdate=!0,ua(E,B,$),E.side=fn):ua(E,B,$)}this.compile=function(E,B,j=null){j===null&&(j=E),N!==null&&N.renderStart(E,B,j),M=st.get(j),M.init(B),S.push(M),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),It=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,It),mt===!0&&rt.setGlobalState(this.clippingPlanes,B),N!==null&&bt.render(M.state.shadowsArray,j,B);let $=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Nt=0;Nt<Et.length;Nt++){let St=Et[Nt];Id(St,j,B,Z),$.add(St)}else Id(Et,j,B,Z),$.add(Et)}),M=S.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(E,B,j=null){let $=this.compile(E,B,j);return new Promise(Z=>{function Et(){if($.forEach(function(Nt){let Pt=$t.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&$.delete(Nt)}),$.size===0){Z(E);return}setTimeout(Et,10)}de.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Kh=null;function Hg(E){Kh&&Kh(E)}function Ld(){Bs.stop()}function Dd(){Bs.start()}let Bs=new kp;Bs.setAnimationLoop(Hg),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(E){Kh=E,ft.setAnimationLoop(E),E===null?Bs.stop():Bs.start()},ft.addEventListener("sessionstart",Ld),ft.addEventListener("sessionend",Dd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,B);let j=ft.enabled===!0&&ft.isPresenting===!0,$=C!==null&&(W===null||j)&&C.begin(R,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,W),M=st.get(E,S.length),M.init(B),M.state.textureUnits=te.getTextureUnits(),S.push(M),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xt.setFromArrayCamera(B):ot.setFromProjectionMatrix(At,pi,B.reversedDepth),It=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,It),T=wt.get(E,b.length),T.init(),b.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&Jh(Nt,B,-1/0,R.sortObjects)}Jh(E,B,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(pt,re),ge=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ge&&U.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&rt.beginShadows();let Z=M.state.shadowsArray;if(bt.render(Z,E,B),mt===!0&&rt.endShadows(),($&&C.hasRenderPass())===!1){let Nt=T.opaque,St=T.transmissive;if(M.setupLights(),B.isArrayCamera){let Pt=B.cameras;if(St.length>0)for(let zt=0,ie=Pt.length;zt<ie;zt++){let xe=Pt[zt];Fd(Nt,St,E,xe)}ge&&U.render(E);for(let zt=0,ie=Pt.length;zt<ie;zt++){let xe=Pt[zt];Nd(T,E,xe,xe.viewport)}}else St.length>0&&Fd(Nt,St,E,B),ge&&U.render(E),Nd(T,E,B)}W!==null&&A===0&&(te.updateMultisampleRenderTarget(W),te.updateRenderTargetMipmap(W)),$&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),_t.resetDefaultState(),F=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],te.setTextureUnits(M.state.textureUnits),mt===!0&&rt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,N!==null&&N.renderEnd()};function Jh(E,B,j,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Nt=B.isArrayCamera?xt:ot;if(!E.frustumCulled||E.intersectsFrustum(Nt)){$&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let St=dt.update(E),Pt=E.material;Pt.visible&&T.push(E,St,Pt,j,Ht.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=B.isArrayCamera?xt:ot;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let St=dt.update(E),Pt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ht.copy(St.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(Pt)){let zt=St.groups;for(let ie=0,xe=zt.length;ie<xe;ie++){let Ut=zt[ie],ye=Pt[Ut.materialIndex];ye&&ye.visible&&T.push(E,St,ye,j,Ht.z,Ut,B)}}else Pt.visible&&T.push(E,St,Pt,j,Ht.z,null,B)}}}let Et=E.children;for(let Nt=0,St=Et.length;Nt<St;Nt++)Jh(Et[Nt],B,j,$)}function Nd(E,B,j,$){let{opaque:Z,transmissive:Et,transparent:Nt}=E;M.setupLightsView(j),mt===!0&&rt.setGlobalState(R.clippingPlanes,j),$&&Tt.viewport(Q.copy($)),Z.length>0&&qo(Z,B,j),Et.length>0&&qo(Et,B,j),Nt.length>0&&qo(Nt,B,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Fd(E,B,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Ut=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Ze(1,1,{generateMipmaps:!0,type:Ut?xi:rn,minFilter:gi,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Et=M.state.transmissionRenderTarget[$.id],Nt=$.viewport||Q;Et.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Pt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(k),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),ge&&U.render(j);let ie=R.toneMapping;R.toneMapping=zi;let xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),mt===!0&&rt.setGlobalState(R.clippingPlanes,$),qo(E,j,$),te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ye=0,on=B.length;ye<on;ye++){let Xe=B[ye],{object:He,geometry:Pn,material:kt,group:Wn}=Xe;if(kt.side===fn&&He.layers.test($.layers)){let Ce=kt.side;kt.side=Mn,kt.needsUpdate=!0,Ud(He,j,$,Pn,kt,Wn),kt.side=Ce,kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et))}R.setRenderTarget(St,Pt,zt),R.setClearColor(k,K),xe!==void 0&&($.viewport=xe),R.toneMapping=ie}function qo(E,B,j){let $=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Et=E.length;Z<Et;Z++){let Nt=E[Z],{object:St,geometry:Pt,group:zt}=Nt,ie=Nt.material;ie.allowOverride===!0&&$!==null&&(ie=$),St.layers.test(j.layers)&&Ud(St,B,j,Pt,ie,zt)}}function Ud(E,B,j,$,Z,Et){N!==null&&Z.isNodeMaterial&&N.setObject(E,Z),E.onBeforeRender(R,B,j,$,Z,Et),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(R,B,j,$,E,Et),Z.transparent===!0&&Z.side===fn&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,R.renderBufferDirect(j,B,$,Z,E,Et),Z.side=As,Z.needsUpdate=!0,R.renderBufferDirect(j,B,$,Z,E,Et),Z.side=fn):R.renderBufferDirect(j,B,$,Z,E,Et),E.onAfterRender(R,B,j,$,Z,Et)}function kd(E){let B=0;for(let j of E)j.texture!==null&&B++;return B}function ua(E,B,j){B.isScene!==!0&&(B=me);let $=$t.get(E),Z=M.state.lights,Et=M.state.shadowsArray,Nt=Z.state.version,St=lt.getParameters(E,Z.state,Et,B,j,M.state.lightProbeGridArray),Pt=lt.getProgramCacheKey(St),zt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=P.get(E.envMap||$.environment,ie),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Fe),zt=new Map,$.programs=zt,$.programVariants=new Map);let xe=zt.get(Pt);if(xe!==void 0){if($.currentProgram===xe&&$.lightsStateVersion===Nt)return Bd(E,St),xe}else St.uniforms=lt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,j,St),E.onBeforeCompile(St,R),xe=lt.acquireProgram(St,Pt),zt.set(Pt,xe),$.uniforms=St.uniforms;let Ut=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),Bd(E,St),$.needsLights=Xg(E),$.lightsStateVersion=Nt,$.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.lightProbe.value=Z.state.probe,Ut.sunLights.value=Z.state.sun,Ut.sunLightShadows.value=Z.state.sunShadow,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ut.sunShadowCascade.value=Z.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=kd(M.state.lightProbeGridArray),$.currentProgram=xe,$.uniformsList=null,xe}function Gg(E,B,j,$,Z){let Et=$t.get(E),Nt=Et.currentProgram.id+","+$+","+Z,St=Et.programVariants.get(Nt);return St===void 0?(St=ua(E,B,j),Et.programVariants.set(Nt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=$,Et.toneMapping=Z),St}function Od(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Zr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Bd(E,B){let j=$t.get(E);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Vg(E,B,j,$,Z){B.isScene!==!0&&(B=me),te.resetTextureUnits();let Et=B.fog,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,St=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ve.workingColorSpace,Pt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,zt=P.get($.envMap||Nt,Pt),ie=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xe=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ut=!!j.morphAttributes.position,ye=!!j.morphAttributes.normal,on=!!j.morphAttributes.color,Xe=zi;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=R.toneMapping);let He=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pn=He!==void 0?He.length:0,kt=$t.get($),Wn=M.state.lights;if(mt===!0&&(It===!0||E!==q)){let je=E===q&&$.id===F;rt.setState($,E,je)}let Ce=!1,zs=!1;$.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Wn.state.version||Z.isBatchedMesh&&kt.batching===!1||!Z.isBatchedMesh&&kt.batching===!0||Z.isBatchedMesh&&kt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&kt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&kt.instancing===!1||!Z.isInstancedMesh&&kt.instancing===!0||Z.isSkinnedMesh&&kt.skinning===!1||!Z.isSkinnedMesh&&kt.skinning===!0||Z.isInstancedMesh&&kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&kt.instancingMorph===!1&&Z.morphTexture!==null||kt.envMap!==zt||$.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==rt.numPlanes||kt.numIntersection!==rt.numIntersection)||kt.vertexAlphas!==ie||kt.vertexTangents!==xe||kt.morphTargets!==Ut||kt.morphNormals!==ye||kt.morphColors!==on||kt.morphTargetsCount!==Pn||kt.numLightProbeGrids!==kd(M.state.lightProbeGridArray)?Ce=!0:(kt.outputColorSpace!==St||kt.toneMapping!==Xe)&&(zs=!0):(Ce=!0,kt.__version=$.version);let In=kt.currentProgram;(Ce===!0||zs===!0)&&(In=zs===!0?Gg($,B,Z,St,Xe):ua($,B,Z),N&&$.isNodeMaterial&&N.onUpdateProgram($,In,kt));let $o=!1,ps=!1,Hs=!1,Te=In.getUniforms(),En=kt.uniforms;if(Tt.useProgram(In.program)&&($o=!0,ps=!0,Hs=!0),$.id!==F&&(F=$.id,ps=!0),$o||q!==E){Tt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",E.projectionMatrix),Te.setValue(z,"viewMatrix",E.matrixWorldInverse);let yn=Te.map.cameraPosition;yn!==void 0&&yn.setValue(z,se.setFromMatrixPosition(E.matrixWorld)),ze.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Te.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,ps=!0,Hs=!0)}if(kt.needsLights&&(Wn.state.sunShadowMap.length>0&&Te.setValue(z,"sunShadowMap",Wn.state.sunShadowMap,te),Wn.state.directionalShadowMap.length>0&&Te.setValue(z,"directionalShadowMap",Wn.state.directionalShadowMap,te),Wn.state.spotShadowMap.length>0&&Te.setValue(z,"spotShadowMap",Wn.state.spotShadowMap,te),Wn.state.pointShadowMap.length>0&&Te.setValue(z,"pointShadowMap",Wn.state.pointShadowMap,te)),Z.isSkinnedMesh){Te.setOptional(z,Z,"bindMatrix"),Te.setOptional(z,Z,"bindMatrixInverse");let je=Z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Te.setValue(z,"boneTexture",je.boneTexture,te))}Z.isBatchedMesh&&(Te.setOptional(z,Z,"batchingTexture"),Te.setValue(z,"batchingTexture",Z._matricesTexture,te),Te.setOptional(z,Z,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",Z._indirectTexture,te),Te.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",Z._colorsTexture,te));let Si=j.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&at.update(Z,j,In),(ps||kt.receiveShadow!==Z.receiveShadow)&&(kt.receiveShadow=Z.receiveShadow,Te.setValue(z,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=J2()),ps){if(Te.setValue(z,"toneMappingExposure",R.toneMappingExposure),kt.needsLights&&Wg(En,Hs),Et&&$.fog===!0&&vt.refreshFogUniforms(En,Et),vt.refreshMaterialUniforms(En,$,it,ct,M.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let je=v,yn=0;for(let $i of M.state.lightProbeGridArray)$i.texture!==null&&(je.textures[yn]=$i.texture,je.min[yn]=$i.boundingBox.min,je.max[yn]=$i.boundingBox.max,je.resolution[yn]=$i.resolution,yn++);for(let $i in je)je[$i].length=yn;En.probesSH.value=je.textures,En.probesMin.value=je.min,En.probesMax.value=je.max,En.probesResolution.value=je.resolution}Zr.upload(z,Od(kt),En,te)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zr.upload(z,Od(kt),En,te),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Te.setValue(z,"center",Z.center),Te.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Te.setValue(z,"normalMatrix",Z.normalMatrix),Te.setValue(z,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let je=$.uniformsGroups;for(let yn=0,$i=je.length;yn<$i;yn++){let Hd=je[yn];Gt.update(Hd,In),Gt.bind(Hd,In)}}return In}function Wg(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Xg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,B,j){let $=$t.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=B,$t.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let j=$t.get(E);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,j=0){W=E,J=B,A=j;let $=null,Z=!1,Et=!1;if(E){let St=$t.get(E);if(St.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),Q.copy(E.viewport),ht.copy(E.scissor),V=E.scissorTest,Tt.viewport(Q),Tt.scissor(ht),Tt.setScissorTest(V),F=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(St.__hasExternalTextures)te.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(St.__boundDepthTexture!==ie){if(ie!==null&&$t.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let zt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?$=zt[B][j]:$=zt[B],Z=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?$=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?$=zt[j]:$=zt,Q.copy(E.viewport),ht.copy(E.scissor),V=E.scissorTest}else Q.copy(Ft).multiplyScalar(it).floor(),ht.copy(ae).multiplyScalar(it).floor(),V=ue;if(j!==0&&($=O),Tt.bindFramebuffer(z.FRAMEBUFFER,$)&&Tt.drawBuffers(E,$),Tt.viewport(Q),Tt.scissor(ht),Tt.setScissorTest(V),Z){let St=$t.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,j)}else if(Et){let St=B;for(let Pt=0;Pt<E.textures.length;Pt++){let zt=$t.get(E.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,j,St)}}else if(E!==null&&j!==0){let St=$t.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,j)}F=-1};function zd(E){let B=$t.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=ze.textureFormatReadable(E.format),B.__typeReadable=ze.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,j,$,Z,Et,Nt,St=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){Tt.bindFramebuffer(z.FRAMEBUFFER,Pt);try{let zt=E.textures[St],ie=zt.format,xe=zt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Ut=zd(zt);if(Ut.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&j>=0&&j<=E.height-Z&&z.readPixels(B,j,$,Z,gt.convert(ie),gt.convert(xe),Et)}finally{let zt=W!==null?$t.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,B,j,$,Z,Et,Nt,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(B>=0&&B<=E.width-$&&j>=0&&j<=E.height-Z){Tt.bindFramebuffer(z.FRAMEBUFFER,Pt);let zt=E.textures[St],ie=zt.format,xe=zt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Ut=zd(zt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(B,j,$,Z,gt.convert(ie),gt.convert(xe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let on=W!==null?$t.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,on);let Xe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rp(z,Xe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ye),z.deleteSync(Xe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(E.image.width*$),Et=Math.floor(E.image.height*$),Nt=B!==null?B.x:0,St=B!==null?B.y:0;te.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Nt,St,Z,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(E,B,j=null,$=null,Z=0,Et=0){let Nt,St,Pt,zt,ie,xe,Ut,ye,on,Xe=E.isCompressedTexture?E.mipmaps[Et]:E.image;if(j!==null)Nt=j.max.x-j.min.x,St=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,ie=j.min.y,xe=j.isBox3?j.min.z:0;else{let Te=Math.pow(2,-Z);Nt=Math.floor(Xe.width*Te),St=Math.floor(Xe.height*Te),E.isDataArrayTexture?Pt=Xe.depth:E.isData3DTexture?Pt=Math.floor(Xe.depth*Te):Pt=1,zt=0,ie=0,xe=0}$!==null?(Ut=$.x,ye=$.y,on=$.z):(Ut=0,ye=0,on=0);let He=gt.convert(B.format),Pn=gt.convert(B.type),kt;B.isData3DTexture?(te.setTexture3D(B,0),kt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(te.setTexture2DArray(B,0),kt=z.TEXTURE_2D_ARRAY):(te.setTexture2D(B,0),kt=z.TEXTURE_2D),Tt.activeTexture(z.TEXTURE0),Tt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Tt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Tt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Wn=Tt.getParameter(z.UNPACK_ROW_LENGTH),Ce=Tt.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=Tt.getParameter(z.UNPACK_SKIP_PIXELS),In=Tt.getParameter(z.UNPACK_SKIP_ROWS),$o=Tt.getParameter(z.UNPACK_SKIP_IMAGES);Tt.pixelStorei(z.UNPACK_ROW_LENGTH,Xe.width),Tt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe.height),Tt.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),Tt.pixelStorei(z.UNPACK_SKIP_ROWS,ie),Tt.pixelStorei(z.UNPACK_SKIP_IMAGES,xe);let ps=E.isDataArrayTexture||E.isData3DTexture,Hs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Te=$t.get(E),En=$t.get(B),Si=$t.get(Te.__renderTarget),je=$t.get(En.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Si.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let yn=0;yn<Pt;yn++)ps&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,Z,xe+yn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(B).__webglTexture,Et,on+yn)),z.blitFramebuffer(zt,ie,zt+Nt,ie+St,Ut,ye,Ut+Nt,ye+St,z.DEPTH_BUFFER_BIT,z.NEAREST);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||$t.has(E)){let Te=$t.get(E),En=$t.get(B);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,D),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Si=0;Si<Pt;Si++)ps?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,Z,xe+Si):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,Z),Hs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,En.__webglTexture,Et,on+Si):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,En.__webglTexture,Et),Z!==0?z.blitFramebuffer(zt,ie,zt+Nt,ie+St,Ut,ye,Ut+Nt,ye+St,z.COLOR_BUFFER_BIT,z.NEAREST):Hs?z.copyTexSubImage3D(kt,Et,Ut,ye,on+Si,zt,ie,Nt,St):z.copyTexSubImage2D(kt,Et,Ut,ye,zt,ie,Nt,St);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(kt,Et,Ut,ye,on,Nt,St,Pt,He,Pn,Xe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,Et,Ut,ye,on,Nt,St,Pt,He,Xe.data):z.texSubImage3D(kt,Et,Ut,ye,on,Nt,St,Pt,He,Pn,Xe):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Ut,ye,Nt,St,He,Pn,Xe.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Ut,ye,Xe.width,Xe.height,He,Xe.data):z.texSubImage2D(z.TEXTURE_2D,Et,Ut,ye,Nt,St,He,Pn,Xe);Tt.pixelStorei(z.UNPACK_ROW_LENGTH,Wn),Tt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce),Tt.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),Tt.pixelStorei(z.UNPACK_SKIP_ROWS,In),Tt.pixelStorei(z.UNPACK_SKIP_IMAGES,$o),Et===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(kt),Tt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){J=0,A=0,W=null,Tt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ci=new Set,be={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Qn=new Set,Ru=null,Yp=()=>{};function Zp(i){Yp=i}function Kp(i){Ru=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ci.has(t.code)||Qn.add(t.code),ci.add(t.code),Yp(t))}),addEventListener("keyup",t=>ci.delete(t.code)),addEventListener("blur",()=>{ci.clear(),be.down=be.right=!1}),addEventListener("mousemove",t=>{be.locked&&(be.dx+=t.movementX,be.dy+=t.movementY)}),addEventListener("mousedown",t=>{be.locked&&(t.button===0&&(be.down=!0,be.pressed=!0),t.button===2&&(be.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(be.down=!1),t.button===2&&(be.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{be.locked=document.pointerLockElement===Ru,be.locked||(be.down=be.right=!1)})}function Cu(){try{let i=Ru.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function Pu(){document.pointerLockElement&&document.exitPointerLock()}function Jp(){be.dx=be.dy=0,be.pressed=!1,Qn.clear()}var ss=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Qt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u5B50\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0},a556:{name:"5.56 \u5B50\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1},a12:{name:"12 \u53F7\u9730\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0},a762:{name:"7.62 \u5B50\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40,cut:.3}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70,cut:.5}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100,cut:.62}},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},Ps={solstice:{id:"solstice",name:"\u81F3\u65E5\u9152\u5E97 \xB7 47F \u7A7A\u4E2D\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},$n={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},Qp={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},po={body:.1,head:.16,pause:.08},jp=6,mo={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,bag2:2}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},tm={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},em={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",loot:{a9:30,band:16,medkit:10,cash:10,watch:2},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",loot:{a556:30,medkit:14,ssd:8,goldbar:2,stim:6},color:5906196}},nm=["p9","vesper","breaker","halcyon","marrow","a9","a12","a556","a762","vest1","vest2","vest3","bag1","bag2","bag3","band","medkit","stim"],go=1,im=900,sm=[2,2],rm=[4,1];var Q2=Date.now()%1e6,j2=()=>"i"+(Q2++).toString(36);function gn(i,t={}){let e=Qt[i];if(!e)throw new Error("unknown item "+i);let n={id:j2(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mag=$n[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur),Object.assign(n,t)}var Oe=i=>Qt[i.key],rs=i=>i.rot?Oe(i).h:Oe(i).w,cr=i=>i.rot?Oe(i).w:Oe(i).h;function Di(i){let t=Oe(i),e=t.value;return t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),Math.round(e)}function Vi(i,t){return{w:i,h:t,items:[]}}function xo(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let a of i.items){if(a.item===r)continue;let o=rs(a.item),l=cr(a.item);if(n<a.x+o&&n+t>a.x&&s<a.y+l&&s+e>a.y)return!1}return!0}function yo(i,t,e,n){i.items.push({item:t,x:e,y:n})}function hi(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function am(i,t){return i.items.find(e=>e.item===t)}function tb(i,t){for(let e of[t.rot,!t.rot]){let n=Oe(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(xo(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}function Ue(i,t){let e=Oe(t);if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let a=Math.min(r,t.qty);if(s.item.qty+=a,t.qty-=a,t.qty<=0)return!0}let n=tb(i,t);return n?(t.rot=n.rot,yo(i,t,n.x,n.y),!0):!1}function Ni(i){return i.items.reduce((t,e)=>t+Di(e.item),0)}function jc(i,t){let e=0;for(let n of i)for(let s of n.items){let r=Oe(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function om(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){let a=Oe(r.item);if(a.type!=="ammo"||a.caliber!==t)continue;let o=Math.min(e-n,r.item.qty);if(r.item.qty-=o,n+=o,r.item.qty<=0&&hi(s,r.item),n>=e)return n}return n}function lm(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function cm(i,t=Math.random,e=0){let n=mo[i],s=Vi(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let a=0;a<r;a++){let o=lm(n.table,t),l=gn(o);Qt[o].stack&&(l.qty=Math.max(1,Math.round(Qt[o].stack*(.25+t()*.5)))),Qt[o].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Qt[o].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),Ue(s,l)}return s}function hm(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=lm(i,e),a=gn(r);Qt[r].stack&&(a.qty=Math.max(1,Math.round(Qt[r].stack*(.2+e()*.5)))),n.push(a)}return n}var um="gh-extract-save-v1",eb=10,Iu=30;function Lu(){return{primary:null,sidearm:null,armor:null,backpack:null,pockets:Vi(...rm),secure:Vi(...sm)}}function Rn(i){return i?(i.grid||(i.grid=Vi(...Qt[i.key].grid)),i.grid):null}function nb(){let i={money:25e3,stash:Vi(eb,Iu),loadout:Lu(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=gn("p9"),i.loadout.backpack=gn("bag1");let t=gn("a9");t.qty=45,Ue(i.loadout.pockets,t),Ue(i.loadout.pockets,gn("band")),Ue(i.stash,gn("vesper"));let e=gn("a9");return Ue(i.stash,e),Ue(i.stash,gn("medkit")),i}var hr=null;function dm(){try{let i=localStorage.getItem(um);if(i)return hr=JSON.parse(i),ib(hr),hr}catch{}return hr||(hr=nb()),hr}function Is(i){hr=i;try{localStorage.setItem(um,JSON.stringify(i))}catch{}}function ib(i){let t=e=>{e&&(e.items=e.items.filter(n=>Qt[n.item.key]))};t(i.stash),t(i.loadout.pockets),t(i.loadout.secure);for(let e of["primary","sidearm","armor","backpack"])i.loadout[e]&&!Qt[i.loadout[e].key]&&(i.loadout[e]=null);i.loadout.backpack&&t(Rn(i.loadout.backpack)),i.stash.h<Iu&&(i.stash.h=Iu)}function fm(i){let t=i.loadout;t.sidearm||(t.sidearm=gn("p9"));let e=gn("a9");e.qty=30,Ue(t.pockets,e),Ue(t.pockets,gn("band"))}function sb(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Du={lobby:{name:"\u7A7A\u4E2D\u5927\u5802",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function th(i,t="solstice"){let e=t==="matrix",n=sb(i),s=(A,W)=>A+Math.floor(n()*(W-A+1)),r=new Uint8Array(2116).fill(1),a=(A,W)=>A<0||W<0||A>=46||W>=46?1:r[W*46+A],o=(A,W,F)=>{A>0&&W>0&&A<45&&W<45&&(r[W*46+A]=F)},l=new Uint32Array(2116).fill(e?1713190:8006434),c=new Uint8Array(2116).fill(e?2:0),u=[];(function A(W,F,q,Q,ht){let V=q>=14,k=Q>=14;if(ht>4||!V&&!k||ht>2&&n()<.18){u.push({x:W,y:F,w:q,h:Q});return}if(V&&(!k||q>Q?!0:n()<.5)){let tt=s(6,q-7);A(W,F,tt,Q,ht+1),A(W+tt,F,q-tt,Q,ht+1)}else{let tt=s(6,Q-7);A(W,F,q,tt,ht+1),A(W,F+tt,q,Q-tt,ht+1)}})(1,1,44,44,0);let h=u.map((A,W)=>{let F=Math.max(4,A.w-s(2,3)),q=Math.max(4,A.h-s(2,3)),Q=A.x+1+Math.floor(n()*Math.max(1,A.w-F-1)),ht=A.y+1+Math.floor(n()*Math.max(1,A.h-q-1));return{id:W,x:Q,y:ht,w:F,h:q,cx:Q+F/2,cy:ht+q/2}});for(let A of h)for(let W=A.y;W<A.y+A.h;W++)for(let F=A.x;F<A.x+A.w;F++)o(F,W,0);let f=(A,W)=>{let F=Math.floor(A.cx),q=Math.floor(A.cy),Q=Math.floor(W.cx),ht=Math.floor(W.cy),V=n()<.5,k=(K,tt)=>{for(let ct=0;ct<2;ct++)for(let it=0;it<2;it++)a(K+it,tt+ct)===1&&(o(K+it,tt+ct,0),l[(tt+ct)*46+K+it]=e?1713190:8006434,c[(tt+ct)*46+K+it]=e?2:0)};if(V){for(;F!==Q;)k(F,q),F+=Math.sign(Q-F);for(;q!==ht;)k(F,q),q+=Math.sign(ht-q)}else{for(;q!==ht;)k(F,q),q+=Math.sign(ht-q);for(;F!==Q;)k(F,q),F+=Math.sign(Q-F)}k(F,q)},p=[...h].sort((A,W)=>A.cx+A.cy*.7-(W.cx+W.cy*.7));for(let A=1;A<p.length;A++)f(p[A-1],p[A]);for(let A=0;A<3;A++){let W=h[s(0,h.length-1)],F=h[s(0,h.length-1)];W!==F&&f(W,F)}let d=[...h].sort((A,W)=>W.w*W.h-A.w*A.h);d[0].type=e?"dome":"lobby";let x=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],g=d.slice(1);g.sort((A,W)=>A.w*A.h-W.w*W.h),g[0].type="vault";for(let A of g.slice(1))A.type=x.length>1&&n()<.7?x.splice(s(0,x.length-2),1)[0]:e?"bridge":"room";let m={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let A of h){A.type||(A.type=e?"bridge":"room"),A.type==="vault"&&A!==g[0]&&(A.type=e?"server":"room"),A.name=e&&m[A.type]||Du[A.type].name;for(let W=A.y;W<A.y+A.h;W++)for(let F=A.x;F<A.x+A.w;F++)l[W*46+F]=Du[A.type].floor,c[W*46+F]=Du[A.type].hard??(e?2:0)}let y=[],_=[],v=A=>{let W=[];for(let F=A.y;F<A.y+A.h;F++)for(let q=A.x;q<A.x+A.w;q++){if(a(q,F)!==0)continue;let Q=a(q,F-1)===1,ht=a(q,F+1)===1,V=a(q-1,F)===1,k=a(q+1,F)===1;if(!(Q||ht||V||k))continue;let K=!1;for(let tt=-1;tt<=1;tt++)for(let ct=-1;ct<=1;ct++){let it=q+ct,pt=F+tt;(it<A.x||pt<A.y||it>=A.x+A.w||pt>=A.y+A.h)&&a(it,pt)===0&&(K=!0)}K||W.push({x:q,y:F,face:Q?0:ht?2:V?3:1})}return W},T=A=>A.length?A.splice(s(0,A.length-1),1)[0]:null,M=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},b=e?{dome:["pillar","plinth","bench","serverbank","holo","coolpod"],server:["serverbank","coolpod","coolpod","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["robotarm","robotarm","coolpod","holo","locker"],gallery:["plinth","plinth","bench","holo"],office:["desk","serverbank","robotarm"],security:["desk","locker"],vault:["pillar","plinth","serverbank","coolpod"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]};for(let A of h){let W=v(A),F=Math.min(M[A.type].length,1+Math.floor(A.w*A.h/22));for(let Q=0;Q<F;Q++){let ht=T(W);if(!ht)break;o(ht.x,ht.y,3),_.push({x:ht.x,y:ht.y,face:ht.face,kind:M[A.type][Q%M[A.type].length],room:A.id})}let q=Math.floor(A.w*A.h/16);for(let Q=0;Q<q;Q++){let ht=b[A.type][s(0,b[A.type].length-1)],V=ht==="pillar"||ht==="shelf"||ht==="locker"||ht==="serverbank"||ht==="coolpod",k;if(ht==="pillar"||ht==="plinth"||ht==="table"||ht==="sofa"||ht==="stool"||ht==="planter"||ht==="holo"){let K=s(A.x+1,A.x+A.w-2),tt=s(A.y+1,A.y+A.h-2);if(a(K,tt)!==0)continue;k={x:K,y:tt,face:s(0,3)}}else k=T(W);k&&(o(k.x,k.y,V?2:3),y.push({x:k.x,y:k.y,face:k.face,kind:ht,tall:V}))}}rb(r,y,_,a);let S=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u897F\u4FA7\u6D88\u9632\u68AF","\u8D27\u8FD0\u7535\u68AF","\u5C4B\u9876\u76F4\u5347\u673A\u576A","\u540E\u53A8\u5783\u573E\u901A\u9053","\u89C2\u666F\u53F0\u7EF3\u964D\u70B9"],C=[];for(let A=1;A<45;A++)for(let W=1;W<45;W++)a(W,A)===0&&C.push({x:W,y:A});let R=A=>Math.min(A.x,A.y,45-A.x,45-A.y),I=C.filter(A=>R(A)<7&&a(A.x+1,A.y)===0&&a(A.x,A.y+1)===0&&a(A.x+1,A.y+1)===0),N=[];for(let A=0;A<4&&I.length;A++){let W=null,F=-1;for(let q=0;q<60;q++){let Q=I[s(0,I.length-1)],ht=99;for(let V of N)ht=Math.min(ht,Math.hypot(V.x-Q.x,V.y-Q.y));ht>F&&(F=ht,W=Q)}N.push({x:W.x+1,y:W.y+1,name:S[A],active:!0})}let O=[...N].sort(()=>n()-.5).slice(0,Math.max(0,N.length-2));for(let A of O)A.active=!1;let D=N.filter(A=>A.active),G=null,J=-1;for(let A=0;A<200;A++){let W=C[s(0,C.length-1)],F=99;for(let q of D)F=Math.min(F,Math.hypot(q.x-W.x,q.y-W.y));F>J&&a(W.x,W.y)===0&&(J=F,G=W)}return{seed:i,theme:t,g:r,at:a,floorCol:l,floorHard:c,rooms:h,props:y,containers:_,extracts:N,spawn:G,floorCells:C,rng:n}}function rb(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let o=0;o<2116;o++)if(i[o]===0){r=o;break}let a=()=>{let o=0;for(let l=0;l<2116;l++)i[l]===0&&o++;return o};for(let o=0;o<6;o++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let h=l.pop(),f=h%46,p=h/46|0;for(let[d,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=(p+x)*46+f+d;!s[g]&&i[g]===0&&(s[g]=1,c++,l.push(g))}}if(c===a())return;let u=!1;for(let h=t.length-1;h>=0;h--){let f=t[h],p=f.y*46+f.x,d=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(f.y+m)*46+f.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,t.splice(h,1),u=!0)}if(!u)for(let h=e.length-1;h>=0;h--){let f=e[h],p=f.y*46+f.x,d=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(f.y+m)*46+f.x+g;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,e.splice(h,1),u=!0)}if(!u)return}}var ui=i=>i!==0;function ab(i,t,e,n,s,r,a,o){let l=-1/0,c=1/0;for(let[u,h,f,p]of[[i,e,s,a],[t,n,r,o]]){if(Math.abs(h)<1e-9){if(u<f||u>p)return-1;continue}let d=(f-u)/h,x=(p-u)/h;if(d>x&&([d,x]=[x,d]),l=Math.max(l,d),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function Nu(i,t,e,n,s,r){let a=Math.floor(t/2),o=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,u=Math.abs(2/(n||1e-9)),h=Math.abs(2/(s||1e-9)),f=(n>0?(a+1)*2-t:t-a*2)/Math.abs(n||1e-9),p=(s>0?(o+1)*2-e:e-o*2)/Math.abs(s||1e-9),d=0,x=r,g=(m,y)=>{let _=i.colGrid&&m>=0&&y>=0&&m<46&&y<46?i.colGrid[y*46+m]:null;if(_)for(let v of _){if(!v.tall)continue;let T=ab(t,e,n,s,v.x0,v.z0,v.x1,v.z1);T>=0&&T<x&&(x=T)}};for(i.at(a,o)===2&&g(a,o);d<x&&(f<p?(d=f,f+=u,a+=l):(d=p,p+=h,o+=c),!(d>=x));){let m=i.at(a,o);if(m===1)return Math.min(d,x);if(m===2){if(!i.colGrid)return Math.min(d,x);g(a,o)}}return x}function vo(i,t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<.01?!0:Nu(i,t,e,r/o,a/o,o)>=o-.05}function pm(i,t,e,n,s){if(ui(i.at(n,s))){let x=null,g=1e9;for(let m=-2;m<=2;m++)for(let y=-2;y<=2;y++)if(!ui(i.at(n+y,s+m))){let _=y*y+m*m;_<g&&(g=_,x=[n+y,s+m])}if(!x)return null;[n,s]=x}let r=[],a=new Float32Array(2116).fill(1e9),o=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,u=s*46+n;a[c]=0;let h=x=>{let g=x%46,m=x/46|0,y=Math.abs(g-n),_=Math.abs(m-s);return Math.max(y,_)+.41*Math.min(y,_)};r.push([h(c),c]);let f=0;for(;r.length&&f++<4e3;){let x=0;for(let _=1;_<r.length;_++)r[_][0]<r[x][0]&&(x=_);let[,g]=r.splice(x,1)[0];if(g===u)break;if(l[g])continue;l[g]=1;let m=g%46,y=g/46|0;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){if(!v&&!_)continue;let T=m+v,M=y+_;if(ui(i.at(T,M))||v&&_&&(ui(i.at(m+v,y))||ui(i.at(m,y+_))))continue;let b=M*46+T,S=a[g]+(v&&_?1.414:1);S<a[b]&&(a[b]=S,o[b]=g,r.push([S+h(b),b]))}}if(o[u]<0&&c!==u)return null;let p=[],d=u;for(;d!==c&&d>=0;)p.push([(d%46+.5)*2,((d/46|0)+.5)*2]),d=o[d];return p.reverse()}function _o(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function ur(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qe;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=mm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);let d=mm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function mm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Pe(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let d=0;d<e;d++){let x=u.getComponent(f,d);o.setComponent(f+h,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var bo=new L;function vi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;bo.copy(t),bo[n]=0,bo.normalize();let c=.5*a/(a+o),u=1-bo.angleTo(i)/l;return Math.sign(bo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ls=class i extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,x=new L,g=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:x.set(1,0,0),p[y+0]=vi(x,c,"z","y",r,n),p[y+1]=1-vi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-vi(x,c,"z","y",r,n),p[y+1]=1-vi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-vi(x,c,"x","z",r,t),p[y+1]=vi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-vi(x,c,"x","z",r,t),p[y+1]=1-vi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-vi(x,c,"x","y",r,t),p[y+1]=1-vi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=vi(x,c,"x","y",r,t),p[y+1]=1-vi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function jn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let f=0;for(let p=-1;p<=1;p++)for(let d=-1;d<=1;d++)f+=r[(u+p+i)%i*i+(h+d+i)%i];c[u*i+h]=f/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let a=1e9,o=-1e9;for(let l of r)l<a&&(a=l),l>o&&(o=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-a)/(o-a||1);return r}function gm(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i);for(let o=0;o<i*i;o++){let l=t(o);a.data[o*4]=l[0],a.data[o*4+1]=l[1],a.data[o*4+2]=l[2],a.data[o*4+3]=255}return r.putImageData(a,0,0),Sn(s,e,n)}function Sn(i,t=1,e=!1){let n=new Kn(i);return n.wrapS=n.wrapT=bs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=tn),n}function Yn(i,t,e=2,n=1){return gm(t,s=>{let r=s%t,a=s/t|0,o=i[a*t+(r+1)%t]-i[a*t+(r-1+t)%t],l=i[(a+1)%t*t+r]-i[(a-1+t)%t*t+r],c=-o*e,u=-l*e,h=Math.hypot(c,u,1);return[(c/h*.5+.5)*255,(u/h*.5+.5)*255,(1/h*.5+.5)*255]},n)}function Ds(i,t,e,n,s=1){return gm(t,r=>{let a=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[a,a,a]},s)}function Ns(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),Sn(s,n,!0)}var zn=ut,eh=null;function Hu(){if(eh)return eh;let i=128,t=jn(i,{blur:1}),e=jn(i,{blur:1,dots:2600}),n=jn(i,{blur:0,fn:(m,y)=>(Math.sin(m*Math.PI/2)*.5+.5)*(Math.sin(y*Math.PI/2+(m>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Yn(t,i,.7,30),r=Ds(t,i,.55,.16,30),a=Yn(e,i,3,26),o=Ds(e,i,.8,.2,26),l=Yn(n,i,2.2,40),c=Ns(256,256,(m,y,_)=>{m.fillStyle="#5b3420",m.fillRect(0,0,y,_);for(let v=0;v<90;v++){let T=Math.random()*_,M=2+Math.random()*5,b=.01+Math.random()*.02,S=Math.random()*6;m.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,m.lineWidth=.6+Math.random()*1.8,m.beginPath();for(let C=0;C<=y;C+=4)m.lineTo(C,T+Math.sin(C*b+S)*M);m.stroke()}},7),u=Ns(256,256,(m,y,_)=>{m.fillStyle="#272d35",m.fillRect(0,0,y,_);let v=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let T=0;T<80;T++){m.fillStyle=v[T%v.length],m.globalAlpha=.88,m.beginPath();let M=Math.random()*y,b=Math.random()*_,S=8+Math.random()*22;for(let C=0;C<9;C++){let R=C/9*6.283,I=S*(.5+Math.random()*.6);m.lineTo(M+Math.cos(R)*I*1.4,b+Math.sin(R)*I)}m.fill()}m.globalAlpha=1},5),h=Ns(256,256,(m,y,_)=>{m.fillStyle="#4e5258",m.fillRect(0,0,y,_),m.strokeStyle="rgba(20,22,25,0.35)",m.lineWidth=2;for(let v=0;v<_;v+=64)m.beginPath(),m.moveTo(0,v),m.lineTo(y,v),m.stroke();for(let v=0;v<y;v+=64)m.beginPath(),m.moveTo(v,0),m.lineTo(v,_),m.stroke();m.strokeStyle="#c4c9cf",m.lineWidth=2,m.setLineDash([7,5]);for(let v=14;v<_;v+=64)m.beginPath(),m.moveTo(4,v),m.lineTo(y-4,v),m.stroke();for(let v=14;v<y;v+=64)m.beginPath(),m.moveTo(v,4),m.lineTo(v,_-4),m.stroke();m.setLineDash([])},6),f=Ns(128,128,(m,y,_)=>{m.fillStyle="#040a0b",m.fillRect(0,0,y,_),m.strokeStyle="#44e6d2",m.lineWidth=2.2,m.beginPath(),m.arc(64,64,54,0,7),m.stroke(),m.strokeStyle="rgba(68,230,210,0.28)",m.lineWidth=1.2,m.beginPath(),m.arc(64,64,42,0,7),m.stroke();for(let v=0;v<12;v++){let T=v*Math.PI/6;m.strokeStyle=v%3===0?"#7ef2e2":"#257a72",m.lineWidth=v%3===0?2.2:1.2,m.beginPath(),m.moveTo(64+Math.cos(T)*44,64+Math.sin(T)*44),m.lineTo(64+Math.cos(T)*51,64+Math.sin(T)*51),m.stroke()}m.strokeStyle="#8af5e6",m.lineWidth=2.5,m.lineCap="round",m.beginPath(),m.moveTo(64,64),m.lineTo(64,34),m.stroke(),m.beginPath(),m.moveTo(64,64),m.lineTo(88,76),m.stroke(),m.fillStyle="#44e6d2",m.beginPath(),m.arc(64,64,3.5,0,7),m.fill()},1);f.wrapS=f.wrapT=Nn,f.repeat.set(1,1);let p=Ns(128,64,(m,y,_)=>{m.fillStyle="#1e2024",m.fillRect(0,0,y,_),m.strokeStyle="#363a42",m.lineWidth=2,m.strokeRect(2,2,y-4,_-4),m.fillStyle="#e2e6ec",m.font="bold 20px sans-serif",m.textAlign="center",m.fillText("GH-HOLO",y/2,30),m.font="bold 13px monospace",m.fillStyle="#aeb6c2",m.fillText("UP \u25B8  |  R \u25B8",y/2,50)},1);p.wrapS=p.wrapT=Nn,p.repeat.set(1,1);let d=Ns(128,32,(m,y,_)=>{m.clearRect(0,0,y,_),m.font="bold 18px monospace",m.fillStyle="rgba(190,200,206,0.75)",m.textBaseline="middle",m.fillText("P9 \xB7 GH-0417",4,_/2)},1);d.wrapS=d.wrapT=Nn,d.repeat.set(1,1);let x=m=>new dn(m),g=m=>x({color:m,metalness:.05,roughness:.88,roughnessMap:o,normalMap:a,normalScale:new zn(.45,.45)});return eh={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new zn(.25,.25)}),alum:x({color:2895926,metalness:.78,roughness:.56,roughnessMap:r,normalMap:s,normalScale:new zn(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:fn}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new zn(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new zn(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:a,normalScale:new zn(1.4,1.4)}),stipTan:x({color:8153679,metalness:.05,roughness:.95,normalMap:a,normalScale:new zn(1.6,1.6)}),stipOdg:x({color:4475445,metalness:.05,roughness:.95,normalMap:a,normalScale:new zn(1.6,1.6)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:d,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new zn(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:h,color:11580602,roughness:.88,normalMap:l,normalScale:new zn(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new zn(.35,.35)}),sleeve:x({map:u,roughness:.94,normalMap:l,normalScale:new zn(.65,.65)}),lcd:x({map:f,emissiveMap:f,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:p,roughness:.45,metalness:.5}),dot:new Ie({color:16722458}),trit:new Ie({color:11075440})},eh}function Ve(i,t,e=.0025,n=null,s=6){let r=new Ks(i.map(l=>new zn(l[0],l[1])));if(n)for(let l of n)r.holes.push(new Zs(l.map(c=>new zn(c[0],c[1]))));let a=Math.max(5e-4,t-2*e),o=new Xr(r,{depth:a,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return o.rotateY(Math.PI/2),o.translate(-a/2,0,0),o}function Xt(i,t,e=16,n=i){let s=new qn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function Mo(i,t=24){let e=new Qs(i.map(n=>new zn(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function xm(i,t,e=.001){let n=new Xr(new Ks(i.map(s=>new zn(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var Ot=(i,t,e)=>new cn(i,t,e),Ne=(i,t,e,n=.004)=>new Ls(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),ob=(i,t)=>new $s(i,t,4,10);function Zn(i,t,e,n,s,r=.0032){return H(i,Xt(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function Fu(i,t,e,n){H(i,Ne(.024,.009,.028,.002),t.alum,0,n,e),H(i,Ne(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),H(i,Ot(.008,.004,.006),t.bore,0,n+.008,e-.006)}function H(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new Zt(t,e);return c.position.set(n,s,-r),c.rotation.set(a,o,l),i.add(c),c}function Fi(i,t,e,n,s){let r=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]).clone().sub(r),l=o.length(),c=new Zt(ob(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(c),c}function So(i,t,e,n,s,r=.021){H(i,Ot(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let a=e+.004;a<n-.003;a+=.01)H(i,Ot(r,.0035,.0052),t.alum,0,s+.0062,a)}function ym(i,t,e,n,s,r=8){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,u=s*c*c;a.push([i+u,e-n*c]),o.push([t+u*.9,e-n*c*.985])}return[...a,...o.reverse()]}function To(i,t,e,n,s,r,a){let o=[[n,r],[s,r],[s+.002,r-.006],[s-.004,a],[n-.004,a],[n-.006,a+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,a+.005],[n,a+.005]];H(i,Ve(o,.009,.0015,[l]),e),H(i,Ot(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function lb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s)),l,c;r>=a&&r>=o?(l=t.getZ(s),c=t.getY(s)):a>=o?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Pe(n,2))}function Gu(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);lb(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&Gu(e);for(let[e,n]of t){let s=ur(n);n.forEach(r=>r.dispose()),i.add(new Zt(s,e))}}var _i=(i,t,e)=>{let n=new we;return n.name=t,i.add(n),e[t]=n,n},Uu={};function cb(i){if(Uu[i])return Uu[i];let t=Ns(256,32,(e,n,s)=>{e.clearRect(0,0,n,s),e.font="bold 17px monospace",e.fillStyle="rgba(190,200,206,0.75)",e.textBaseline="middle",e.fillText(i,4,s/2)},1);return t.wrapS=t.wrapT=Nn,t.repeat.set(1,1),Uu[i]=new dn({map:t,transparent:!0,roughness:.5,metalness:.4})}function Bn(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])H(i,Ot(8e-4,a,r-s),t.bore,o*e,n,(s+r)/2),H(i,Ot(6e-4,5e-4,r-s),t.edge,o*e,n-a*.5-25e-5,(s+r)/2)}function ku(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])H(i,Ot(8e-4,s-n,a),t.bore,o*e,(n+s)/2,r),H(i,Ot(6e-4,s-n,5e-4),t.edge,o*e,(n+s)/2,r+a*.5+25e-5)}function nh(i,t,e,n,s,r){for(let a of[-1,1])H(i,Ot(7e-4,7e-4,r-s),t.edge,a*e,n,(s+r)/2)}function dr(i,t,e,n,s,r=.0022){for(let a of[-1,1])H(i,Xt(r,.003,10),t.edge,a*e+.0015,n,s,0,Math.PI/2),H(i,Ot(8e-4,r*1.5,6e-4),t.bore,a*(e+.0016),n,s,.6)}function Ou(i,t,e,n,s,r,a,o){let l=e*Math.cos(Math.PI/8),c=l*Math.SQRT1_2;for(let u=0;u<r;u++){let h=s+u*a;for(let f of[-1,1])H(i,Ne(.0016,.0062,o,.0016),t.bore,f*l,n,h),u%2===0&&H(i,Ne(.0016,.0055,o*.8,.0016),t.bore,f*c,n-c,h,0,0,-f*Math.PI/4);H(i,Ne(.0062,.0016,o,.0016),t.bore,0,n-l,h)}H(i,Xt(e*1.01,.004,8),t.edge,0,n,s+(r-1)*a+o,0,0,Math.PI/8)}function ih(i,t,e,n,s=t.stip){for(let r of[-1,1])H(i,Ve(e,.0016,5e-4),s,r*n,0,0)}function wo(i,t,e,n,s,r,a,o=!1){let l=H(i,new ke(r,a),cb(t),o?-e:e,n,s,0,o?-Math.PI/2:Math.PI/2);return l.userData.keep=!0,l}function Bu(i,t,e,n,s,r,a,o=16){for(let l=0;l<r;l++)H(i,Xt(e,a*.4,o),t.bore,0,n,s+l*a)}function vm(i,t,e,n,s){H(i,new hn(.0055,.0012,6,16),t.steel,e,n,s,0,Math.PI/2)}function Eo(i,t,e,n,s,r){let a=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]),l=s.isObject3D?s:new Zt(s,r);return l.position.lerpVectors(a,o,n),l.quaternion.setFromUnitVectors(new L(0,0,1),o.sub(a).normalize()),i.add(l),l}function Vu(i,t,e,n,s){let r=new L(e[0],e[1],-e[2]),o=new L(n[0],n[1],-n[2]).clone().sub(r),l=o.length(),c=new qn(s*1.18,s*.88,l,18,16,!1),u=c.attributes.position;for(let f=0;f<u.count;f++){let p=u.getX(f),d=u.getY(f),x=u.getZ(f),g=(d+l*.5)/l;if(Math.hypot(p,x)>1e-4){let y=Math.atan2(x,p),_=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),T=1+(Math.sin(y*2+g*13)*.08+Math.sin(y*3-g*9)*.045)*_;u.setX(f,p*T),u.setZ(f,x*T)}}c.computeVertexNormals();let h=new Zt(c,t.sleeve);h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(h),Eo(i,e,n,.08,new hn(s*.94,s*.22,6,16),t.sleeve)}function _m(i,t,e,n){let s=Eo(i,e,n,.11,new we,null);s.add(new Zt(new hn(.032,.0055,6,18),t.rubber));for(let u of[-.008,.008]){let h=new Zt(new hn(.0335,.0022,5,16),t.rubber);h.position.z=u,s.add(h)}let r=new we;s.add(r);let a=new Zt(new qn(.022,.023,.011,24),t.alum);a.position.y=.036,r.add(a);let o=new Zt(new hn(.0195,.0026,8,24),t.steel);o.rotation.x=Math.PI/2,o.position.y=.0415,r.add(o);for(let u of[-.022,.022]){let h=new Zt(Ot(.004,.005,.007),t.steel);h.position.set(u,.036,.007),r.add(h)}let l=new Zt(new Ys(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new Zt(new Ys(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function hb(i,t,[e,n],s=.32,r=-.035){let a=new we;a.position.set(0,n,-e),a.rotation.x=-s,i.add(a),H(a,Ne(.022,.09,.07,.007),t.glove,.024,0,.004);for(let o=0;o<3;o++)Fi(a,[.026,-.008-o*.022,.03],[-.02,-.008-o*.022,.036],.0095,t.glove);Fi(a,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Fi(a,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Fi(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),H(a,Ne(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let o=0;o<3;o++)H(a,Ne(.006,.014,.012,.002),t.gloveD,.031,-.008-o*.022,-.03);Vu(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Fi(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),Eo(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new hn(.031,.007,6,14),t.gloveD)}function ub(i,t,[e,n],s=.024){H(i,Ne(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Fi(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Fi(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),H(i,Ne(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),Vu(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Fi(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),Eo(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new hn(.029,.0065,6,14),t.gloveD),_m(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function db(i,t,[e,n],s=.3){let r=new we;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),H(r,Ne(.02,.082,.064,.006),t.glove,-.024,-.006,.01),H(r,Ne(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let a=0;a<4;a++)Fi(r,[-.024,.014-a*.019,.036],[.022,.01-a*.019,.044],.0085,t.glove);for(let a=0;a<3;a++)H(r,Ne(.006,.013,.011,.002),t.gloveD,-.03,.008-a*.019,.03);Fi(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Fi(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),Eo(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new hn(.029,.0065,6,14),t.gloveD),Vu(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),_m(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var Wu={p9(i,t,e){let n=_i(i,"slide",e);H(n,xm([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),H(n,xm([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),H(n,Ne(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let a=0;a<9;a++)H(n,Ot(.0014,.019,.0017),t.bore,r*.0124,0,-.058+a*.0042,.16);for(let a=0;a<5;a++)H(n,Ot(.0014,.016,.0017),t.bore,r*.0124,.001,.088+a*.0042,-.16);H(n,Ot(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),H(n,Ot(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),H(n,Ot(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),H(n,Ot(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}H(n,Ot(.006,.0012,.17),t.edge,0,.0208,.03),H(n,Ot(.0026,.01,.036),t.bore,.0121,.009,.022),H(n,Ot(.0095,.0014,.036),t.bore,.0044,.0207,.022),H(n,Ne(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)H(n,Ot(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);H(n,Ne(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])H(n,Ot(.0052,.0028,.008),t.steel,r,.0278,-.056),H(n,new Ke(.0011,6,4),t.trit,r,.0276,-.0518);H(n,Ne(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),H(n,new Ke(.0012,6,4),t.trit,0,.0274,.1128),H(i,Xt(.0066,.006),t.steel,0,.002,.123),H(i,Xt(.0045,.002),t.bore,0,.002,.128),H(i,Mo([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),H(i,Ot(.0098,.0075,.034),t.brassD,0,.0132,.022),H(i,Ve([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)H(i,Ot(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])H(i,Ot(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),H(i,Ot(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);H(i,Ne(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),H(i,Ne(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),H(i,Ne(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),H(i,Ne(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),Zn(i,t,-.0125,-.019,.012,.0022),Zn(i,t,.0125,-.019,.012,.0022),Zn(i,t,-.0135,-.022,-.052,.0022),Zn(i,t,.0135,-.022,-.052,.0022),H(i,new ke(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,H(i,Ve([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),H(i,Ve([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])H(i,Ve([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),H(i,Ve([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)H(i,Ot(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);To(i,t,t.poly,-.012,.036,-.028,-.054);let s=_i(i,"mag",e);return H(s,Ot(.024,.006,.046),t.steel,0,-.1225,-.058,.12),H(s,Ne(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),H(s,Ot(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){H(i,Ve([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.cera),H(i,Ve([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),H(i,Ve([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),To(i,t,t.poly,-.028,.03,-.044,-.07),H(i,Ve([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=_i(i,"mag",e);H(n,Ve([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),H(n,Ot(.028,.01,.055),t.poly,0,-.209,.079,.07),H(i,Xt(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8),H(i,Xt(.008,.06),t.steel,0,0,.29),H(i,Xt(.012,.036),t.steel,0,0,.35),H(i,Xt(.0048,.002),t.bore,0,0,.386),So(i,t,-.11,.165,.03),H(i,Ot(.018,.016,.03),t.alum,0,.047,.025);let s=H(i,new ke(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,H(i,Mo([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),H(i,Xt(.006,.012),t.alum,0,.087,.022,Math.PI/2),H(i,Xt(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=H(i,Xt(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let a=H(i,new Ke(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,Fu(i,t,-.088,.037);for(let l of[-.0215,.0215])Zn(i,t,l,-.018,-.015),Zn(i,t,l,-.018,.045);for(let l of[.012,-.02])H(i,Xt(.005,.19),t.alum,0,l,-.31);H(i,Ve([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),H(i,Xt(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),H(i,Ot(.002,.016,.036),t.bore,.0212,.008,.03);let o=_i(i,"bolt",e);H(o,Ot(.002,.011,.03),t.steel,.0205,.008,.03),nh(i,t,.0192,.0302,-.11,.16),Bn(i,t,.0211,.019,-.118,.158),Bn(i,t,.0211,-.024,-.118,.02),ku(i,t,.0211,-.028,.026,.125),ku(i,t,.0211,-.028,.026,-.098),dr(i,t,.0205,.012,-.108),dr(i,t,.0205,-.014,.155),wo(i,"VESPER 9MM GH-1182",.0213,-.012,.085,.05,.0062,!0),Bn(i,t,.0181,-.039,-.075,.028),Bn(i,t,.0171,-.05,.042,.094),H(i,Ne(.003,.005,.016,.0012),t.steel,-.019,-.036,-.03,.3);for(let l=0;l<3;l++)H(i,Ot(8e-4,.0016,.0016),t.edge,-.0186,-.031,-.041+l*.008);ih(i,t,[[-.042,-.05],[-.052,-.12],[-.088,-.116],[-.08,-.064]],.0155),Ou(i,t,.024,-.004,.19,4,.027,.016),H(i,Xt(.0123,.002),t.bore,0,0,.352);for(let l of[0,Math.PI/2])H(i,Ot(.0255,.0024,.018),t.bore,0,0,.377,0,0,l);for(let l=0;l<5;l++)H(n,Xt(.0018,.003,8),t.bore,.0135,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);for(let l=0;l<5;l++)H(n,Xt(.0018,.003,8),t.bore,-.0105,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);vm(i,t,-.019,-.055,-.322);for(let l=0;l<8;l++)H(i,Ot(.035,.0012,.002),t.bore,0,-.06+l*.012,-.3392);return{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.092,-.142,-.37]}},halcyon(i,t,e){H(i,Ve([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),H(i,Ve([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),H(i,Ve([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),To(i,t,t.alum,-.025,.03,-.038,-.062);let n=_i(i,"mag",e);H(n,Ve(ym(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)H(n,Ot(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);H(i,Xt(.015,.17),t.alum,0,.004,-.27),H(i,Ve([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),H(i,Ot(.042,.118,.012),t.rubber,0,-.017,-.36),H(i,Xt(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8),Ou(i,t,.025,.002,.15,6,.046,.024),So(i,t,-.1,.125,.03),So(i,t,.13,.42,.024),H(i,Xt(.0085,.08),t.steel,0,0,.42),H(i,Xt(.0155,.145,18),t.alum,0,0,.5),H(i,Xt(.016,.016,18),t.steel,0,0,.5),H(i,Xt(.0065,.002),t.bore,0,0,.646),Fu(i,t,.405,.03),H(i,Ne(.048,.007,.016,.002),t.steel,0,.027,-.098),H(i,Xt(.006,.026),t.steel,.019,.012,-.08),H(i,Ot(.002,.016,.04),t.bore,.0152,.01,.02);let s=_i(i,"bolt",e);H(s,Ot(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])Zn(i,t,c,-.014,-.085),Zn(i,t,c,-.014,.025),Zn(i,t,c,-.026,-.025),Zn(i,t,c,-.026,.005);H(i,Ne(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),H(i,Ne(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),H(i,Ve([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])H(i,Ve([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);H(i,Ne(.044,.006,.048,.0025),t.alum,0,.099,.032),H(i,Xt(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),H(i,Ot(.012,.008,.018),t.alum,0,.056,-.012),H(i,Ot(.002,.005,.012),t.brass,-.0225,.068,.022);let r=H(i,new ke(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,Fu(i,t,-.075,.037);let a=H(i,Ot(.033,.042,.002),t.clear,0,.074,.056);a.userData.keep=!0;let o=H(i,new hn(.0045,35e-5,6,32),t.dot,0,.074,.055);o.userData.keep=!0;let l=H(i,new Ke(6e-4,6,4),t.dot,0,.074,.055);l.userData.keep=!0,nh(i,t,.0136,.0302,-.098,.122),Bn(i,t,.0152,-.0062,-.09,.108,.0011),Bn(i,t,.0152,.022,-.095,.12),Bn(i,t,.0142,-.064,.04,.095),H(i,Ne(.008,.009,.022,.003),t.alum,.0172,.013,-.055),H(i,Xt(.0042,.004,12),t.edge,.0172,.013,-.07),H(i,Xt(.0012,.05,8),t.steel,.0157,-.0015,-.005);for(let c=0;c<3;c++)H(i,Ot(8e-4,.0016,.0016),t.edge,-.0152,-.013,-.066+c*.011);wo(i,"HALCYON 5.56 GH-2290",.0143,-.048,.066,.046,.0056,!0),dr(i,t,.0225,.045,.066,.0018),ih(i,t,[[-.036,-.052],[-.047,-.118],[-.08,-.114],[-.07,-.062]],.0155,t.stipTan),H(i,Xt(.0175,.006,12),t.steel,0,.004,-.118);for(let c of[Math.PI/4,-Math.PI/4])H(i,Ot(.036,.003,.0065),t.bore,0,.004,-.115,0,0,c);return Bn(i,t,.0201,.016,-.34,-.215),Bn(i,t,.0201,-.03,-.33,-.25),H(i,Ot(.041,.004,.018),t.bore,0,-.052,-.33),vm(i,t,-.0165,-.01,-.125),Bu(i,t,.0158,0,.53,7,.012,18),H(i,Mo([[.0156,0],[.0156,.001],[.012,.002],[.0065,.002]],18),t.edge,0,0,.645),H(n,Ne(.028,.008,.066,.002),t.poly,0,-.243,.117,.04),{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.646,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){H(i,Ve([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),H(i,Xt(.0115,.44),t.steel,0,.012,.12),H(i,Xt(.0085,.002),t.bore,0,.012,.561),H(i,Xt(.011,.37),t.steel,0,-.016,.12),H(i,Xt(.0125,.016),t.steel,0,-.016,.49),H(i,Ot(.012,.03,.012),t.steel,0,-.002,.47),H(i,new Ke(.0028,8,6),t.brass,0,.0255,.552),H(i,Ot(.034,.004,.18),t.steel,0,.0255,.2);let n=_i(i,"pump",e);H(n,Xt(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)H(n,Xt(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);H(i,Ve([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),H(i,Ot(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),To(i,t,t.steel,-.02,.035,-.028,-.054),H(i,Ot(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let a=-.02+r*.022;H(i,Xt(.0105,.044,12),t.hull,-.031,-.012,a,Math.PI/2),H(i,Xt(.011,.011,12),t.brass,-.031,-.023,a,Math.PI/2)}H(i,Ot(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])Zn(i,t,r,-.01,-.04),Zn(i,t,r,-.01,.03);nh(i,t,.0152,.0315,-.066,.098),Bn(i,t,.0171,.02,-.08,.115),Bn(i,t,.0171,-.022,-.085,.115),ku(i,t,.0171,-.028,.03,.108),H(i,Ot(.002,.017,.05),t.bore,.0171,.006,.045),H(i,Ot(.0015,.015,.02),t.edge,.0166,.006,.03),H(i,Xt(.0035,.04,10),t.steel,.02,-.026,0,0,Math.PI/2),H(i,Xt(.0037,.003,10),t.hull,.0205,-.026,0,0,Math.PI/2),dr(i,t,.017,-.016,-.065),dr(i,t,.017,-.016,.098),wo(i,"BREAKER 12GA GH-0731",.0172,-.014,.05,.06,.0065);for(let r of[.2,.346])H(n,Xt(.0228,.004,20),t.steel,0,-.008,r).scale.set(1,.92,1);Bu(i,t,.0128,-.016,.493,3,.005,12),dr(i,t,.006,-.002,.464,.0016),ih(i,t,[[-.095,.012],[-.095,-.026],[-.15,-.045],[-.16,.006]],.0183),H(i,new hn(.0055,.0012,6,16),t.steel,0,-.106,-.33,0,Math.PI/2);for(let r=0;r<8;r++)H(i,Ot(.002,.0012,.006),t.bore,0,.0275,.13+r*.024);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){H(i,Ve([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),H(i,Ve([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),H(i,Ve([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),To(i,t,t.alum,-.028,.032,-.043,-.068);let n=_i(i,"mag",e);H(n,Ve(ym(.11,.046,-.07,.13,.016),.028,.003),t.steel),H(n,Ot(.032,.01,.072),t.poly,0,-.2,.094),H(i,Xt(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8),Ou(i,t,.028,.003,.17,6,.05,.026),So(i,t,-.115,.14,.034),So(i,t,.145,.49,.029),H(i,Xt(.0095,.12),t.steel,0,0,.5),H(i,Xt(.015,.065),t.steel,0,0,.62);for(let o=0;o<3;o++)for(let l of[-.0152,.0152])H(i,Ot(.003,.016,.009),t.bore,l,0,.634+o*.016);H(i,Xt(.0055,.002),t.bore,0,0,.686),H(i,Xt(.016,.19),t.alum,0,.004,-.31),H(i,Ve([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),H(i,Ot(.047,.138,.012),t.rubber,0,-.032,-.41),H(i,Ot(.046,.006,.016),t.alum,0,.031,-.112),H(i,Ot(.002,.017,.045),t.bore,.0167,.012,.02);let s=_i(i,"bolt",e);H(s,Ot(.002,.012,.04),t.steel,.016,.012,.02);for(let o of[-.016,.016])Zn(i,t,o,-.015,-.095),Zn(i,t,o,-.015,.03),Zn(i,t,o,-.028,-.028);for(let o of[-.03,.085])H(i,Ot(.03,.026,.016),t.alum,0,.05,o),H(i,Mo([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,o);H(i,Mo([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),H(i,Xt(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),H(i,Xt(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),H(i,Xt(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),H(i,Xt(.0225,.001,28),t.glass,0,.074,.209);let r=_i(i,"lens",e),a=H(r,new Ys(.0172,32),t.glass,0,.074,-.114);a.userData.keep=!0,nh(i,t,.0148,.0342,-.11,.135),Bn(i,t,.0167,-.0082,-.105,.12,.0011),Bn(i,t,.0167,.025,-.112,.135),Bn(i,t,.0157,-.066,.045,.11),H(i,Ne(.008,.009,.022,.003),t.alum,.019,.016,-.062),H(i,Xt(.0042,.004,12),t.edge,.019,.016,-.077),wo(i,"MARROW 7.62 GH-3355",.0157,-.05,.078,.046,.0056,!0),dr(i,t,.0165,.02,.12),ih(i,t,[[-.038,-.056],[-.05,-.122],[-.086,-.118],[-.076,-.066]],.016,t.stipOdg);for(let o of[-.24,-.33])H(i,Xt(.0045,.006,12),t.edge,.0285,.047,o,0,Math.PI/2);Bn(i,t,.0226,.036,-.395,-.2),Bn(i,t,.0226,-.06,-.39,-.23),H(i,Xt(.005,.003,12),t.bore,.0242,-.08,-.38,0,Math.PI/2),Bu(i,t,.0218,.074,-.108,7,.006,24);for(let o of[.1,.104,.108])H(i,Xt(.0113,.0012,20),t.bore,0,o,.035,Math.PI/2);for(let o of[.0126,.0166,.0206])H(i,Xt(.0113,.0012,20),t.bore,o,.074,.035,0,Math.PI/2);for(let o=0;o<10;o++){let l=o/10*Math.PI*2;H(i,Ot(8e-4,.004,.0012),t.edge,Math.cos(l)*.0114,.106,.035+Math.sin(l)*.0114,0,-l)}return H(i,Ot(.0012,.0016,.004),t.edge,0,.0962,-.085),wo(i,"GH 3-12x44",.0158,.074,.03,.034,.0045,!0),{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},zu={};function bm(i){if(zu[i])return zu[i];let t=Hu(),e=new we,n=Wu[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&o.deleteAttribute(h);let l=a.material.color||new Bt(.2,.2,.2),c=o.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([l.r,l.g,l.b],h*3);o.setAttribute("color",new Pe(u,3)),o.setAttribute("uv",new Pe(new Float32Array(c*2),2)),s.push(o),a.geometry.dispose()});let r=ur(s);return s.forEach(a=>a.dispose()),r.rotateY(Math.PI),zu[i]={geo:r,meta:n}}function Mm(i){let t=Hu(),e=new we;return Wu[i](e,t,{}),Gu(e),e}function Sm(i){let t=Hu(),e=new we,n={},s=Wu[i](e,t,n);return hb(e,t,s.grip,s.tilt,s.trigV),s.fore?ub(_i(e,"lh",n),t,s.fore,s.foreR):db(_i(e,"lh",n),t,s.grip,s.tilt),Gu(e),s.ads=[0,-s.sightH,s.eyeU-s.eyeDist],{group:e,meta:s,parts:n}}function sh(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var Co=new Ms(new Uint8Array([0,0,0,255]),1,1);Co.needsUpdate=!0;var Ye={tRefl:{value:Co},uReflMat:{value:new Kt},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},Ao=new L,rh=new L,ah=new L,Xu=new Kt,Ro=new si,Tm=new Re,as=new Re,lh=class{constructor(){this.rt=new Ze(4,4,{type:rn,generateMipmaps:!0,minFilter:gi}),this.cam=new en,this.hide=[],this.scale=.5,this.on=!0,Ye.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(!this.on){Ye.uReflOn.value=0,Ye.tRefl.value=Co;return}let s=this.cam;n.updateMatrixWorld(),Ao.setFromMatrixPosition(n.matrixWorld),Xu.extractRotation(n.matrixWorld),rh.set(0,0,-1).applyMatrix4(Xu).add(Ao),ah.set(0,1,0).applyMatrix4(Xu),s.position.set(Ao.x,-Ao.y,Ao.z),s.up.set(ah.x,-ah.y,ah.z),s.lookAt(rh.x,-rh.y,rh.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,Ye.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),Ro.set(new L(0,1,0),0).applyMatrix4(s.matrixWorldInverse),as.set(Ro.normal.x,Ro.normal.y,Ro.normal.z,Ro.constant);let a=r.elements;Tm.set((Math.sign(as.x)+a[8])/a[0],(Math.sign(as.y)+a[9])/a[5],-1,(1+a[10])/a[14]);let o=as.dot(Tm);Math.abs(o)>1e-5&&(as.multiplyScalar(2/o),a[2]=as.x,a[6]=as.y,a[10]=as.z+1-.003,a[14]=as.w),s.projectionMatrixInverse.copy(r).invert(),Ye.uReflOn.value=0,Ye.tRefl.value=Co;for(let c of this.hide)c.visible=!1;let l=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(l);for(let c of this.hide)c.visible=!0;Ye.tRefl.value=this.rt.texture,Ye.uReflOn.value=1}dispose(){this.rt.dispose(),Ye.tRefl.value===this.rt.texture&&(Ye.tRefl.value=Co)}},Em=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function Am(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ye,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Em),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function Rm(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=Ye.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Em),e.fragmentShader=`varying vec3 vLkW;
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
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function Cm(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function Pm(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let o=0;o<46;o++)for(let l=0;l<46;l++)i.at(l,o)===1&&s.fillRect(l*8-1.5,o*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let o of i.colliders||[])o.y1>.25&&s.fillRect(o.x0*r-1,o.z0*r-1,(o.x1-o.x0)*r+2,(o.z1-o.z0)*r+2);s.filter="none";let a=new Kn(n);return a.colorSpace=Li,a.flipY=!1,a.minFilter=bn,a.generateMipmaps=!1,Ye.tAO.value&&Ye.tAO.value.dispose(),Ye.tAO.value=a,Ye.uWorld.value=92,a}var wm={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},fb=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,pb=`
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
  float top = mix(hmin, hmax, pow(max(h1(id + sd), 0.0), 1.7));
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
  c += uHaze * 0.04 * pow(clamp(1.0 - abs(dot(rd, vN)), 0.0, 1.0), 3.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(8.0)), 1.0);
  #include <colorspace_fragment>
}`,oh=[];function Im(i="solstice"){let t=wm[i]||wm.solstice,e=s=>new L(...s),n=new un({uniforms:{uTime:{value:0},uRain:{value:t.rain},uLit:{value:t.lit},uFogK:{value:t.fog},uTop:{value:e(t.top)},uHor:{value:e(t.hor)},uHaze:{value:e(t.haze)},uBld:{value:e(t.bld)},uWin:{value:e(t.win)},uWin2:{value:e(t.win2)},uAcc:{value:e(t.acc)},uSunC:{value:e(t.sun)},uSun:{value:new L(-40,7,-25).normalize()}},vertexShader:fb,fragmentShader:pb});return oh.push(n),oh.length>3&&oh.shift(),n}function Lm(i){Ye.uTime.value+=i;for(let t of oh)t.uniforms.uTime.value+=i;for(let t of fr)t(Ye.uTime.value)}function Dm(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=Ye.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var fr=[],qu=[],Po=i=>qu.push(i),Nm=()=>qu.splice(0);function Fm(){fr.length=0,qu.length=0}function Io(i=4583644,t=.6,e=1,n=!1){return new un({defines:n?{LAND:1}:{},uniforms:{uTime:Ye.uTime,uCol:{value:new Bt(i).multiplyScalar(e)},uSpin:{value:t}},vertexShader:`uniform float uTime, uSpin; varying vec3 vWP, vWN, vLP;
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
  float fr = pow(clamp(1.0 - abs(dot(normalize(vWN), v)), 0.0, 1.0), 2.0);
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
}`,transparent:!0,blending:oi,depthWrite:!1,side:fn})}function Um(){return new un({uniforms:{uTime:Ye.uTime},vertexShader:"varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vL, vWP, vWN;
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
}`,transparent:!0,depthWrite:!1})}function km(i=.9){return new un({uniforms:{uTime:Ye.uTime,tRefl:Ye.tRefl,uReflMat:Ye.uReflMat,uReflOn:Ye.uReflOn,uDepth:{value:i}},vertexShader:"uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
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
}`})}var Dt=Math.random,Hn=ut,Me=i=>new dn(i),Fs=(i,t,e)=>new Ie({color:new Bt(i,t,e)});function Je(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function mb(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function Ui(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let a=(Dt()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function Do(i,t,e,n,s,r){let a=mb(e);return{map:Sn(t,r,!0),normalMap:Yn(a,i,s,r),roughnessMap:n?Sn(n,r):null}}function gb(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let u=-20;u<=20;u++){let h=c*128+u*32,f=-c*128+u*32;for(let p of[[h,f,128,32],[h+128,f+32-128,32,128]]){let d=(p[0]%512+512)%512,x=(p[1]%512+512)%512,g=d+","+x+","+p[2];n.has(g)||(n.add(g),s.push([d,x,p[2],p[3]]))}}let r=(c,u)=>{for(let h of s)for(let f of[0,-512])for(let p of[0,-512])u(c,h[0]+f,h[1]+p,h[2],h[3])},a=Je(512,512,c=>{for(let u of s)u.c=`hsl(${24+Dt()*9},${38+Dt()*16}%,${25+Dt()*13}%)`;r(c,(u,h,f,p,d)=>{let x=s.find(m=>(m[0]-h)%512===0&&(m[1]-f)%512===0&&m[2]===p);u.fillStyle=x.c,u.fillRect(h,f,p,d),u.save(),u.beginPath(),u.rect(h,f,p,d),u.clip();let g=p>d;for(let m=0;m<7;m++){u.strokeStyle=`rgba(${Dt()<.5?"35,18,8":"120,72,38"},${.12+Dt()*.18})`,u.lineWidth=.6+Dt()*1.4,u.beginPath();let y=Dt()*(g?d:p),_=.02+Dt()*.05,v=1+Dt()*2,T=Dt()*6;for(let M=0;M<=(g?p:d);M+=4)g?u.lineTo(h+M,f+y+Math.sin(M*_+T)*v):u.lineTo(h+y+Math.sin(M*_+T)*v,f+M);u.stroke()}u.restore(),u.strokeStyle="rgba(18,9,4,.75)",u.lineWidth=1.5,u.strokeRect(h+.5,f+.5,p-1,d-1)}),Ui(c,512,512,10)}),o=Je(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(u,h,f,p,d)=>{u.fillStyle=`rgb(${215+Dt()*40|0},0,0)`,u.strokeStyle="#000",u.lineWidth=2.5,u.strokeRect(h,f,p,d)})}),l=Je(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(u,h,f,p,d)=>{u.strokeStyle="rgb(220,220,220)",u.lineWidth=2,u.strokeRect(h,f,p,d)}),Ui(c,512,512,30)});return Do(512,a,o,l,3,1)}function $u(i="solstice"){let n=i==="matrix",s=(l,c,u)=>{let h=n?6:4;for(let f=0;f<h;f++){let p=c+Dt()*256,d=u+Dt()*256,x=Dt()*6.28,g=[];for(let y=0;y<70;y++)g.push([p,d]),x+=(Dt()-.5)*.5,p+=Math.cos(x)*6,d+=Math.sin(x)*6;let m=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[y,_]of m)l.lineWidth=y*(.5+Dt()),l.strokeStyle=_,l.beginPath(),g.forEach(v=>l.lineTo(v[0],v[1])),l.stroke()}},r=Je(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=c*256,f=u*256,p=l.createLinearGradient(h,f,h+256,f+256);if(n){let d=26+Dt()*10;p.addColorStop(0,`rgb(${d},${d+5},${d+7})`),p.addColorStop(1,`rgb(${d-6},${d-1},${d+1})`)}else{let d=222+Dt()*10;p.addColorStop(0,`rgb(${d},${d-8},${d-18})`),p.addColorStop(1,`rgb(${d-12},${d-20},${d-32})`)}l.fillStyle=p,l.fillRect(h,f,256,256),l.save(),l.beginPath(),l.rect(h,f,256,256),l.clip(),l.filter="blur(3px)";for(let d=0;d<4;d++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+Dt()*35|0},${145+Dt()*30|0},${100+Dt()*25|0},0.08)`,l.beginPath(),l.ellipse(h+Dt()*256,f+Dt()*256,28+Dt()*55,16+Dt()*38,Dt()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,h,f),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ui(l,512,512,4)}),a=Je(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),o=Je(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=(n?42:32)+(Dt()*(n?16:24)|0);l.fillStyle=`rgb(${h},${h},${h})`,l.fillRect(c*256,u*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(Dt()*512,Dt()*512,30+Dt()*75,16+Dt()*40,Dt()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ui(l,512,512,n?12:10)});return Do(512,r,a,o,n?2.6:2,1)}function xb(){let t=Je(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,a,o)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,a),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,o*.55,o*.18,o*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,a,o*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,a,o*.14,0,7),n.fill()};s(128,128,44);for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s(r,a,30);n.fillStyle="#ababab";for(let[r,a]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,a,6,0,7),n.fill();Ui(n,256,256,34)}),e=jn(256,{blur:0});return{map:Sn(t,2,!0),normalMap:Yn(e,256,2.2,2),roughnessMap:null}}function yb(){let e=Je(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32){let l=228+Dt()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(o+1.5,a+1.5,29,29)}Ui(r,256,256,6)}),n=Je(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)}),s=Je(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)});return Do(256,e,n,s,2,1)}var ch={};function zm(i="solstice"){if(ch[i])return ch[i];let t=i==="matrix",e=xb(),n=gb(),s=$u(i),r=yb();return ch[i]=[Me({...e,roughness:.97,normalScale:new Hn(.7,.7)}),Me({...n,roughness:1,normalScale:new Hn(.6,.6),envMapIntensity:1.15}),Me({...s,roughness:1,normalScale:new Hn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Me({...r,color:t?new Bt(2239534):new Bt(16777215),roughness:t?.5:1,normalScale:new Hn(.6,.6),envMapIntensity:t?1.4:.8})],ch[i]}var hh={};function Hm(i="solstice"){if(hh[i])return hh[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,a=Math.round(e-1*n),o=a+12,l=e-22,c=(d,x,g)=>{d.save(),d.translate(x,g),d.scale(1,s),d.beginPath();for(let m of[1,-1])d.moveTo(0,-46),d.bezierCurveTo(m*34,-34,m*38,2,m*10,12),d.bezierCurveTo(m*34,20,m*22,44,0,50);d.fill(),d.beginPath(),d.arc(0,-56,6,0,7),d.fill(),d.lineWidth=3;for(let m of[1,-1])d.beginPath(),d.arc(m*30,-6,10,.5,5.6),d.stroke(),d.beginPath(),d.moveTo(m*8,54),d.quadraticCurveTo(m*30,64,m*44,52),d.stroke();d.restore()},u=(d,x,g,m,y,_,v,T)=>{if(d.fillStyle=x,d.fillRect(0,0,e,a),T){d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let M=0;M<8;M++)for(let b=-1;b<5;b++)T(d,b*128+M%2*64+64,r+30+M*128*s);d.restore()}d.fillStyle=g,d.fillRect(0,0,e,r),d.fillStyle=m,d.fillRect(0,a,e,o-a),d.fillStyle=y,d.fillRect(0,o,e,l-o);for(let M of[18,e/2+10])d.fillStyle=_,d.fillRect(M,o+14,e/2-28,l-o-28);d.fillStyle=v,d.fillRect(0,l,e,e-l)},h=Je(e,e,d=>{if(t){u(d,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let m=0;m<14;m++){let y=Dt()*e,_=r+Dt()*(a-r),v=Math.PI*.48+(Dt()-.5)*.6;d.strokeStyle=m%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",d.lineWidth=1.2+Dt()*2.8,d.beginPath();for(let T=0;T<45;T++)d.lineTo(y,_),v+=(Dt()-.5)*.4,y+=Math.cos(v)*6,_+=Math.sin(v)*6;d.stroke()}d.restore(),d.fillStyle="rgba(6,10,11,0.55)";for(let m=0;m<e;m+=128)d.fillRect(m,r,2,a-r);d.fillStyle="rgba(130,114,78,0.28)",d.fillRect(0,r,e,2),d.fillRect(0,a+2,e,2)}else{u(d,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(m,y,_)=>{m.fillStyle="rgba(155,115,62,.14)",m.strokeStyle="rgba(155,115,62,.14)",c(m,y,_)}),d.fillStyle="rgba(110,82,52,.14)";for(let m=0;m<e;m+=128)d.fillRect(m,r,2,a-r);d.fillStyle="#c89e52",d.fillRect(0,r,e,3),d.fillStyle="#2c180c",d.fillRect(0,a-3,e,3),d.fillRect(0,o-2,e,3),d.fillStyle="rgba(255,220,160,.28)",d.fillRect(0,a+2,e,2)}let x=d.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),d.fillStyle=x,d.fillRect(0,0,e,72);let g=d.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),d.fillStyle=g,d.fillRect(0,e-56,e,56),Ui(d,e,e,6)}),f=Je(e,e,d=>u(d,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,m)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,m)})),p=Je(e,e,d=>u(d,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return hh[i]=Me({...Do(e,h,f,p,5,1),roughness:1,normalScale:new Hn(.8,.8),envMapIntensity:t?1.25:.9}),hh[i]}var uh={};function Gm(i="solstice"){if(uh[i])return uh[i];let t=i==="matrix",e=256,n=26,s=Je(e,e,a=>{a.fillStyle=t?"#131a1c":"#efe5d2",a.fillRect(0,0,e,e);let o=a.createLinearGradient(0,n,0,e-n);t?(o.addColorStop(0,"#0c1113"),o.addColorStop(.2,"#182124"),o.addColorStop(1,"#131a1c")):(o.addColorStop(0,"#bfa98c"),o.addColorStop(.16,"#f2e8d4"),o.addColorStop(1,"#e6dac4")),a.fillStyle=o,a.fillRect(n,n,e-2*n,e-2*n),a.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",a.lineWidth=2.5,a.strokeRect(n,n,e-2*n,e-2*n),a.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),Ui(a,e,e,5)}),r=Je(e,e,a=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),a.fillStyle="#555",a.fillRect(n,n,e-2*n,e-2*n),a.fillStyle="#888",a.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return uh[i]=Me({...Do(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Hn(.7,.7)}),uh[i]}var dh=null;function Yu(){if(dh)return dh;let i=(d,x)=>Je(256,256,(g,m,y)=>{g.fillStyle=d,g.fillRect(0,0,m,y);for(let _=0;_<80;_++){let v=Dt()*y,T=2+Dt()*6,M=.01+Dt()*.03,b=Dt()*6;g.strokeStyle=`rgba(${Dt()<.6?x:"160,110,70"},${.12+Dt()*.25})`,g.lineWidth=.6+Dt()*2,g.beginPath();for(let S=0;S<=m;S+=4)g.lineTo(S,v+Math.sin(S*M+b)*T);g.stroke()}Ui(g,m,y,8)}),t=jn(128,{blur:1}),e=jn(128,{blur:0}),n=Yn(t,128,1.5,3),s=Yn(e,128,2.5,12),r=Ds(t,128,.5,.25,3),a=d=>(d.userData.box=!0,d),o=a(Me({map:Sn(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Hn(.2,.2),envMapIntensity:1.1})),l=a(Me({map:Sn(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Hn(.2,.2)})),c=d=>a(Me({color:d,roughness:.95,normalMap:s,normalScale:new Hn(.5,.5)})),u=$u(),h=$u("matrix"),f=Sn(Je(512,512,(d,x,g)=>{d.fillStyle="#0b1012",d.fillRect(0,0,x,g);for(let m=0;m<16;m++){let y=m*32+2;d.fillStyle=m%3===0?"#141c1f":"#101618",d.fillRect(8,y,x-16,28),d.strokeStyle="#222e32",d.lineWidth=1,d.strokeRect(8,y,x-16,28),d.fillStyle="#070a0b";for(let _=22;_<x-110;_+=14)d.fillRect(_,y+7,8,14);for(let _=0;_<4;_++){let v=x-92+_*18,T=Dt();d.fillStyle=T<.55?"#4ce8d8":T<.8?"#58e078":"#e8a848",d.fillRect(v,y+11,5,5)}}}),1,!0),p=Sn(Je(256,192,(d,x,g)=>{d.fillStyle="#081416",d.fillRect(0,0,x,g),d.strokeStyle="#2b7a74",d.lineWidth=2,d.strokeRect(6,6,x-12,g-12),d.fillStyle="#4ce0cf",d.fillRect(14,14,x-28,18),d.fillStyle="#081416",d.font="bold 11px monospace",d.fillText("MATRIX // NODE_60F",20,27),d.fillStyle="rgba(76,224,207,0.75)";for(let m=0;m<6;m++)d.fillRect(16,44+m*16,80+m*53%110,6);d.strokeStyle="#6cf5e6",d.lineWidth=2,d.beginPath();for(let m=16;m<x-16;m+=6)d.lineTo(m,158+Math.sin(m*.08)*12);d.stroke()}),1,!0);return dh={wood:o,oak:l,dark:a(Me({map:o.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Hn(.2,.2)})),leather:a(Me({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Hn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:a(Me({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,roughness:1,normalScale:new Hn(.3,.3)})),darkMarble:a(Me({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Hn(.4,.4),envMapIntensity:1.3})),darkMetal:Me({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Hn(.18,.18)}),rackFace:Me({map:f,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Me({map:p,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Me({color:13936212,metalness:.95,roughness:.24}),steel:Me({color:9409947,metalness:.85,roughness:.35}),black:Me({color:1908257,metalness:.6,roughness:.45}),ceramic:Me({color:1710620,roughness:.25}),white:Me({color:16052714,roughness:.3}),plant:Me({color:2905128,roughness:.7}),green:Me({color:4147770,roughness:.7}),red:Me({color:9053216,roughness:.5}),amber:Me({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Me({color:1853988,roughness:.08,emissive:666128}),bottleC:Me({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:Cm(Me({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:Fs(2.2,1.45,.8),bulb:Fs(3.6,2.6,1.6),led:Fs(2.1,1.4,.85),cyanLed:Fs(.45,2.05,1.95),whiteLed:Fs(1.85,2.15,2.2),back:Fs(1.1,.62,.32),candle:Fs(3,1.6,.6),screen:Fs(.4,1.4,2.6)},dh}var We=(i,t,e,n=.04)=>new Ls(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),yt=(i,t,e)=>new cn(i,t,e),pe=(i,t,e=16,n=i,s=!1)=>new qn(n,i,t,e,1,s),Lo=(i,t=20)=>new Qs(i.map(e=>new Hn(e[0],e[1])),t);function X(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,u=1,h=1){let f=new Zt(t,e);return f.position.set(n,s,r),f.rotation.set(a,o,l),f.scale.set(c,u,h),i.add(f),f}function pr(i,t,e,n){let s=new we;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function vb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s));n[s*2]=r>=a&&r>=o?t.getZ(s):t.getX(s),n[s*2+1]=a>r&&a>o?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Pe(n,2))}function Zu(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[],r=[],a=new Set;i.traverse(o=>{o.userData.dyn&&(r.push(o),o.traverse(l=>a.add(l)))}),i.traverse(o=>{if(!o.isMesh||a.has(o))return;let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();l.applyMatrix4(o.matrixWorld);for(let c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);(o.material.userData.box||!l.attributes.uv)&&vb(l),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(l),s.push(o.geometry)});for(let[o,l]of n){let c=ur(l);l.forEach(h=>h.dispose());let u=new Zt(c,o);u.receiveShadow=!0,u.castShadow=e,t.add(u)}s.forEach(o=>o.dispose());for(let o of r)o.matrixWorld.decompose(o.position,o.quaternion,o.scale),t.add(o)}function Om(i,t,e,n,s){let r=pr(i,e,n,s);X(r,We(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[a,o]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])X(r,pe(.018,.44,8),t.wood,a,.22,o);X(r,We(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),X(r,yt(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),X(r,yt(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var _b=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],fh=null;function Bm(){if(fh)return fh;let i=Io(4583644,.35,.7);return i.wireframe=!0,fh={wire:i,globe:Io(4583644,.35,.4,!0),ring:Io(8059135,-.25,1),cone:Io(4583644,0,.18),liquid:Um()},fh}var Ku={bed:(i,t)=>{X(i,We(1.85,.3,2,.03),t.wood,0,.15,.02),X(i,We(1.74,.24,1.9,.07),t.cloth,0,.42,.02),X(i,We(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])X(i,We(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);X(i,We(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)X(i,new Ke(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{X(i,We(1.9,.3,.86,.05),t.leather,0,.25,0),X(i,We(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])X(i,We(.18,.56,.86,.07),t.leather,e*.86,.38,0),X(i,We(.8,.14,.64,.06),t.leather,e*.41,.46,.06),X(i,We(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])X(i,pe(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{X(i,pe(.3,.03,24),t.black,0,.015,0),X(i,pe(.06,.72,12),t.black,0,.37,0),X(i,pe(.55,.04,32),t.oak,0,.74,0),X(i,pe(.585,.02,32),t.cloth,0,.77,0),X(i,pe(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])X(i,pe(.11,.012,20),t.white,e,.787,0),X(i,pe(.025,.1,10,.03),t.glass,e*.6,.83,.25);X(i,pe(.035,.07,10),t.candle,0,.82,0),X(i,Lo([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),Om(i,t,-.74,0,Math.PI/2),Om(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{X(i,pe(.2,.02,20),t.brass,0,.01,0),X(i,pe(.025,.68,10),t.brass,0,.35,0),X(i,new hn(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),X(i,We(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{X(i,Lo([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),X(i,pe(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;X(i,new Ke(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+Dt()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){X(i,We(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),X(i,yt(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),X(i,We(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])X(i,yt(.045,3.4-.44,.045),t.black,n,3.4/2,s),X(i,yt(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}X(i,We(1.52,.14,1.52,.025),t.dark,0,.07,0),X(i,We(1.42,.22,1.42,.02),t.brass,0,.24,0),X(i,yt(1.22,3.4-.56,1.22),t.wood,0,3.4/2,0),X(i,We(1.42,.22,1.42,.02),t.brass,0,3.4-.22,0),X(i,We(1.5,.12,1.5,.02),t.dark,0,3.4-.06,0);for(let n of[.38,1.15,3.4-.36])X(i,yt(1.27,.032,1.27),t.brass,0,n,0)},shelf:(i,t)=>{for(let s of[-1,1])X(i,yt(.06,2.3,.46),t.wood,s*.9,1.15,-.74);X(i,yt(1.76,2.3,.03),t.back,0,1.15,-.96),X(i,yt(1.84,.5,.46),t.wood,0,.25,-.74),X(i,yt(1.9,.08,.5),t.wood,0,2.34,-.74);let e=Lo(_b,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){X(i,yt(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+Dt()*.08)if(Dt()<.8){let a=.8+Dt()*.45;X(i,e,n[Dt()*3|0],r,s+.013,-.74+(Dt()-.5)*.12,0,0,0,a,a,a)}}X(i,yt(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{X(i,yt(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])X(i,yt(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)X(i,yt(.3,.012,.012),t.black,e,1.78+n*.05,-.345);X(i,yt(.02,.14,.03),t.black,e+.18,1.1,-.34)}X(i,yt(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{X(i,yt(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])X(i,We(.54,.62,.04,.015),t.wood,e,.52,-.06);X(i,We(2,.06,.86,.02),t.marble,0,1.01,-.4),X(i,yt(1.9,.015,.02),t.led,0,.975,.01),X(i,pe(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])X(i,yt(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])X(i,Lo([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{X(i,We(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){X(i,yt(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)X(i,yt(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}X(i,pe(.08,.02,14),t.brass,.55,.785,-.62),X(i,pe(.01,.36,6),t.brass,.55,.96,-.62),X(i,pe(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),X(i,yt(.34,.015,.24),t.black,-.15,.785,-.36),X(i,yt(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){X(i,yt(.9,.92,.9),t.darkMarble,0,.46,0),X(i,yt(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])X(i,yt(.025,.88,.025),t.darkMetal,n,1.38,s);X(i,yt(.84,.88,.84),t.glass,0,1.38,0),X(i,yt(.9,.06,.9),t.darkMetal,0,1.82,0),X(i,yt(.72,.02,.72),t.whiteLed,0,1.78,0),X(i,new qr(.14,.04,80,10),t.steel,0,1.26,0,.4,Dt()*3,0),X(i,new js(.09),t.cyanLed,0,1.26,0);return}X(i,yt(.9,1.1,.9),t.marble,0,.55,0),X(i,yt(.96,.03,.96),t.brass,0,1.115,0),X(i,new qr(.15,.045,80,10),t.brass,0,1.42,0,.4,Dt()*3,0)},bench:(i,t)=>{X(i,We(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])X(i,yt(.08,.3,.56),t.darkMetal,e,.15,0);X(i,yt(1.6,.03,.06),t.steel,0,.28,0)},holo:(i,t)=>{let e=Bm();X(i,pe(.34,.1,8),t.darkMetal,0,.05,0),X(i,pe(.2,.82,8,.17),t.darkMetal,0,.5,0);for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8;X(i,yt(.03,.7,.04),t.steel,Math.cos(r)*.19,.5,Math.sin(r)*.19,0,-r)}X(i,pe(.27,.1,8),t.darkMetal,0,.96,0),X(i,new hn(.235,.012,6,40),t.cyanLed,0,1.012,0,Math.PI/2),X(i,new hn(.205,.008,6,40),t.cyanLed,0,.3,0,Math.PI/2),X(i,pe(.08,.04,16),t.whiteLed,0,1.03,0);let n=new we;n.userData.dyn=!0,i.add(n),X(n,pe(.06,.42,28,.42,!0),e.cone,0,1.24,0),X(n,new Ke(.44,28,18),e.wire,0,1.82,0),X(n,new Ke(.42,32,20),e.globe,0,1.82,0);for(let[s,r,a]of[[1.35,.2,.62],[1.1,-.5,.68],[1.7,.7,.58]])X(n,new hn(a,.005,4,72),e.ring,0,1.82,0,s,0,r)},coolpod:(i,t)=>{let e=Bm(),n=-.45,s=2.35;X(i,pe(.64,.24,8),t.darkMetal,0,.12,n,0,Math.PI/8),X(i,pe(.64,.26,8),t.darkMetal,0,s+.13,n,0,Math.PI/8);for(let a of[.27,s-.02])X(i,pe(.62,.05,8),t.steel,0,a,n,0,Math.PI/8);X(i,yt(.62,s-.3,.5),t.darkMetal,0,s/2+.12,n),X(i,yt(.56,s-.45,.012),t.rackFace,0,s/2+.12,n+.252);for(let a=0;a<9;a++)X(i,yt(.5,.012,.012),t.cyanLed,0,.45+a*.2,n+.26);let r=new we;r.userData.dyn=!0,i.add(r),X(r,pe(.55,s-.3,8,.55,!0),e.liquid,0,s/2+.12,n,0,Math.PI/8),X(i,pe(.6,s-.28,8,.6,!0),t.glass,0,s/2+.12,n,0,Math.PI/8);for(let a=0;a<8;a++){let o=a/8*Math.PI*2;X(i,yt(.035,s-.28,.035),t.darkMetal,Math.cos(o)*.6,s/2+.12,n+Math.sin(o)*.6,0,-o)}for(let a of[-.25,.25])X(i,pe(.05,3.4-s-.26,12),t.steel,a,(3.4+s+.26)/2,n-.2);X(i,yt(.2,.05,.02),t.screen,.3,.14,n+.6)},robotarm:(i,t)=>{X(i,We(1.7,.08,.8,.015),t.darkMetal,0,.88,-.55);for(let c of[-1,1])X(i,yt(.08,.84,.7),t.darkMetal,c*.78,.42,-.55);X(i,yt(1.6,.02,.02),t.cyanLed,0,.85,-.16),X(i,We(.3,.12,.22,.02),t.steel,-.35,.98,-.5),X(i,yt(.2,.02,.14),t.screen,-.35,1.045,-.5),X(i,pe(.16,.08,20),t.darkMetal,.42,.96,-.6);let e=new we;e.position.set(.42,1,-.6),e.scale.setScalar(1.45),e.userData.dyn=!0,i.add(e),X(e,pe(.11,.16,18),t.steel,0,.08,0);let n=new we;n.position.y=.18,e.add(n),X(n,new Ke(.075,14,10),t.darkMetal,0,0,0),X(n,We(.09,.5,.09,.02),t.steel,0,.25,0),X(n,yt(.012,.4,.012),t.cyanLed,.047,.25,0);let s=new we;s.position.y=.5,n.add(s),X(s,new Ke(.06,12,8),t.darkMetal,0,0,0),X(s,We(.07,.42,.07,.015),t.steel,0,.21,0);let r=new we;r.position.y=.42,s.add(r),X(r,pe(.045,.08,14),t.darkMetal,0,.02,0),X(r,new hn(.046,.008,6,18),t.cyanLed,0,.05,0,Math.PI/2);for(let c of[-1,1])X(r,yt(.015,.09,.03),t.steel,c*.025,.1,0);let a=[],o=new Ie({color:new Bt(3.2,2.2,1.1),fog:!1});for(let c=0;c<7;c++){let u=X(r,yt(.004,.004,.05),o,0,.16,0);a.push(u)}let l=Dt()*6;fr.push(c=>{let u=Math.sin(c*3.1+l)>.2;for(let h=0;h<a.length;h++){let f=a[h],p=(c*7+h*.37)%1;if(f.visible=u,u){let d=h*2.4+Math.floor(c*7+h*.37)*1.7;f.position.set(Math.cos(d)*p*.14,.16+p*.08-p*p*.2,Math.sin(d)*p*.14),f.rotation.set(d,d*1.3,0),f.scale.setScalar(1-p)}}e.rotation.y=-.5+Math.sin(c*.45+l)*.9,n.rotation.x=.55+Math.sin(c*.6+l)*.3,s.rotation.x=1.45+Math.sin(c*.8+l*1.3)*.35,r.rotation.y=c*1.2})},serverbank:(i,t)=>{X(i,yt(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),X(i,yt(1.12,2.08,.03),t.rackFace,0,1.16,-.095),X(i,yt(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])X(i,yt(.025,.45,.03),t.black,e,1.16,-.055)}};function Vm(i,t,e,n){let s=Yu(),r=new we,a=t.theme==="matrix",o=a?s.darkMetal:s.led,l=Me({color:a?1449761:15260872,roughness:.85,emissive:a?198664:1840142}),c=[],u=.32,h=.55,f=3.4-u;for(let _ of t.rooms){let v=_.x*2,T=(_.x+_.w)*2,M=_.y*2,b=(_.y+_.h)*2,S=(v+T)/2,C=(M+b)/2,R=T-v,I=b-M;if(!(R<5||I<5)){for(let[N,O,D,G]of[[S,M+h/2,R,h],[S,b-h/2,R,h],[v+h/2,C,h,I-2*h],[T-h/2,C,h,I-2*h]])X(r,yt(D,u,G),l,N,3.4-u/2,O);for(let[N,O,D,G]of[[S,M+h,R-2*h,.03],[S,b-h,R-2*h,.03],[v+h,C,.03,I-2*h],[T-h,C,.03,I-2*h]])X(r,yt(D,.03,G),o,N,f+.02,O);if(R>=10)for(let N=v+6;N<T-4;N+=6){X(r,yt(.36,u,I-2*h),l,N,3.4-u/2,C);for(let O of[-.19,.19])X(r,yt(.025,.025,I-2*h),o,N+O,f+.02,C)}if(I>=10)for(let N=M+6;N<b-4;N+=6){X(r,yt(R-2*h,u,.36),l,S,3.4-u/2,N);for(let O of[-.19,.19])X(r,yt(R-2*h,.025,.025),o,S,f+.02,N+O)}for(let N=v+1.2;N<T-.6;N+=2.4)c.push([N,f,M+h/2],[N,f,b-h/2]);if(!a&&(_.type==="bar"||_.type==="lobby"||_.type==="suite"||_.type==="gallery")){let N=Math.max(1,Math.floor(R/5));for(let O=0;O<N;O++){let D=v+R*(O+.5)/N,G=2.35;X(r,pe(.006,3.4-G,4),s.black,D,(3.4+G)/2,C),X(r,Lo([[.012,.3],[.08,.27],[.2,.15],[.29,0],[.28,-.01],[.19,.13],[.07,.25],[.01,.28]],24),s.brass,D,G-.3+.01,C),X(r,new Ke(.07,10,8),s.bulb,D,G-.27,C)}}else for(let N=v+2;N<T-1;N+=3)for(let O=M+2;O<b-1;O+=3)c.push([N,3.4,O])}}for(let _=0;_<46;_+=2)for(let v=0;v<46;v+=2)t.at(v,_)===0&&!t.rooms.some(T=>v>=T.x&&_>=T.y&&v<T.x+T.w&&_<T.y+T.h)&&c.push([(v+.5)*2,3.4,(_+.5)*2]);let p=pe(.075,.02,14),d=new kn(p,a?s.whiteLed:s.bulb,c.length),x=new Kt;c.forEach((_,v)=>{x.makeTranslation(_[0],_[1]-.008,_[2]),d.setMatrixAt(v,x)}),i.add(d);let g=Sn(Je(128,96,(_,v,T)=>{let M=_.createLinearGradient(0,0,v,T);a?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),_.fillStyle=M,_.fillRect(0,0,v,T),_.fillStyle=a?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",_.beginPath(),_.arc(v*.65,T*.42,22,0,7),_.fill(),_.fillStyle="rgba(12,14,16,0.65)",_.fillRect(0,T*.66,v,T*.34)}),1,!0),m=Me({map:g,roughness:.45}),y=[];for(let[_,v]of e)for(let[T,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(_+T,v+M))continue;let b=_-T,S=v-M,C=!0;for(;b>=0&&S>=0&&b<46&&S<46;){if(t.at(b,S)!==1){C=!1;break}b-=T,S-=M}let R=(_+.5+T*.5)*2,I=(v+.5+M*.5)*2,N=Math.atan2(T,M);if(a&&(_*3+v*5)%3===0){let O=pr(r,R,I,N),D=2/2-.02;X(O,yt(.14,3.4-.1,C?.1:.05),s.darkMetal,D,3.4/2,C?.04:.02),X(O,yt(.028,3.4-.5,.03),s.cyanLed,D,3.4/2,C?.1:.05)}if(!C){{let O=pr(r,R,I,N);if(a){for(let[D,G]of[[.26,.028],[.36,.02]])X(O,pe(G,2,8),s.darkMetal,0,D,.05,0,0,Math.PI/2);X(O,yt(.05,.2,.09),s.black,-2/2+.3,.31,.045),X(O,yt(2,.012,.012),s.cyanLed,0,.06,.012)}else X(O,yt(2,.15,.026),s.wood,0,.075,.013),X(O,yt(2,.012,.032),s.brass,0,.152,.016),X(O,yt(2,.045,.03),s.wood,0,.99,.015),X(O,yt(2,.008,.034),s.brass,0,1.016,.017)}if((_*7+v*3)%4===0){let O=pr(r,R,I,N);a?(X(O,yt(.08,.65,.03),s.darkMetal,0,1.85,.015),X(O,yt(.022,.54,.02),s.cyanLed,0,1.85,.03)):(X(O,yt(.1,.22,.03),s.brass,0,1.85,.015),X(O,pe(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),X(O,pe(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let D=new Ge;D.position.set(R+T*.025,1.88,I+M*.025),D.rotation.y=N,D.updateMatrix(),y.push(D.matrix)}else if((_*5+v*11)%6===0&&t.at(_+T,v+M)===0){let O=pr(r,R,I,N);X(O,yt(1.15,.85,.04),a?s.ceramic:s.wood,0,1.88,.02),X(O,yt(1.06,.76,.045),a?s.steel:s.brass,0,1.88,.022),X(O,yt(1,.7,.05),m,0,1.88,.025)}else if((_*3+v*7)%5===0){let O=pr(r,R,I,N);if(a)X(O,yt(1.14,.7,.05),s.darkMetal,0,1.75,.025),X(O,yt(1.04,.6,.052),bb(),0,1.75,.027),X(O,yt(.9,.014,.02),s.cyanLed,0,1.38,.05);else{X(O,yt(.36,3.4-.5,.07),s.wood,0,(3.4-.5)/2,.035);for(let D of[-.09,0,.09])X(O,yt(.025,3.4-1.3,.074),s.dark,D,(3.4-.5)/2+.1,.036);X(O,yt(.44,.1,.1),s.brass,0,3.4-.5,.05),X(O,yt(.4,.05,.09),s.brass,0,3.4-.43,.045),X(O,yt(.42,.2,.09),s.wood,0,.1,.045),X(O,yt(.43,.015,.095),s.brass,0,.205,.047)}}}}if(y.length){let _=Sn(Je(64,128,(T,M,b)=>{let S=T.createRadialGradient(M/2,b/2,2,M/2,b/2,b*.5);a?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),T.fillStyle=S,T.fillRect(0,0,M,b)}),1,!0),v=new kn(new ke(1.1,2.1),new Ie({map:_,transparent:!0,opacity:a?.22:.36,blending:oi,depthWrite:!1,fog:!1}),y.length);y.forEach((T,M)=>v.setMatrixAt(M,T)),i.add(v)}a?Tb(i,r,t,s):Mb(i,t,s),a&&Sb(i,t,s),Zu(r,i)}var ph=null,mh=null;function bb(){if(ph)return fr.includes(mh)||fr.push(mh),ph;let i=Sn(Je(256,256,(t,e,n)=>{t.fillStyle="#061214",t.fillRect(0,0,e,n),t.font="bold 10px monospace";for(let s=8;s<n;s+=12){let r=Dt();t.fillStyle=r<.15?"rgba(232,168,72,0.85)":r<.6?"rgba(76,232,216,0.75)":"rgba(76,232,216,0.35)";let a="";for(let o=0;o<30;o++)a+=Dt()<.2?" ":"0123456789ABCDEF"[Dt()*16|0];t.fillText(a,8,s)}t.strokeStyle="rgba(108,245,230,0.9)",t.lineWidth=2,t.beginPath();for(let s=140;s<e-8;s+=4)t.lineTo(s,200+Math.sin(s*.11)*14+(Dt()-.5)*8);t.stroke()}),1,!0);return ph=Me({map:i,emissiveMap:i,emissive:8059114,emissiveIntensity:.9,roughness:.2,metalness:.2}),mh=t=>{i.offset.y=t*.035%1},fr.push(mh),ph}function Mb(i,t,e){let n=(h,f)=>t.rooms.find(p=>h>=p.x&&f>=p.y&&h<p.x+p.w&&f<p.y+p.h),s=Sn(Je(512,512,(h,f,p)=>{h.fillStyle="#5a1418",h.fillRect(0,0,f,p);let d=(x,g,m)=>{h.strokeStyle=m,h.lineWidth=g,h.strokeRect(x,x,f-2*x,p-2*x)};d(10,10,"#9a7440"),d(24,6,"#2a0b0c"),d(42,22,"#6a2219"),d(58,3,"#b8915a"),h.fillStyle="rgba(190,150,90,0.7)";for(let x=0;x<16;x++){let g=(x+.5)/16*(f-88)+44;for(let[m,y]of[[g,44],[g,p-44],[44,g],[f-44,g]])h.beginPath(),h.moveTo(m,y-7),h.lineTo(m+7,y),h.lineTo(m,y+7),h.lineTo(m-7,y),h.fill()}h.save(),h.translate(f/2,p/2);for(let x=0;x<3;x++){h.strokeStyle=x===1?"#2a0b0c":"#c9a05a",h.lineWidth=6-x*1.5,h.beginPath();for(let g=0;g<=64;g++){let m=g/64*Math.PI*2,y=(110-x*28)*(1+.12*Math.cos(m*8));h.lineTo(Math.cos(m)*y,Math.sin(m)*y*.7)}h.stroke()}h.fillStyle="#d9b46a",h.beginPath(),h.arc(0,0,16,0,7),h.fill(),h.restore(),h.fillStyle="rgba(217,180,106,0.35)";for(let x=0;x<60;x++){let g=90+Dt()*(f-180),m=90+Dt()*(p-180);Math.hypot(g-f/2,(m-p/2)/.7)<130||(h.beginPath(),h.arc(g,m,3,0,7),h.fill())}Ui(h,f,p,18)}),1,!0),r=Sn(Je(128,256,(h,f,p)=>{h.fillStyle="#4a1216",h.fillRect(0,0,f,p),h.fillStyle="#93703f",h.fillRect(6,0,6,p),h.fillRect(f-12,0,6,p),h.fillStyle="#2a0b0c",h.fillRect(18,0,4,p),h.fillRect(f-22,0,4,p),h.strokeStyle="rgba(160,122,70,0.7)",h.lineWidth=2;for(let d=32;d<p;d+=64)h.beginPath(),h.moveTo(f/2,d-13),h.lineTo(f/2+11,d),h.lineTo(f/2,d+13),h.lineTo(f/2-11,d),h.closePath(),h.stroke();h.fillStyle="rgba(160,122,70,0.6)";for(let d=32;d<p;d+=64)h.beginPath(),h.arc(f/2,d,3,0,7),h.fill(),h.fillRect(30,d-1,12,2),h.fillRect(f-42,d-1,12,2);Ui(h,f,p,16)}),1,!0),a=h=>{let f=Me({map:h,roughness:.96,normalMap:e.fabric.normalMap,normalScale:new Hn(.5,.5)});return f.polygonOffset=!0,f.polygonOffsetFactor=-2,f},o=a(s),l=a(r);for(let h of t.rooms){if(!["lobby","gallery","bar","vault"].includes(h.type)||h.w<3||h.h<3)continue;let f=h.w*2,p=h.h*2,d=Math.max(1,Math.round(f/11)),x=Math.max(1,Math.round(p/11)),g=Math.min(f/d-2.4,7.5),m=Math.min(p/x-2.4,6);if(!(g<2||m<2))for(let y=0;y<d;y++)for(let _=0;_<x;_++){let v=new Zt(new ke(g,m),o);v.rotation.x=-Math.PI/2,v.position.set(h.x*2+f*(y+.5)/d,.006,h.y*2+p*(_+.5)/x),i.add(v),Po(v)}}let c=[],u=new Ge;for(let h=1;h<45;h++)for(let f=1;f<45;f++){if(t.at(f,h)===1||n(f,h))continue;let p=t.at(f-1,h)!==1&&t.at(f+1,h)!==1,d=t.at(f,h-1)!==1&&t.at(f,h+1)!==1;p!==d&&(u.position.set((f+.5)*2,.005,(h+.5)*2),u.rotation.set(-Math.PI/2,0,p?Math.PI/2:0),u.updateMatrix(),c.push(u.matrix.clone()))}if(c.length){let h=new kn(new ke(1.1,2),l,c.length);c.forEach((f,p)=>h.setMatrixAt(p,f)),i.add(h),Po(h)}}function Sb(i,t,e){let n=Sn(Je(128,64,(o,l,c)=>{o.fillStyle="#0d1214",o.fillRect(0,0,l,c);for(let u=8;u<l-8;u+=8){let h=o.createLinearGradient(0,8,0,c-8);h.addColorStop(0,"#0a3a38"),h.addColorStop(.5,"#38d8c8"),h.addColorStop(1,"#0a3a38"),o.fillStyle=h,o.fillRect(u,8,4,c-16)}o.strokeStyle="#2a3236",o.lineWidth=3,o.strokeRect(2,2,l-4,c-4)}),1,!0),s=Me({map:n,emissiveMap:n,emissive:10485744,emissiveIntensity:.6,roughness:.4,metalness:.6});s.polygonOffset=!0,s.polygonOffsetFactor=-2;let r=[],a=new Ge;for(let o of t.rooms)for(let l=o.y+1;l<o.y+o.h-1;l++)for(let c=o.x+1;c<o.x+o.w-1;c++)t.at(c,l)!==0||(c*13+l*7)%9!==0||(a.position.set((c+.5)*2,.005,(l+.5)*2),a.rotation.set(-Math.PI/2,0,(c+l)%2?Math.PI/2:0),a.updateMatrix(),r.push(a.matrix.clone()));if(r.length){let o=new kn(new ke(1.2,.6),s,r.length);r.forEach((l,c)=>o.setMatrixAt(c,l)),i.add(o),Po(o)}}function Tb(i,t,e,n){let s=(l,c)=>e.rooms.find(u=>l>=u.x&&c>=u.y&&l<u.x+u.w&&c<u.y+u.h),r=Me({color:790032,roughness:.7}),a=(l,c,u,h,f)=>{let p=pr(t,l,c,h==="x"?0:Math.PI/2);X(p,yt(u,.012,.34),n.darkMetal,0,f,0);for(let d of[-.17,.17])X(p,yt(u,.07,.012),n.darkMetal,0,f+.035,d);for(let d=-u/2+.06;d<u/2;d+=.12)X(p,yt(.012,.014,.34),n.black,d,f+.008,0);for(let d of[-u/2+.2,u/2-.2])for(let x of[-.16,.16])X(p,pe(.007,3.4-f,5),n.steel,d,(3.4+f)/2,x);for(let[d,x]of[[-.09,.032],[0,.026],[.08,.036]])X(p,pe(x,u,8),r,0,f+.012+x,d,0,0,Math.PI/2)};for(let l=0;l<46;l++)for(let c=0;c<46;c++){if(e.at(c,l)===1||s(c,l))continue;let u=e.at(c-1,l)!==1||e.at(c+1,l)!==1,h=(c+.5)*2,f=(l+.5)*2;u?a(h,f+.55,2,"x",3.4-.2):a(h+.55,f,2,"z",3.4-.2)}let o=(l,c,u,h,f,p)=>{let d=[];for(let x=0;x<=12;x++){let g=x/12;d.push(new L(l+(u-l)*g,f-Math.sin(g*Math.PI)*p,c+(h-c)*g))}X(t,new $a(new Vr(d),16,.022,6),r)};for(let l of e.rooms){if(l.w<4||l.h<4)continue;let c=l.w>=l.h,u=l.x*2,h=l.y*2,f=l.w*2,p=l.h*2,d=3.4-.34,x=(c?f:p)-1.6,g=Math.max(1,Math.floor((c?p:f)/4));for(let m=0;m<g;m++){let y=(c?p:f)*(m+.5)/g,_=c?u+f/2:u+y,v=c?h+y:h+p/2;if(a(_,v,x,c?"x":"z",d),Dt()<.7){let T=(Dt()-.5)*x*.6,M=1.4+Dt()*1.2;c?o(_+T,v+.12,_+T+M,v+.12,d,.35+Dt()*.5):o(_+.12,v+T,_+.12,v+T+M,d,.35+Dt()*.5)}}}for(let l of e.rooms){if(l.type!=="dome"&&l.type!=="lab"&&l.type!=="server")continue;let c=null;for(let x=0;x<40&&!c;x++){let g=l.x+1+Math.floor(Dt()*Math.max(1,l.w-4)),m=l.y+1+Math.floor(Dt()*Math.max(1,l.h-3)),y=g+3<=l.x+l.w-1&&m+2<=l.y+l.h-1;for(let _=m-1;y&&_<m+3;_++)for(let v=g-1;v<g+4;v++)e.at(v,_)!==0&&(y=!1);y&&(c={x:g,y:m})}if(!c)continue;let u=c.x*2+.15,h=c.y*2+.15,f=6-.3,p=4-.3,d=new Zt(new ke(f,p),km());d.rotation.x=-Math.PI/2,d.position.set(u+f/2,.004,h+p/2),d.material.polygonOffset=!0,d.material.polygonOffsetFactor=-2,i.add(d),Po(d);for(let[x,g,m,y]of[[u+f/2,h,f+.12,.08],[u+f/2,h+p,f+.12,.08],[u,h+p/2,.08,p],[u+f,h+p/2,.08,p]])X(t,yt(m,.022,y),n.darkMetal,x,.011,g),X(t,yt(m>y?m:.012,.006,m>y?.012:y),n.cyanLed,x+(m>y?0:x<u+f/2?.03:-.03),.024,g+(m>y?g<h+p/2?.03:-.03:0));if(l.type!=="dome")break}}var wb=-.62,gh={};function jr(i,t="solstice"){if(gh[t])return gh[t];let e=t==="matrix",n=new mi,s=(l,c=1)=>new Ie({color:new Bt(l).multiplyScalar(c),side:Mn}),r=new Zt(new cn(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let a=(l,c,u,h,f,p,d,x=0,g=0)=>{let m=new Zt(new ke(l,c),new Ie({color:new Bt(u).multiplyScalar(h),side:fn}));m.position.set(f,p,d),m.rotation.set(g,x,0),n.add(m)};if(e){for(let l of[-6,-2,2,6])a(3.4,4.4,6191744,1.2,l,3.2,-9.9);a(18,.25,10273992,1.6,0,1.2,-9.85),a(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])a(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])a(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);a(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{a(18,4,16761976,4.2,0,3,-9.9),a(18,1.2,16770744,6,0,1.2,-9.85),a(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])a(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);a(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let o=new Jr(i);return gh[t]=o.fromScene(n,.03).texture,o.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),gh[t]}var xh=null;function Eb(){if(xh)return xh;let i=128,t=jn(i,{blur:2}),e=jn(i,{blur:0});return xh={nFine:Yn(t,i,1.2,2),rHard:Ds(t,i,.38,.3,2),nFib:Yn(e,i,2.5,3),rWall:Ds(t,i,.82,.2,2)},xh}function Wm(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Kn(s);return r.wrapS=r.wrapT=bs,r.repeat.set(n,n),r.colorSpace=tn,r.anisotropy=4,r}function yh(i,t){Fm();let e=i.theme||"solstice",n=e==="matrix",s=new mi;s.background=new Bt(n?857367:2628114),s.fog=n?new Ca(3953238,.03):new Or(3810584,18,74);let r=92;s.environment=jr(t,e),s.environmentIntensity=n?1.1:.9;let a=new es(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(a);let o=new Pi(n?11718354:16756312,n?1.55:1.75);o.position.set(r/2-58,12,r/2-34),o.target.position.set(r/2,0,r/2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(o,o.target),s.add(new Qa(n?2900036:4862500,n?.65:.16));let l=Eb(),c=[],u=new lh,h={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:a,hemiBase:a.intensity,refl:u};i.colliders=[],i.colGrid=Array.from({length:2116},()=>null);let f=[],p=(V,k,K,tt,ct,it)=>{let pt={x0:V,z0:k,x1:K,z1:tt,y1:ct,tall:it};i.colliders.push(pt);let re=Math.max(0,Math.floor(V/2)),Ft=Math.min(45,Math.floor(K/2)),ae=Math.max(0,Math.floor(k/2)),ue=Math.min(45,Math.floor(tt/2));for(let xt=ae;xt<=ue;xt++)for(let mt=re;mt<=Ft;mt++){let It=xt*46+mt;i.colGrid[It]||(i.colGrid[It]=[]),i.colGrid[It].push(pt)}let ot=new Kt;ot.compose(new L((V+K)*.5,.006,(k+tt)*.5),new An().setFromEuler(new Fn(-Math.PI/2,0,0)),new L(Math.max(.4,(K-V)*1.28),Math.max(.4,(tt-k)*1.28),1)),f.push(ot)},d=new ke(2,2);d.rotateX(-Math.PI/2);let x=new Kt,g=new Bt,m=new Bt(1,1,1),y=zm(e);for(let V=0;V<4;V++){let k=pt=>i.floorHard?i.floorHard[pt]:0,K=0;for(let pt=0;pt<2116;pt++)i.g[pt]!==1&&k(pt)===V&&K++;if(!K)continue;let tt=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];Am(y[V],tt[V][0],tt[V][1],n&&V===2?1:0);let ct=new kn(d,y[V],K);u.hide.push(ct),ct.receiveShadow=!0;let it=0;for(let pt=0;pt<46;pt++)for(let re=0;re<46;re++){let Ft=pt*46+re;i.g[Ft]===1||k(Ft)!==V||(x.makeTranslation((re+.5)*2,0,(pt+.5)*2),ct.setMatrixAt(it,x),g.setHex(i.floorCol[Ft]),V===0?g.multiplyScalar(1.15):V===1||n&&V===2?g.copy(m):n&&V===3?g.setHex(14213346):g.lerp(m,.3).multiplyScalar(.85),g.multiplyScalar(.95+(re*7+pt*13)%5*.012),ct.setColorAt(it,g),it++)}s.add(ct)}let _=new Zt(new ke(r,r),Gm(e));_.rotation.x=Math.PI/2,_.position.set(r/2,3.4,r/2),_.receiveShadow=!0,_.castShadow=!0,s.add(_);let v=(V,k)=>i.at(V,k)!==1,T=[];for(let V=0;V<46;V++)for(let k=0;k<46;k++)i.at(k,V)===1&&(v(k+1,V)||v(k-1,V)||v(k,V+1)||v(k,V-1))&&T.push([k,V]);let M=(V,k,K,tt)=>{let ct=V,it=k;for(;ct>=0&&it>=0&&ct<46&&it<46;){if(i.at(ct,it)!==1)return!1;ct+=K,it+=tt}return!0},b=Im(e),S=new ke(2,3.4-.75),C=[],R=[],I=[],N=new Set;for(let[V,k]of T)for(let[K,tt,ct]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!v(V+K,k+tt)||!M(V-K,k-tt,-K,-tt))continue;N.add(k*46+V);let it=new Ge;it.position.set((V+.5+K*.502)*2,.4+(3.4-.75)/2,(k+.5+tt*.502)*2),it.rotation.y=ct,it.updateMatrix(),C.push(it.matrix);let pt=new Ge;if(pt.position.set((V+.5+K*.505-tt*.5)*2,(3.4-.35)/2+.2,(k+.5+tt*.505+K*.5)*2),pt.updateMatrix(),I.push(pt.matrix),(V*3+k)%5===0&&c.push({x:(V+.5+K*1.2)*2,y:2.2,z:(k+.5+tt*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(V+k)%2===0){let re=new Ge;if(re.position.set((V+.5+K*1.45)*2,1.55,(k+.5+tt*1.45)*2),re.rotation.set(0,ct,0),re.rotateX(-.62),re.updateMatrix(),R.push(re.matrix),n){let Ft=new Ge;Ft.position.set((V+.5+K*1.2)*2,1.6,(k+.5+tt*1.2)*2),Ft.rotation.set(0,ct+Math.PI/2,0),Ft.rotateZ(wb),Ft.updateMatrix(),R.push(Ft.matrix)}}}let O=T.filter(([V,k])=>!N.has(k*46+V)),D=T.filter(([V,k])=>N.has(k*46+V)),G=new cn(2,3.4,2);G.translate(0,3.4/2,0);let J=Rm(Hm(e),n);if(O.length){let V=new kn(G,J,O.length);V.castShadow=!0,V.receiveShadow=!0,O.forEach(([k,K],tt)=>{x.makeTranslation((k+.5)*2,0,(K+.5)*2),V.setMatrixAt(tt,x)}),s.add(V)}if(D.length){let V=new kn(G,J,D.length);V.castShadow=!1,V.receiveShadow=!0,D.forEach(([k,K],tt)=>{x.makeTranslation((k+.5)*2,0,(K+.5)*2),V.setMatrixAt(tt,x)}),s.add(V)}if(I.length){let V=new kn(new cn(.14,3.4-.35,.14),new dn({color:1446416,roughness:.4,metalness:.65}),I.length);V.castShadow=!0,V.receiveShadow=!0,I.forEach((k,K)=>V.setMatrixAt(K,k)),s.add(V)}if(C.length){let V=new kn(S,b,C.length);C.forEach((k,K)=>V.setMatrixAt(K,k)),s.add(V)}if(R.length){let V=Wm(64,128,(K,tt,ct)=>{let it=K.createLinearGradient(0,0,0,ct);n?(it.addColorStop(0,"rgba(175,212,216,0)"),it.addColorStop(.22,"rgba(175,212,216,0.82)"),it.addColorStop(.7,"rgba(120,168,174,0.32)"),it.addColorStop(1,"rgba(80,125,130,0)")):(it.addColorStop(0,"rgba(255,214,138,0)"),it.addColorStop(.22,"rgba(255,214,138,0.85)"),it.addColorStop(.7,"rgba(255,196,112,0.35)"),it.addColorStop(1,"rgba(255,180,96,0)")),K.fillStyle=it,K.fillRect(0,0,tt,ct),K.globalCompositeOperation="destination-in";let pt=K.createLinearGradient(0,0,tt,0);pt.addColorStop(0,"rgba(0,0,0,0)"),pt.addColorStop(.3,"rgba(0,0,0,1)"),pt.addColorStop(.7,"rgba(0,0,0,1)"),pt.addColorStop(1,"rgba(0,0,0,0)"),K.fillStyle=pt,K.fillRect(0,0,tt,ct),K.globalCompositeOperation="source-over"}),k=new kn(new ke(1.75,3.8),Dm(new Ie({map:V,transparent:!0,opacity:n?.16:.12,blending:oi,depthWrite:!1,side:fn,fog:!1})),R.length);R.forEach((K,tt)=>k.setMatrixAt(tt,K)),s.add(k)}for(let V of i.rooms){let k=Math.max(1,Math.floor(V.w*V.h/30));for(let K=0;K<k;K++){let tt=(V.x+V.w*(K+.5)/k)*2,ct=(V.y+V.h/2)*2;c.push({x:tt,y:3,z:ct,c:n?12769500:16763024,i:n?2.1:3.2,d:n?17:14,k:n?1.4:1.15})}}Vm(s,i,T,v);for(let V of Nm())u.hide.push(V);let A=Yu(),W=(V,k=.8,K=0)=>new dn({color:V,roughness:k,metalness:K}),F=(V,k,K,tt,ct=0,it=0,pt=0)=>{let re=new Zt(new cn(V,k,K),tt);return re.position.set(ct,it+k/2,pt),re},q=new we;for(let V of i.props){let k=new we;(Ku[V.kind]||Ku.table)(k,A,e);let K=(V.x+.5)*2,tt=(V.y+.5)*2;k.position.set(K,0,tt),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][V.face]??0,k.updateMatrixWorld(!0);let ct=new Un().setFromObject(k);if(V.kind==="planter")p(K-.36,tt-.36,K+.36,tt+.36,ct.max.y,!!V.tall);else{let it=ct.max.x-ct.min.x>.4?.02:0,pt=ct.max.z-ct.min.z>.4?.02:0;p(ct.min.x+it,ct.min.z+pt,ct.max.x-it,ct.max.z-pt,ct.max.y,!!V.tall)}q.add(k)}Zu(q,s,!0);let Q={drawer:()=>[F(1.3,.9,.7,A.wood,0,0,-.55),F(1.1,.04,.02,A.brass,0,.6,-.19)],suitcase:()=>[F(.9,.35,.6,A.red,0,0,-.3),F(.3,.06,.06,A.dark,0,.35,-.3)],minibar:()=>[F(.8,1,.7,A.dark,0,0,-.55),F(.7,.85,.02,W(4872796),0,.08,-.19)],medbox:()=>[F(.9,.6,.5,A.cream,0,.6,-.7),F(.3,.1,.02,A.red,0,.85,-.44)],weaponcase:()=>[F(1.5,.45,.7,W(4147770),0,0,-.45),F(1.5,.04,.72,A.steel,0,.45,-.45)],pc:()=>[F(.5,.9,.9,A.dark,0,0,-.45),F(.04,.5,.6,W(2797823),.26,.2,-.45)],safe:()=>[F(1,1.1,.9,W(3815996),0,0,-.45),F(.18,.18,.04,A.brass,.15,.6,0)],gallery:()=>[F(1,.9,1,A.marble,0,0,-.3),F(.9,.8,.9,A.glass,0,.9,-.3)],serverrack:()=>[F(1.25,2.25,.72,A.darkMetal,0,0,-.46),F(1.08,2.02,.03,A.rackFace,0,.11,-.095),F(1.12,2.08,.025,A.glass,0,.1,-.075),F(.025,.42,.03,A.black,-.5,.95,-.055),F(.025,.42,.03,A.black,.5,.95,-.055)],cybercase:()=>[F(.96,.88,.96,A.darkMarble,0,0,-.32),F(.86,.9,.86,A.glass,0,.88,-.32),F(.9,.06,.9,A.darkMetal,0,1.78,-.32),F(.78,.02,.78,A.whiteLed,0,1.75,-.32),F(.32,.24,.32,A.steel,0,1.18,-.32),F(.14,.14,.14,A.cyanLed,0,1.23,-.32)],terminal:()=>[F(.68,1.05,.56,A.darkMetal,0,0,-.42),F(.56,.4,.03,A.termScreen,0,1.05,-.3)]},ht=new js(.16);for(let V of i.containers){let k=new we;(Q[V.kind]||Q.drawer)().forEach(it=>k.add(it)),k.position.set((V.x+.5)*2,0,(V.y+.5)*2),k.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][V.face]??0,k.traverse(it=>{it.isMesh&&(it.castShadow=!0,it.receiveShadow=!0)}),s.add(k),k.updateMatrixWorld(!0);let K=new Un().setFromObject(k),tt=V.kind==="serverrack"||V.kind==="cybercase";tt&&(i.g[V.y*46+V.x]=2),p(K.min.x,K.min.z,K.max.x,K.max.z,K.max.y,tt);let ct=new Zt(ht,new Ie({color:n?6092768:16757596,fog:!1}));ct.position.set((V.x+.5)*2,tt?2.45:1.9,(V.y+.5)*2),s.add(ct),V.mesh=k,V.marker=ct}if(f.length){let V=Wm(64,64,(K,tt,ct)=>{let it=K.createRadialGradient(tt/2,ct/2,tt*.12,tt/2,ct/2,tt*.5);it.addColorStop(0,"rgba(14,8,4,0.52)"),it.addColorStop(.55,"rgba(14,8,4,0.24)"),it.addColorStop(1,"rgba(14,8,4,0)"),K.fillStyle=it,K.fillRect(0,0,tt,ct)}),k=new kn(new ke(1,1),new Ie({map:V,transparent:!0,depthWrite:!1}),f.length);f.forEach((K,tt)=>k.setMatrixAt(tt,K)),s.add(k)}for(let V of i.extracts){if(!V.active)continue;let k=V.x*2,K=V.y*2,tt=new Zt(new qa(2.3,2.6,48),new Ie({color:8380559,transparent:!0,opacity:.8,side:fn,fog:!1}));tt.rotation.x=-Math.PI/2,tt.position.set(k,.03,K),s.add(tt);let ct=new Zt(new qn(2.5,2.5,3.4,40,1,!0),new Ie({color:8380559,transparent:!0,opacity:.09,side:fn,depthWrite:!1,fog:!1}));ct.position.set(k,3.4/2,K),s.add(ct),c.push({x:k,y:1.5,z:K,c:8380559,i:8,d:8,k:1.4}),V.ring=tt,V.col=ct}return Pm(i),t.shadowMap.needsUpdate=!0,h}function vh(i,t,e){let n=[];for(let a=0;a<e;a++){let o=new ns(16763024,0,10,1.2);i.add(o),n.push(o)}let s=t.map(()=>0),r=t.map((a,o)=>o);return{pool:n,update(a,o){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-a,t[c].z-o);r.sort((c,u)=>s[c]-s[u]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,u)=>{let h=t[r[u]];if(!h){c.intensity=0;return}c.position.set(h.x,h.y,h.z),c.color.setHex(h.c),c.distance=h.d,c.decay=h.k,c.intensity=h.i*Math.min(1,(l-s[r[u]])/3)})},dispose(){n.forEach(a=>i.remove(a))}}}var Mh={},bh=new Uint8Array(256);for(let i=0;i<256;i++)bh[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function Xm(i){if(Mh.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new mi;e.environment=jr(i),e.environmentIntensity=1.3,e.add(new es(16771276,2501174,1));let n=new Pi(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new Pi(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),a=i.getClearColor(new Bt),o=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let u=Qt[c],h=u.w*112,f=u.h*112,p=Mm(c);p.rotation.set(.08,Math.PI/2-.14,-.04),p.updateMatrixWorld(!0);let d=new Un().setFromObject(p),x=d.getCenter(new L),g=d.getSize(new L);p.position.sub(x),e.add(p);let m=h/f,y=Math.max(g.y*.5,g.x*.5/m)*1.14,_=y*m,v=new Ci(-_,_,y,-y,.05,10);v.position.set(0,0,3),v.lookAt(0,0,0);let T=new Ze(h,f,{format:Jn,type:rn,depthBuffer:!0});i.setRenderTarget(T),i.clear(!0,!0,!0),i.render(e,v);let M=new Uint8Array(h*f*4);i.readRenderTargetPixels(T,0,0,h,f,M);let b=document.createElement("canvas");b.width=h,b.height=f;let S=b.getContext("2d"),C=S.createImageData(h,f),R=C.data;for(let I=0;I<f;I++){let N=f-1-I;for(let O=0;O<h;O++){let D=(N*h+O)*4,G=(I*h+O)*4;R[G]=bh[M[D]],R[G+1]=bh[M[D+1]],R[G+2]=bh[M[D+2]],R[G+3]=M[D+3]}}S.putImageData(C,0,0),Mh[c]=b.toDataURL("image/png"),e.remove(p),sh(p),T.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(a,o),i.shadowMap.enabled=l}}var Se=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,le=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([a,o])=>`<stop offset="${a}" stop-color="${o}"/>`).join("")}</linearGradient>`,_h=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,a])=>`<stop offset="${r}" stop-color="${a}"/>`).join("")}</radialGradient>`,Ab={a9:Se("0 0 64 64",le("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+le("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:Se("0 0 64 64",le("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+le("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:Se("0 0 64 64",le("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+le("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:Se("0 0 64 64",le("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+le("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:Se("0 0 64 64",le("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:Se("0 0 64 64",le("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:Se("0 0 64 64",le("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+le("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:Se("0 0 64 64",le("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:Se("0 0 64 64",le("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:Se("0 0 64 84",le("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:Se("0 0 64 64",le("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:Se("0 0 64 112",le("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:Se("0 0 64 64",le("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:Se("0 0 64 64",le("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:Se("0 0 64 64",le("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:Se("0 0 64 64",le("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:Se("0 0 64 112",le("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:Se("0 0 64 112",le("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+le("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:Se("0 0 112 64",le("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:Se("0 0 64 64",le("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:Se("0 0 64 64",le("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:Se("0 0 64 64",le("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:Se("0 0 64 64",le("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:Se("0 0 112 64",le("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:Se("0 0 64 64",le("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+_h("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:Se("0 0 64 64",le("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:Se("0 0 64 168",le("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:Se("0 0 64 96",le("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:Se("0 0 64 64",le("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+le("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:Se("0 0 64 64",_h("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:Se("0 0 64 64",le("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+le("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:Se("0 0 64 64",le("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+le("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:Se("0 0 64 64",le("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+_h("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:Se("0 0 64 64",_h("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)};function qm(i){return Mh[i]?`<img src="${Mh[i]}" alt="" draggable="false">`:Ab[i]||""}var Fo=new Map,Th=()=>{},Ju=()=>[],No=()=>{};function $m(i){i.refresh&&(Th=i.refresh),i.menu&&(Ju=i.menu),i.toast&&(No=i.toast)}function Qu(){Fo.clear()}var Tn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function ea(i,t){let e=Oe(i),n=ss[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${rs(i)} * var(--cell) - 2px)`,s.style.height=`calc(${cr(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${$n[e.weapon].mag}`:e.type==="armor"?r=`${Math.ceil(i.dur)}/${e.armor.dur}`:e.type==="backpack"&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let a=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${a}>${qm(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function na(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",Fo.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=ea(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||Km(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function Ym(i,t,e,n,s,r){i.innerHTML="";let a=document.createElement("div");a.className="slot-box",a.dataset.drop="1";let o=e();if(a.innerHTML=`<span class="sl-k">${t}</span>`,o){let l=ea(o);l.classList.add("in-slot"),l.style.width="",l.style.height="",Km(l,o,{kind:"slot",get:e,set:n,owner:r}),a.appendChild(l)}Fo.set(a,{kind:"slot",get:e,set:n,accept:s,owner:r,el:a}),i.appendChild(a)}function Zm(i,t){Fo.set(i,{kind:"eater",fn:t,el:i})}var ne=null;function Km(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),Us();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/rs(t);ne={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),Us(),Ib(n.clientX,n.clientY,Ju(t,e))}),i.addEventListener("pointerenter",n=>Lb(t,i)),i.addEventListener("pointerleave",Us),i.addEventListener("dblclick",()=>{Us();let n=Ju(t,e);n[0]&&(n[0].fn(),Th())})}addEventListener("pointermove",i=>{if(ne&&!(!ne.moved&&Math.hypot(i.clientX-ne.sx,i.clientY-ne.sy)<5)){if(!ne.moved){ne.moved=!0,ne.ghost=ea(ne.item),ne.ghost.classList.add("drag-ghost"),document.body.appendChild(ne.ghost),ne.el.classList.add("dragging");let t=ne.el.getBoundingClientRect();ne.cellPx=t.width/rs(ne.item)}ne.ghost.style.left=i.clientX-ne.ox+"px",ne.ghost.style.top=i.clientY-ne.oy+"px",Rb(i)}});addEventListener("keydown",i=>{if(ne&&ne.moved&&i.code==="KeyR"){let t=Oe(ne.item);if(t.w===t.h)return;ne.item.rot=!ne.item.rot;let e=ea(ne.item);e.classList.add("drag-ghost"),e.style.left=ne.ghost.style.left,e.style.top=ne.ghost.style.top,ne.ghost.replaceWith(e),ne.ghost=e,[ne.ox,ne.oy]=[ne.oy,ne.ox]}});function Jm(i,t=ne){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?Fo.get(e):null}function Qm(i,t,e=ne){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var di=null;function Rb(i){di&&(di.remove(),di=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=Jm(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(ne.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=Qm(t,i),s=!t.readonly&&xo(t.grid,rs(ne.item),cr(ne.item),e,n,ne.item)&&jm(ne.item,t);di=document.createElement("div"),di.className="drop-hl "+(s?"ok":"no"),di.style.left=`calc(${e} * var(--cell))`,di.style.top=`calc(${n} * var(--cell))`,di.style.width=`calc(${rs(ne.item)} * var(--cell))`,di.style.height=`calc(${cr(ne.item)} * var(--cell))`,t.el.appendChild(di)}function jm(i,t){let e=Oe(i);return!(e.type==="backpack"&&i.grid&&i.grid.items.length||e.type==="backpack"&&i.grid===t.grid)}addEventListener("pointerup",i=>{if(!ne)return;let t=ne;if(ne=null,di&&(di.remove(),di=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=Jm(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&Cb(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),Th()});function Sh(i,t){if(t.kind==="grid"){let n=am(t.grid,i);return hi(t.grid,i),()=>yo(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function Cb(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Sh(i,t),!0):!1;if(e.kind==="slot"){if(!e.accept(i))return No("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Sh(i,t);if(l){if(Oe(l).type==="backpack"&&l.grid&&l.grid.items.length)return c(),No("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305"),!1;if(t.kind==="grid"){let u={x:0,y:0},h=Pb(t.grid,l);if(!h)return c(),No("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=h.rot,yo(t.grid,l,h.x,h.y)}else if(t.accept?t.accept(l):Oe(l).slot===Oe(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!jm(i,e))return No("\u5148\u6E05\u7A7A\u80CC\u5305\u91CC\u7684\u4E1C\u897F"),!1;let[r,a]=Qm(e,n,s),o=Oe(i);if(o.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&a>=l.y&&r<l.x+rs(l.item)&&a<l.y+cr(l.item)){let c=o.stack-l.item.qty;if(c<=0)return!1;let u=Math.min(c,i.qty);return l.item.qty+=u,i.qty-=u,i.qty<=0&&Sh(i,t),!0}}return xo(e.grid,rs(i),cr(i),r,a,i)?(Sh(i,t),yo(e.grid,i,r,a),!0):!1}function Pb(i,t){for(let e of[!1,!0]){let n=Oe(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(xo(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}var bi=null;function Ib(i,t,e){if(ta(),!e.length)return;bi=document.createElement("div"),bi.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{ta(),s.fn(),Th()},bi.appendChild(r)}document.body.appendChild(bi);let n=bi.getBoundingClientRect();bi.style.left=Math.min(i,innerWidth-n.width-8)+"px",bi.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function ta(){bi&&(bi.remove(),bi=null)}addEventListener("pointerdown",i=>{bi&&!bi.contains(i.target)&&ta()},!0);var Wi=null;function Lb(i,t){if(ne)return;Us();let e=Oe(i),n=ss[e.rarity],s="";if(e.type==="weapon"){let l=$n[e.weapon];s=`<div class="tl">\u4F24\u5BB3 <b>${l.dmg}${l.pellets>1?"\xD7"+l.pellets:""}</b></div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 \u53E3\u5F84 ${Qt[Object.keys(Qt).find(c=>Qt[c].caliber===l.caliber)].short}</div>`}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 \u51CF\u4F24 <b>${Math.round(e.armor.cut*100)}%</b></div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${e.armor.dur}</b></div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Wi=document.createElement("div"),Wi.className="tip",Wi.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${Tn(Di(i))}</b></div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Wi);let r=t.getBoundingClientRect(),a=Wi.getBoundingClientRect(),o=r.right+8;o+a.width>innerWidth-8&&(o=r.left-a.width-8),Wi.style.left=Math.max(8,o)+"px",Wi.style.top=Math.max(8,Math.min(r.top,innerHeight-a.height-8))+"px"}function Us(){Wi&&(Wi.remove(),Wi=null)}var ju=(i,t=document)=>t.querySelector(i),Db={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},wh=class{constructor(t){this.root=t,t.innerHTML=`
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
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=ju("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=ju("#h-mm canvas",t),this.big=ju("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let a=t.at(r,s);if(a===0)n.fillStyle="rgba(200,180,150,.42)";else if(a===3)n.fillStyle="rgba(200,180,150,.26)";else if(a===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,a,o)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,u=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=u);let h=r.getContext("2d");h.clearRect(0,0,c,u),h.save();let f=o?c/96:Math.min(c,u)/184;o?(h.translate(c/2,u/2),h.rotate(e.yaw),h.scale(f,f),h.translate(-e.x/2*4,-e.z/2*4)):(h.translate((c-184*f)/2,(u-184*f)/2),h.scale(f,f)),h.drawImage(this.base,0,0);for(let d of t.containers)d.opened||(h.fillStyle="#ffb35c",h.fillRect(d.x*4+1,d.y*4+1,2,2));for(let d of n.extracts)h.beginPath(),h.arc(d.x*4,d.y*4,o?5:6,0,7),h.strokeStyle=d.active?"#7fe08f":"rgba(255,90,60,.7)",h.lineWidth=2,h.stroke(),o||(h.fillStyle=d.active?"#7fe08f":"rgba(255,120,90,.8)",h.font="bold 8px sans-serif",h.textAlign="center",h.fillText(d.name+(d.active?"":"\uFF08\u5173\u95ED\uFF09"),d.x*4,d.y*4-9));for(let d of t.enemies)!d.dead&&d.spotted>0&&(h.fillStyle=`rgba(255,67,38,${Math.min(1,d.spotted)})`,h.beginPath(),h.arc(d.x/2*4,d.z/2*4,2.2,0,7),h.fill());h.restore(),h.save(),o?h.translate(c/2,u/2):(h.translate((c-184*f)/2+e.x/2*4*f,(u-184*f)/2+e.z/2*4*f),h.rotate(-e.yaw));let p=o?7*l:8*l;h.fillStyle="#fff",h.strokeStyle="#000",h.lineWidth=1.5,h.beginPath(),h.moveTo(0,-p),h.lineTo(p*.7,p*.8),h.lineTo(0,p*.35),h.lineTo(-p*.7,p*.8),h.closePath(),h.fill(),h.stroke(),h.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let a=t.zoneName();s["h-zone"].textContent=a;let o=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(o+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor;s["h-armor"].innerHTML=c?`\u26E8 ${Math.ceil(c.dur)}`:"",s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let u=t.curWeapon(),h=u?u.item.key:"";h!==this.silKey&&(this.silKey=h,this.sil.setAttribute("d",Db[u?Qt[h].weapon:""]||"")),u?(s["h-wname"].textContent=t.itemName(u.item),s["h-mag"].textContent=u.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=u.item.mag===0?"empty":u.item.mag<=u.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let f=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,f)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=Tn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let p=this.dmgInds.length-1;p>=0;p--){let d=this.dmgInds[p];if(d.t+=e,d.t>=d.dur){d.el.remove(),this.dmgInds.splice(p,1);continue}let x=-Math.atan2(d.x-n.x,d.z-n.z)+n.yaw+Math.PI,g=d.t/d.dur,m=g<.35?1:Math.pow(1-(g-.35)/.65,1.4),y=d.t<.12?1.12-d.t/.12*.12:1;d.el.style.transform=`rotate(${x}rad) scale(${y})`,d.el.style.opacity=m.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var ia={high:{name:"\u9AD8",lights:4,samples:0,bloom:!0,scale:1,maxDpr:1.2,refl:.45,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.35,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.85,maxDpr:1,refl:0,ssao:!1}},td=["low","mid","high"],Uo=i=>ia[i.quality]||ia.mid;var Le=(i,t=document)=>t.querySelector(i),Nb=[["primary","\u4E3B\u6B66\u5668"],["sidearm","\u624B\u67AA"],["armor","\u62A4\u7532"],["backpack","\u80CC\u5305"]],Eh=class{constructor(t){this.app=t,this.root=Le("#ui"),this.mode=null,this.tab="stash",$m({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,Us(),ta(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),Qu(),Us(),ta()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){Qu(),this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult()}gearPanel(t,e){t.innerHTML='<div class="gp-slots"></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div><div class="gp-sec"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div>';let n=Le(".gp-slots",t);for(let[r,a]of Nb){let o=document.createElement("div");o.className="gp-slot s-"+r,n.appendChild(o),Ym(o,a,()=>this.lo[r],l=>{this.lo[r]=l,e==="raid"&&(r==="primary"||r==="sidearm")&&this.app.raid?.onGearChanged()},l=>Oe(l).slot===r,e)}na(Le(".g-pockets",t),this.lo.pockets,{owner:e});let s=Rn(this.lo.backpack);s?(na(Le(".g-bag",t),s,{owner:e}),Le(".bagv",t).textContent=Tn(Ni(s))):Le(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',na(Le(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${Tn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Le(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(o=>Oe(o.item).type==="loot"),r=s.reduce((o,l)=>o+Math.round(Di(l.item)*go),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${Tn(Ni(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${Tn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Le("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Le(".gear-host",n),"hideout"),na(Le(".stash-host",n),t.stash,{owner:"stash"});let a=Le(".mid",n);this.tab==="trader"?this.drawTrader(a):this.drawSummary(a)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",Tn(n.best)]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join("")}</div>
      <div class="colh" style="margin-top:2.4rem">\u51FA\u53D1\u68C0\u67E5</div>
      <div class="checks">${r.length?r.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="how"><div class="colh">\u73A9\u6CD5</div>
        <p>\u8FDB\u5165\u9152\u5E97\u9876\u5C42\uFF0C<b>\u641C\u522E</b>\u5BB9\u5668\u548C\u5C38\u4F53\u91CC\u7684\u503C\u94B1\u7269\u54C1\uFF0C\u7136\u540E\u8D76\u5230\u672C\u5C40\u5F00\u653E\u7684<b>\u64A4\u79BB\u70B9</b>\u7AD9\u6EE1 8 \u79D2\u64A4\u79BB\u3002</p>
        <p>\u6210\u529F\u64A4\u79BB\uFF0C\u8EAB\u4E0A\u6240\u6709\u4E1C\u897F\u90FD\u4F1A\u5E26\u56DE\u4ED3\u5E93\uFF1B<b>\u9635\u4EA1</b>\u6216\u8D85\u65F6\u5219\u4E22\u5931\u5168\u90E8\u88C5\u5907\uFF0C\u53EA\u6709<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u80FD\u4FDD\u4F4F\u3002</p>
        <p class="keys"><kbd>WASD</kbd> \u79FB\u52A8 <kbd>Shift</kbd> \u51B2\u523A <kbd>C</kbd> \u8E72\u4E0B <kbd>\u53F3\u952E</kbd> \u7784\u51C6 <kbd>R</kbd> \u6362\u5F39 <kbd>F</kbd> \u641C\u7D22 <kbd>Tab</kbd> \u80CC\u5305 <kbd>4</kbd> \u6CBB\u7597 <kbd>M</kbd> \u5730\u56FE</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">\u76EE\u6807\u533A\u57DF</div>
      <div class="map-pick">${Object.values(Ps).map(a=>`<button class="mp-btn ${this.app.selectedMap===a.id?"on":""}" data-map="${a.id}"><b>${a.name}</b><span>${a.tag} \xB7 ${a.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Le("#go",t).onclick=()=>this.tryDeploy(),Le("#kit",t)&&(Le("#kit",t).onclick=()=>{fm(this.p),Is(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","sidearm"])if(t[s]){let r=$n[Qt[t[s].key].weapon];jc([t.pockets,Rn(t.backpack)].filter(Boolean),r.caliber)+t[s].mag<r.mag&&e.push(`${Qt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}return t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F"),[t.pockets,Rn(t.backpack)].filter(Boolean).some(s=>s.items.some(r=>Qt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Le(".shop",t);for(let s of nm){let r=Qt[s],a=this.p.money>=r.price,o=document.createElement("div");o.className="sh-row"+(a?"":" poor");let l=ea(gn(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",o.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${ss[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1`:r.type==="weapon"?`${$n[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${$n[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u51CF\u4F24 ${Math.round(r.armor.cut*100)}%`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${Tn(r.price)}</button>`,Le(".sh-ic",o).appendChild(l),Le("button",o).onclick=()=>this.buy(s),e.appendChild(o)}let n=Le(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){Fb(t,e=>this.sell(e))}buy(t){let e=Qt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=gn(t);if(!Ue(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,Is(this.p),this.refresh()}sell(t){let e=Math.round(Di(t)*go);return Oe(t).type==="backpack"&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u80CC\u5305"),!1):(this.p.money+=e,Is(this.p),this.toast(`\u5356\u51FA ${Oe(t).name}  +${Tn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])Oe(n.item).type==="loot"&&(e+=Math.round(Di(n.item)*go),hi(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,Is(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${Tn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=Ps[this.app.selectedMap]||Ps.solstice,r=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Di(o),0)+Ni(e.pockets)+(Rn(e.backpack)?Ni(Rn(e.backpack)):0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(Ps).map(a=>`<button class="dp-card ${a.id===s.id?"on":""}" data-map="${a.id}"><span class="kicker">${a.tag} \xB7 ${a.diff}</span><b>${a.name}</b><p>${a.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${a.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${Tn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Le("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${Tn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Le(".gear-host",this.root),"raid"),t&&na(Le(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Le(".lp-bar i",this.root),n=Le(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=Oe(t),s=[],r=this.mode==="loot"?this.app.raid:null,a=this.lo,o=e.kind==="grid"?e.grid:null,l=()=>{o?hi(o,t):e.set(null)},c=()=>{o?Ue(o,t):e.set(t)},u=f=>{l();for(let p of f)if(p&&Ue(p,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},h=[a.pockets,Rn(a.backpack)].filter(Boolean);return n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,o)}),r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>u(h)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>u([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==a.secure&&a.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>u([a.secure])}),n.type==="med"&&e.owner==="raid"&&o&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,o),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(n.type==="backpack"){this.toast("\u80CC\u5305\u4E0D\u80FD\u5378\u4E0B\u5230\u81EA\u5DF1\u91CC\u9762");return}u(h),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(n.type==="backpack"&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u80CC\u5305");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(n.type==="backpack"&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag();return}u([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>u(h)}),s.push({label:`\u51FA\u552E <i>${Tn(Di(t)*go)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=Oe(t),s=this.lo[n.slot];if(hi(e,t),s){if(n.type==="backpack"&&s.grid&&s.grid.items.length){let r=Rn(t),a=[];for(let o of[...s.grid.items])hi(s.grid,o.item),Ue(r,o.item)||a.push(o.item);for(let o of a)Ue(e,o)||Ue(s.grid,o)}if(!Ue(e,s)){Ue(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[n.slot]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(){let t=this.lo.backpack;if(t){for(let e of[...t.grid.items])Ue(this.p.stash,e.item)&&hi(t.grid,e.item);if(t.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u80CC\u5305\u91CC\u7684\u4E1C\u897F");return}Ue(this.p.stash,t)?this.lo.backpack=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(ia[t.quality]||ia.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Le("#sens",this.root),n=Le("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Le("#resume",this.root).onclick=()=>this.app.resume();let s=Le("#t-q",this.root);s.onclick=()=>{let a=td.indexOf(t.quality||"mid");t.quality=td[(a+1)%3],s.textContent=ia[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[a,o,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Le("#"+a,this.root);c.onclick=()=>{let u=!(t[o]??l);t[o]=u,c.classList.toggle("on",u),c.textContent=u?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Le("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?Tn(t.value):Tn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${Tn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${ss[Qt[r].rarity].color}">${Qt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Le("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function Fb(i,t){Zm(i,t)}var os=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},ed=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Xi=(i,t,e)=>ed((i-t)/(e-t)),mr=(i,t)=>Math.max(-t,Math.min(t,i)),Ah=class{constructor(t){this.renderer=t,this.scene=new mi,this.scene.environment=jr(t),this.scene.environmentIntensity=1.05,this.hemi=new es(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new Pi(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new Pi(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new en(52,innerWidth/innerHeight,.01,10),this.root=new we,this.scene.add(this.root),this.sp={px:new os(260,30),py:new os(260,30),pz:new os(420,40),rx:new os(300,24),ry:new os(220,24),rz:new os(200,20),spr:new os(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=jr(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t){if(this.gun&&(this.root.remove(this.gun.group),sh(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?$n[t]:null,!t)return;let e=Sm(t);this.gun=e,this.meta=e.meta,this.root.add(e.group),this.rest={};for(let[s,r]of Object.entries(e.parts))this.rest[s]=r.position.clone();let n=-e.meta.muzzleU-.03;this.flash=new Zt(new Ke(.035,8,6),new Ie({color:16765834})),this.flash.position.set(0,0,n),this.flash.visible=!1,this.light=new ns(16756832,0,3,1.5),this.light.position.set(0,.02,n),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&e.parts.lens&&(this.lens=e.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new Ze(512,512),this.scopeCam=new en(20,1,.05,140),this.lensMat=new Ie({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let o=1;o<=4;o++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*o*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*o*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Kn(t);n.colorSpace=tn;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),a=r.createRadialGradient(128,128,70,128,128,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.72,"rgba(0,0,0,.25)"),a.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=a,r.fillRect(0,0,256,256),this.retScene=new mi,this.retCam=new Ci(-1,1,1,-1,0,2),this.ret=new Zt(new ke(2,2),new Ie({map:n,transparent:!0,toneMapped:!1})),this.vig=new Zt(new ke(2.6,2.6),new Ie({map:new Kn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=3)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,a=this.gun.parts;this.t+=t;let o=ed(e.adsK);this.e=o;let l=1-o,c=1-o*.75;s.ry.step(t,mr(e.mdx*.0011,.09)*c),s.rx.step(t,mr(e.mdy*8e-4,.07)*c),s.rz.step(t,(mr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,mr(-e.mdx*12e-5,.012)*c),s.py.step(t,mr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let u=s.spr.step(t,e.sprinting?1:0),h=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-o*.8),f=Math.cos(e.bob)*h*.7,p=-Math.abs(Math.sin(e.bob))*h,d=Math.sin(this.t*1.6)*.0012*(1-o*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-ed(this.drawT),g=e.reloadP,m=g==null?0:Xi(g,.04,.16)-Xi(g,.84,.97),y=e.healing?1:0,_=!n.fore,v=n.hip,T=n.ads,M=this.root;M.position.set(v[0]*l+T[0]*o+f+s.px.x-.045*u-.02*m,v[1]*l+T[1]*o+p+d+s.py.x-.012*u-.2*x+.012*m-.25*y,v[2]*l+T[2]*o+s.pz.x-.015*u+.02*m),M.rotation.set(s.rx.x-(_?.18:.08)*u-.7*x+(_?.3:.1)*m,s.ry.x+(_?.28:.62)*u+(_?.22:.045)*l,s.rz.x+(_?.18:.32)*u+(_?.25:.42)*m+(_?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let b=Math.sin(Math.PI*this.cycT);if(a.slide&&(a.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:b*.028)),a.bolt&&(a.bolt.position.z=this.rest.bolt.z+b*.03),a.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let C=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(C=Math.max(C,Xi(g,.8,.86)-Xi(g,.88,.95))),a.pump.position.z=this.rest.pump.z+C*.075,a.lh&&(a.lh.position.z=this.rest.lh.z+C*.075)}if(a.mag||a.lh&&n.magAt){let C=0,R=0;if(g!=null&&(C=Xi(g,.08,.22)-Xi(g,.74,.9),R=Xi(g,.22,.36)-Xi(g,.5,.68)),a.mag&&(a.mag.position.y=this.rest.mag.y-.24*R,a.mag.visible=!(g!=null&&g>.36&&g<.44),a.mag.rotation.x=-.25*R),a.lh&&n.magAt&&!a.pump){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1];a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*C-.24*R,this.rest.lh.z-I*C)}else if(a.lh&&_&&g!=null)a.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*R,this.rest.lh.z+.03*R);else if(a.lh&&a.pump&&g!=null){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1],O=Math.max(0,Math.sin(g*Math.PI*10))*Xi(g,.2,.25)*(1-Xi(g,.7,.74));a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*C-.03*O,this.rest.lh.z-I*C-.02*O)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*o;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let a=this.e>.35;if(a){let o=this.scopeCam;o.fov=s/this.W.scope,o.updateProjectionMatrix(),o.position.copy(n.position),o.quaternion.copy(n.quaternion).multiply(new An().setFromEuler(new Fn(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(mr(l,.6),mr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,o),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=a?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Rh(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Kn(e);return n.colorSpace=tn,n}var Ch=null;function tg(){return Ch||(Ch={soft:Rh(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Rh(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,a=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let o=i.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,240,200,1)"),o.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(a,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Rh(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Rh(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},Ch)}var Ub=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,kb="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",ko=class{constructor(t,e,n){this.max=e,this.i=0;let s=new qe;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Pe(this.pos,3)),s.setAttribute("tint",new Pe(this.col,3)),s.setAttribute("alpha",new Pe(this.al,1)),s.setAttribute("size",new Pe(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new un({vertexShader:Ub,fragmentShader:kb,uniforms:{map:{value:tg().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?oi:Rs}),this.pts=new Na(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:a=[1,1,1],a:o=1,grav:l=0,drag:c=0}={}){let u=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],u*3),this.vel.set([e.x,e.y,e.z],u*3),this.col.set(a,u*3),this.life[u]=n,this.age[u]=0,this.s0[u]=s,this.s1[u]=r,this.a0[u]=o,this.grav[u]=l,this.drag[u]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),a=s*3,o=Math.max(0,1-this.drag[s]*t);this.vel[a]*=o,this.vel[a+1]=this.vel[a+1]*o-this.grav[s]*t,this.vel[a+2]*=o,this.pos[a]+=this.vel[a]*t,this.pos[a+1]+=this.vel[a+1]*t,this.pos[a+2]+=this.vel[a+2]*t,this.pos[a+1]<.01&&(this.pos[a+1]=.01,this.vel[a+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},Ph=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new ke(1,1),this.mat=new Ie({map:tg().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new Zt(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},nd={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},Ih=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new dn({color:13145662,metalness:1,roughness:.3}),this.hull=new dn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,a]]of Object.entries(nd)){let o=new qn(r,r,a,8);o.rotateZ(Math.PI/2),this.geo[s]=o}}spawn(t,e,n){let s=new Zt(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new L((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:nd[t]?nd[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,a=s.z+e.v.z*t;ui(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,ui(this.map.at(Math.floor(s.x/2),Math.floor(a/2)))&&s.y<1.2?e.v.z*=-.4:s.z=a,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function Oo(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let a=Math.floor((t.x-s)/2),o=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),u=[],h=new Set;for(let f=l;f<=c;f++)for(let p=a;p<=o;p++){let d=i.at(p,f);if(d===1||!i.colGrid&&ui(d)){let x=p*2,g=f*2;u.push([x,g,x+2,g+2])}if(i.colGrid&&p>=0&&f>=0&&p<46&&f<46){let x=i.colGrid[f*46+p];if(x)for(let g of x)h.has(g)||(h.add(g),u.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[f,p,d,x]of u)(t.x>=f&&t.x<=d||t.z>=p&&t.z<=x)&&eg(t,s,f,p,d,x);for(let[f,p,d,x]of u)t.x>=f&&t.x<=d||t.z>=p&&t.z<=x||eg(t,s,f,p,d,x)}}function eg(i,t,e,n,s,r){let a=Math.max(e,Math.min(i.x,s)),o=Math.max(n,Math.min(i.z,r)),l=i.x-a,c=i.z-o,u=l*l+c*c;if(!(u>=t*t))if(u>1e-8){let h=Math.sqrt(u),f=(t-h)/h;i.x+=l*f,i.z+=c*f}else{let h=i.x-e,f=s-i.x,p=i.z-n,d=r-i.z,x=Math.min(h,f,p,d);x===h?i.x=e-t:x===f?i.x=s+t:x===p?i.z=n-t:i.z=r+t}}function id(i,t,e,n,s,r,a,o,l,c,u,h){let f=-1/0,p=1/0;for(let[d,x,g,m]of[[i,n,a,c],[t,s,o,u],[e,r,l,h]]){if(Math.abs(x)<1e-9){if(d<g||d>m)return-1;continue}let y=(g-d)/x,_=(m-d)/x;if(y>_&&([y,_]=[_,y]),f=Math.max(f,y),p=Math.min(p,_),f>p)return-1}return p<0?-1:Math.max(0,f)}var _e=L,rg=new _e,Ob=new _e,ag=new _e,Bb=new _e,ng=new An,rd=new Kt,ig={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},zb=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],Hb=.29,Gb=.26,Vb=.44,Wb=.43,Lh=null;function Xb(){if(Lh)return Lh;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,a=10+Math.random()*24;for(let o=0;o<9;o++){let l=o/9*6.283,c=a*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=jn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,a=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+a))}});return Lh={camo:Sn(i,3,!0),weave:Yn(jn(128,{blur:0}),128,2.2,14),molle:Yn(e,128,2.4,10)},Lh}function sg(i,t,e,n,s,r){let a=Bb.subVectors(t,i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,a.length()));a.normalize();let l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),u=ag.copy(s).addScaledVector(a,-s.dot(a)).normalize();return r.copy(i).addScaledVector(a,l).addScaledVector(u,c)}function ls(i,t,e){let n=rg.copy(t).normalize(),s=Ob.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=ag.crossVectors(s,n);rd.makeBasis(s,n,r),ng.setFromRotationMatrix(rd),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(ng),i.updateMatrixWorld(!0)}var Dh=(i,t=new _e)=>i.getWorldPosition(t),Nh=class{constructor(t,e,n="solstice"){let s=ig[t]||ig.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,a=Xb();this.root=new we,this.b={};let o=[];for(let[p,d,x]of zb){let g=new zr;g.name=p,g.position.set(...x),this.b[p]=g,o.push(g),(d?this.b[d]:this.root).add(g)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(p,d,x,g=.02)=>new Ls(p,d,x,2,Math.min(g,p/2.01,d/2.01,x/2.01)),u=(p,d)=>new $s(p,d,3,10),h=(p,d,x,g,m=0,y=0,_=0,v=0,T=0,M=0,b=1,S=1,C=1,R=0)=>{let I=d.index?d.toNonIndexed():d;d!==I&&d.dispose(),I.applyMatrix4(rd.compose(new _e(m,y,_),new An().setFromEuler(new Fn(v,T,M)),new _e(b,S,C)));let N=o.indexOf(this.b[p]),O=o.indexOf(this.b[p].parent),D=I.attributes.position.count,G=new Uint16Array(D*4),J=new Float32Array(D*4),A=new Float32Array(D*3),W=new Bt(g);x==="emissive"&&W.multiplyScalar(2.4);for(let F=0;F<D;F++){let q=I.attributes.position.getY(F),Q=R&&q>-R?.5*(1+q/R)*.5:0;G[F*4]=N,G[F*4+1]=O<0?N:O,J[F*4]=1-Q,J[F*4+1]=Q,A.set([W.r,W.g,W.b],F*3)}I.applyMatrix4(this.b[p].matrixWorld),I.setAttribute("skinIndex",new Pe(G,4)),I.setAttribute("skinWeight",new Pe(J,4)),I.setAttribute("color",new Pe(A,3)),I.attributes.uv||I.setAttribute("uv",new Pe(new Float32Array(D*2),2));for(let F of Object.keys(I.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(F)||I.deleteAttribute(F);l[x==="camo"&&!r.camo?"cloth":x].push(I)};h("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),h("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let p of[-.16,.16])h("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,p,0,.02);for(let p of[1,-1]){let d=p>0?"hipL":"hipR",x=p>0?"knL":"knR",g=p>0?"ftL":"ftR";h(d,u(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),h(d,c(.055,.14,.125,.018),"cloth",r.gear,p*.078,-.22,0),p<0&&h(d,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),h(x,u(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),h(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),h(g,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),h(g,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),h(g,u(.068,.1),"cloth",2235416,0,.05,0)}if(h("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),h("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let p=r.lightVest?.34:.36,d=r.lightVest?.31:.34;h("chest",c(p,d,.072,.025),"vest",r.gear,0,.045,.128),h("chest",c(p,d,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])h("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),h("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)h("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);h("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}h("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),h("chest",sd(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),h("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),h("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&h("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||h("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),h("neck",u(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)h("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{h("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let p of[1,-1])h("head",new Ke(.028,8,6),"cloth",r.skin,p*.1,.1,0,0,0,0,.45,1,.8);h("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),h("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(h("head",new Ke(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){h("head",new Ke(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),h("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let p of[1,-1])h("head",sd(.044,.036),"hard",1447706,p*.112,.09,0,0,0,Math.PI/2),h("head",c(.018,.022,.175,.006),"hard",1250327,p*.124,.15,-.005),h("head",c(.014,.016,.046,.004),"emissive",r.iff,p*.132,.155,-.04);h("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),h("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let p of[1,-1])h("head",c(.032,.014,.014,.004),"emissive",r.iff,p*.036,.118,.122)}else h("head",sd(.115,.07,18),"cloth",r.gear,0,.19,0),h("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),h("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let p of[1,-1]){let d=p>0?"shL":"shR",x=p>0?"elL":"elR",g=p>0?"haL":"haR";h(d,u(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),h(d,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),h(x,u(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),h(x,u(.048,.04),"cloth",1710618,0,-.23,0),h(g,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let f=bm(e);this.meta=f.meta;{let p=f.geo.clone(),d=p.attributes.position.count,x=o.indexOf(this.b.gun);p.applyMatrix4(this.b.gun.matrixWorld);let g=new Uint16Array(d*4),m=new Float32Array(d*4);for(let y=0;y<d;y++)g[y*4]=x,m[y*4]=1;p.setAttribute("skinIndex",new Pe(g,4)),p.setAttribute("skinWeight",new Pe(m,4)),l.hard.push(p)}this.skel=new Da(o),this.mats={camo:new dn({map:a.camo,vertexColors:!0,roughness:.9,normalMap:a.weave,normalScale:new ut(.6,.6)}),cloth:new dn({vertexColors:!0,roughness:.85,normalMap:a.weave,normalScale:new ut(.5,.5)}),vest:new dn({vertexColors:!0,roughness:.78,normalMap:a.molle,normalScale:new ut(1.1,1.1)}),hard:new dn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new Ie({vertexColors:!0,toneMapped:!1})};for(let p of["camo","cloth","vest","hard","emissive"]){if(!l[p].length)continue;let d=ur(l[p]);if(l[p].forEach(g=>g.dispose()),p==="camo"||p==="vest"){let g=d.attributes.position,m=d.attributes.normal,y=d.attributes.uv;for(let _=0;_<g.count;_++){let v=Math.abs(m.getX(_))>Math.abs(m.getZ(_));y.setXY(_,v?g.getZ(_):g.getX(_),g.getY(_))}}let x=new La(d,this.mats[p]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new Zt(new Ke(.07,6,4),new Ie({color:new Bt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,b]of[["px","pv"],["rx","rv"],["hx","hv"]])r[b]+=(-r[M]*220-r[b]*18)*t,r[M]+=r[b]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let a=Math.hypot(e.vx,e.vz),o=new _e(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,u=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*u)*.03*Math.min(1,a/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,a*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let h=this.aimK,f=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),p=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*h-.12*(1-h),p-.02-.32*(1-h),.48*h+.22*(1-h)),n.gun.rotation.set(-e.pitch*h+1*(1-h)+.4*f+r.px*.5,.05*h,0);else{let M=-e.pitch*h+.6*(1-h)+.25*f+r.px*.4;n.gun.rotation.set(M,.06*h+.55*(1-h),-.5*f);let b=new _e(-.15,p+.01,.1),S=new _e(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(b).add(S).add(new _e(.05*(1-h),-.08*(1-h),-.05*(1-h)))}s.updateMatrixWorld(!0);let d=this.meta,x=new _e(0,1,0),g=n.gun.localToWorld(new _e(0,d.grip[1]+.03,d.grip[0]-.05)),m=this.pistol?n.gun.localToWorld(new _e(.03,d.grip[1]-.01,d.grip[0]-.02)):n.gun.localToWorld(new _e(0,d.fore[1]-.05,d.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,b=n.gun.localToWorld(new _e(0,(d.magAt||d.fore)[1]-.06,(d.magAt||d.fore)[0])),S=s.localToWorld(new _e(0,p-.25,.25)),C=Math.min(1,M/.25),R=Math.min(1,Math.max(0,(M-.3)/.2)),I=Math.min(1,Math.max(0,(M-.55)/.2)),N=Math.min(1,Math.max(0,(M-.82)/.15));m=m.clone().lerp(b,C).lerp(S,R).lerp(b,I).lerp(m,N)}for(let[M,b,S,C,R]of[["shR","elR","haR",g,-1],["shL","elL","haL",m,1]]){let I=Dh(n[M]),N=new _e(R*.7,-1,-.3).applyQuaternion(s.quaternion),O=sg(I,C,Hb,Gb,N,new _e);ls(n[M],I.clone().sub(O),N),ls(n[b],O.clone().sub(C),N),ls(n[S],x.clone().lerp(O.clone().sub(C).normalize(),.7),o)}let y=M=>s.localToWorld(new _e(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:y(M),from:new _e,to:new _e,s:0,step:!1})));let _=new _e(e.vx,0,e.vz),v=a>.2?.2+a*.06:.09,T=Math.max(.17,.34-a*.045);for(let M of this.feet){let b=this.feet[M.side>0?1:0],S=y(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/T),M.to.copy(S).addScaledVector(_,T*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+a*.025),M.s>=1&&(M.step=!1,M.s=0)):!b.step&&M.p.distanceTo(S)>v&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(_,T*.6),M.to.y=.08)}for(let[M,b,S,C]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let R=Dh(n[M]),I=o.clone().addScaledVector(new _e(Math.cos(e.yaw),0,-Math.sin(e.yaw)),C.side*.15),N=sg(R,C.p,Vb,Wb,I,new _e);ls(n[M],R.clone().sub(N),o),ls(n[b],N.clone().sub(C.p),o),ls(n[S],x,o)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let a=r.map(h=>Dh(s[h]));a[2].y+=.16,a[5].add(new _e(0,-.08,0)),a[8].add(new _e(0,-.08,0));let o=a.map((h,f)=>new _e(t,0,e).multiplyScalar(f<9?2.6:.8).add(new _e((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=a.map((h,f)=>h.clone().addScaledVector(o[f],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:a,prev:l,c:c.map(([h,f])=>[h,f,a[h].distanceTo(a[f])]),t:0,map:n};let u=Dh(s.gun);this.gunDrop={y:u.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,a=e.map;for(let g=0;g<s;g++){e.p.forEach((m,y)=>{let _=e.prev[y],v=(m.x-_.x)*.99,T=(m.y-_.y)*.99,M=(m.z-_.z)*.99;_.copy(m),m.x+=v,m.y+=T-9.8*r*r,m.z+=M;let b=y===2?.12:.07;if(m.y<b){m.y=b;let S=.6;m.x=_.x+(m.x-_.x)*S,m.z=_.z+(m.z-_.z)*S}ui(a.at(Math.floor(m.x/2),Math.floor(_.z/2)))&&m.y<1.2&&(m.x=_.x),ui(a.at(Math.floor(m.x/2),Math.floor(m.z/2)))&&m.y<1.2&&(m.z=_.z)});for(let m=0;m<4;m++)for(let[y,_,v]of e.c){let T=e.p[y],M=e.p[_],b=rg.subVectors(M,T),S=b.length()||1e-4,C=(S-v)/S*.5;T.addScaledVector(b,C),M.addScaledVector(b,-C)}}let o=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new _e().subVectors(o[3],o[6]),u=new _e().subVectors(o[1],o[0]),h=new _e().crossVectors(c,u).normalize();n.pelvis.position.copy(l.worldToLocal(o[0].clone()));let f=new _e().subVectors(o[9],o[12]),p=new _e().crossVectors(f,u).normalize();ls(n.pelvis,u,p),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),ls(n.neck,new _e().subVectors(o[2],o[1]),h),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,m,y]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])ls(n[g],new _e().subVectors(o[m],o[y]),h);let d=this.gunDrop,x=Math.min(1,t*6);d.y>.04&&(d.v+=9.8*t,d.y=Math.max(.04,d.y-d.v*t),n.gun.position.y=d.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},sd=(i,t,e=10)=>new qn(i,i,t,e);var og=.36,qb=0,Fh=class{constructor(t,e,n,s,r="solstice"){this.id=++qb,this.raid=t,this.type=e,this.T=em[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=$n[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?gn(this.T.armor):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new Nh(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=_o(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,a=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:a},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s){if(this.dead)return{killed:!1,dmg:0};let r=t*(e?2.2:1);if(this.armor&&!e&&this.armor.dur>0){let h=Qt[this.armor.key].armor,f=r*h.cut;r-=f,this.armor.dur=Math.max(0,this.armor.dur-f*.35)}this.hp-=r,this.hitFlash=.12;let a=this.x-n,o=this.z-s,l=Math.hypot(a,o)||1,c=Math.cos(this.yaw),u=Math.sin(this.yaw);return this.hitDir=[a/l,o/l],this.m.hit((a*c-o*u)/l,(a*u+o*c)/l,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:r}):{killed:!1,dmg:r}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=Vi(6,5),e=gn(this.T.weapon);e.mag=this.mag,Ue(t,e),this.armor&&Ue(t,this.armor);for(let n of hm(this.T.loot,1+Math.floor(Math.random()*3)))Ue(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!vo(this.raid.map,this.x,this.z,t.x,t.z))return 0;let o=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(o*=.6),t.sprinting&&(o*=1.3),o}goTo(t,e){let n=pm(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,a=s-this.z,o=Math.hypot(r,a);if(o<.35)return this.path.shift(),!this.path.length;let l=Math.min(o,e*t),c=this.x,u=this.z;if(Oo(this.raid.map,this,r/o*l,a/o*l,og),this.turnTo(Math.atan2(r,a),t*6),this.walk+=Math.hypot(this.x-c,this.z-u)*3.2,Math.hypot(this.x-c,this.z-u)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let f=e.map.rooms,p=f.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),d=this.homeRoom&&(Math.random()<.75||!p.length)?this.homeRoom:p.length?p[Math.floor(Math.random()*p.length)]:f[0];d&&this.goTo((d.x+1+Math.random()*Math.max(1,d.w-2))*2,(d.y+1+Math.random()*Math.max(1,d.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let f=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,f&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let f=n.x-this.x,p=n.z-this.z,d=Math.hypot(f,p);this.turnTo(Math.atan2(f,p),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,m=0;if(d>x?(g+=f/d,m+=p/d):d<4&&(g-=f/d,m-=p/d),g+=-p/d*this.strafe*.8,m+=f/d*this.strafe*.8,g||m){let y=this.x,_=this.z;Oo(e.map,this,g*1.9*t,m*1.9*t,og),this.walk+=Math.hypot(this.x-y,this.z-_)*3.2,r=!0}this.shoot(t,d);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,po.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let a=t>0?(this.x-this.px)/t:0,o=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),u=-Math.cos(n.yaw),h=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*u>-2.5);if(this.m.root.visible=h,h){let f=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:a,vz:o,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:f,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=tm,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let a=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?a*1.15:a+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let o=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*o*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let u=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,u,e)}};var Qe=null,ks=null,cs=null,Uh=null,kh=null,gr=null,hg=.6;function ug(i){gr=i}function $b(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++)o=o*.6+(Math.random()*2-1)*.4,a[l]=o*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));a[c]+=(Math.random()-.5)*.9}}return s}function Cn(){if(Qe)return Qe;try{Qe=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=Qe.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,cs=Qe.createBiquadFilter(),cs.type="lowpass",cs.frequency.value=2e4,cs.Q.value=.5,ks=Qe.createGain(),ks.gain.value=hg,ks.connect(cs),cs.connect(i),i.connect(Qe.destination);let t=Qe.createConvolver();t.buffer=$b(Qe,1.7,3.2),Uh=Qe.createGain(),Uh.gain.value=.32,Uh.connect(t),t.connect(ks),kh=Qe.createBuffer(1,Qe.sampleRate*1.2,Qe.sampleRate);let e=kh.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return Qe}function ad(){let i=Cn();i&&i.state==="suspended"&&i.resume()}function dg(){return Cn()}function fg(){return Cn(),kh}function od(i){hg=i,ks&&(ks.gain.value=i)}function ti(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=Qe.createGain();r.gain.value=t;let a=Qe.createBiquadFilter();a.type="lowpass",a.frequency.value=n,r.connect(a);let o=Qe.createStereoPanner?Qe.createStereoPanner():null;if(o?(o.pan.value=Math.max(-1,Math.min(1,e)),a.connect(o),o.connect(ks)):a.connect(ks),s>0){let l=Qe.createGain();l.gain.value=s,a.connect(l),l.connect(Uh)}return r}function Be(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:a=.8,gain:o=1,att:l=.001,rate:c=1}={}){let u=Qe.createBufferSource();u.buffer=kh,u.playbackRate.value=c;let h=Qe.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,t),r&&h.frequency.exponentialRampToValueAtTime(r,t+e),h.Q.value=a;let f=Qe.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(o,t+l),f.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(h),h.connect(f),f.connect(i),u.start(t,Math.random()*.8,e+.05)}function Gn(i,t,e,n,s,r,a="sine",o=.002){let l=Qe.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=Qe.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var Oh=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},lg={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function ld(i,t=0,e=0){let n=Cn();if(!n)return;e<18&&gr&&gr(e<3?.42:.65,.06,.35);let s=lg[i]||lg.pistol,r=n.currentTime+e/343,a=Math.min(1,e/50),o=.94+Math.random()*.12,l=ti(r,Oh(e,t,{send:s.tail*(.5+a*.9)}));Be(l,r,.014,{type:"highpass",f:s.cf*o,q:.5,gain:s.crack*(1-a*.7)}),Be(l,r,s.bd,{f:s.bf*o,f2:s.bf*.45,q:.7,gain:s.bg}),Gn(l,r,s.td,s.tf*1.7*o,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&Be(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-a)})}var cg={magOut:i=>{Be(i.out,i.t,.05,{f:1900,q:3,gain:.35}),Be(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{Be(i.out,i.t,.03,{f:2800,q:5,gain:.35}),Be(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),Gn(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{Gn(i.out,i.t,.07,220,90,.35),Be(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{Be(i.out,i.t,.035,{f:3300,q:8,gain:.5}),Gn(i.out,i.t,.12,1850,1700,.06),Be(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{Be(i.out,i.t,.05,{f:1400,q:3,gain:.35}),Gn(i.out,i.t,.05,520,300,.2)},pumpBack:i=>Be(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{Be(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),Be(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>Be(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{Be(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),Be(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function sa(i){let t=Cn();!t||!cg[i]||cg[i]({out:ti(t.currentTime,{send:.08}),t:t.currentTime})}function pg(i,t=0,e=0){let n=Cn();if(!n||t>22)return;let s=n.currentTime,r=ti(s,Oh(t,e,{send:.15}));if(i==="12g"){Gn(r,s,.06,420,260,.2),Be(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let a=.9+Math.random()*.25;for(let[o,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])Gn(r,s,c,o*a,0,l)}function cd(i,t=0,e=0){let n=Cn();if(!n)return;let s=n.currentTime,r=ti(s,Oh(t,e,{send:.2}));i==="flesh"?(Be(r,s,.09,{type:"lowpass",f:700,gain:.5}),Gn(r,s,.08,140,70,.35)):(Be(r,s,.07,{type:"lowpass",f:1600,gain:.35}),Be(r,s,.02,{f:2900,q:2,gain:.25}))}function mg(i=0){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{pan:i,send:.1});Be(n,e,.012,{type:"highpass",f:3500,gain:.45}),Be(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function gg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{});Gn(n,e,.08,880,0,.12,"triangle"),Gn(n,e+.06,.14,1320,0,.12,"triangle"),i&&Gn(n,e,.25,2400,2300,.07)}function xg(i=1){let t=Cn();if(!t)return;let e=t.currentTime;gr&&gr(.32,.12,.6),Gn(ti(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),cs.frequency.cancelScheduledValues(e),cs.frequency.setValueAtTime(700,e),cs.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function hd(){let i=Cn();i&&Be(ti(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function yg(){sa("cloth")}function vg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{});Be(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&Gn(n,e,.12,2600,0,.06)}function _g(){let i=Cn();if(!i)return;gr&&gr(.32,.12,.6);let t=i.currentTime,e=ti(t,{});Be(e,t,.18,{type:"lowpass",f:500,gain:.7}),Gn(e,t,.14,95,45,.6)}function ud(i=0,t=0){let e=Cn();if(!e)return;let n=e.currentTime;Be(ti(n,Oh(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function bg(){let i=Cn();i&&Be(ti(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function Mg(i){let t=Cn();if(!t)return;let e=t.currentTime;Gn(ti(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function dd(i=880,t=.08){let e=Cn();if(!e)return;let n=e.currentTime;Gn(ti(n,{}),n,t,i,0,.12,"square",.002)}var Vh={};$g(Vh,{duck:()=>Ng,getNowPlaying:()=>sM,nextTrack:()=>iM,onUnlock:()=>Td,renderOffline:()=>aM,setMuffled:()=>ds,setRaidTime:()=>Md,setState:()=>oa,setTheme:()=>Sd,setVolume:()=>Gh,start:()=>zo,stop:()=>rM});var aa=i=>440*Math.pow(2,(i-69)/12),ra={hideout:{chords:.8,pad:.72,bass:.5,drums:.3,perc:.65,stab:.25,lead:.35},calm:{chords:.78,pad:.75,bass:.48,drums:.22,perc:.6,stab:.15,lead:0},alert:{chords:.72,pad:.8,bass:.78,drums:.62,perc:.78,stab:.55,lead:.35},combat:{chords:.7,pad:.88,bass:.98,drums:1,perc:.75,stab:.85,lead:.92},extract:{chords:.78,pad:.95,bass:1,drums:1,perc:.88,stab:.95,lead:1}};function Pg(i){return i<4?"intro":i<8?"groove":i<14?"climax":"breathe"}var Yb=[{name:"Pacific Slow Lane",bpm:94,swing:.019,chords:[[53,56,60,63,67],[53,56,62,67,70],[51,55,58,62,67],[48,52,55,58,63],[49,53,56,60,63],[48,51,55,58,62],[46,49,53,56,60],[48,52,55,58,63]],bass:[[29,0,0,41,0,0,29,0,0,0,36,0,29,0,34,0],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,36,39],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[25,0,0,37,0,0,25,0,0,0,32,0,25,0,29,32],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,39,43],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,31,29],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31]],lead:[[65,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[67,0,0,0,65,0,63,0,65,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,72,75,0,0,72,70,0,68,0],[67,0,0,0,63,0,65,0,0,0,0,0,0,0,0,0],[68,0,0,0,72,0,73,0,72,0,0,68,65,0,63,0],[67,0,0,70,72,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[63,0,0,67,70,0,0,72,70,0,67,0,65,0,0,0]]},{name:"Sunset Strip 1986",bpm:98,swing:.015,chords:[[48,51,55,58,62],[56,60,63,67,70],[51,55,58,62,67],[58,62,65,68,72],[53,56,60,63,67],[55,58,62,65,69],[56,60,63,67,70],[55,59,62,65,70]],bass:[[36,0,36,0,48,0,36,0,39,0,43,0,36,0,43,46],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,43],[27,0,27,0,39,0,27,0,31,0,34,0,27,0,34,39],[34,0,34,0,46,0,34,0,38,0,41,0,34,0,38,41],[29,0,29,0,41,0,29,0,32,0,36,0,29,0,36,39],[31,0,31,0,43,0,31,0,34,0,38,0,31,0,38,41],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,44],[31,0,31,0,43,0,31,0,35,0,38,0,31,0,34,35]],lead:[[67,0,0,70,72,0,0,74,72,0,70,0,67,0,63,0],[68,0,0,72,75,0,0,72,70,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,75,0,74,0,70,0,67,0],[65,0,0,70,72,0,70,0,67,0,0,0,0,0,0,0],[68,0,0,72,75,0,0,72,68,0,67,0,63,0,65,0],[67,0,0,70,74,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,72,0,75,0,79,0,75,0,72,0],[67,0,0,71,74,0,0,77,74,0,71,0,67,0,0,0]]},{name:"Rooftop Velvet Jazz",bpm:90,swing:.02,chords:[[55,58,62,65,69],[48,52,55,58,62],[53,57,60,64,67],[50,53,57,60,64],[51,55,58,62,67],[50,54,57,60,65],[55,58,62,65,69],[57,61,64,67,72]],bass:[[31,0,0,43,0,0,31,0,0,0,38,0,31,0,36,0],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[29,0,0,41,0,0,29,0,0,0,36,0,29,0,33,36],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,33],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,30],[31,0,0,43,0,0,31,0,0,0,38,0,31,0,34,38],[33,0,0,45,0,0,33,0,0,0,40,0,33,0,36,38]],lead:[[67,0,0,0,70,0,72,0,74,0,0,72,70,0,67,0],[69,0,0,0,67,0,65,0,67,0,0,0,0,0,0,0],[0,0,0,0,69,0,72,0,74,0,77,0,74,0,72,0],[69,0,0,0,65,0,67,0,69,0,0,0,0,0,0,0],[70,0,0,0,74,0,75,0,74,0,0,70,67,0,65,0],[69,0,0,72,74,0,0,72,69,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,72,0,74,0,70,0,67,0],[64,0,0,67,69,0,0,72,69,0,67,0,64,0,0,0]]}],Zb=[{name:"Obsidian Vault",bpm:112,swing:0,chords:[[50,53,57,60,64],[46,53,57,60,65],[43,50,53,58,62],[45,52,55,61,64],[50,53,57,60,67],[48,55,58,62,65],[46,53,57,60,65],[45,52,57,61,64]],bass:[[38,38,38,38,38,38,50,38,38,38,38,38,45,38,48,38],[34,34,34,34,34,34,46,34,34,34,34,34,41,34,46,34],[31,31,31,31,31,31,43,31,31,31,31,31,38,31,41,31],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,45],[38,38,38,38,38,38,50,38,38,38,45,38,50,38,48,38],[36,36,36,36,36,36,48,36,36,36,43,36,48,36,46,36],[34,34,34,34,34,34,46,34,34,34,41,34,46,34,45,34],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,49,45]],arp:[[62,65,69,72,74,72,69,65,62,65,69,76,74,72,69,65],[58,62,65,69,74,69,65,62,58,62,65,72,70,69,65,62],[55,58,62,67,70,67,62,58,55,58,62,69,67,65,62,58],[57,61,64,67,73,69,67,64,57,61,64,71,69,67,64,61],[62,65,69,74,77,74,69,65,62,65,69,79,77,74,69,65],[60,63,67,70,74,70,67,63,60,63,67,75,74,70,67,63],[58,62,65,69,74,69,65,62,58,62,65,74,72,69,65,62],[57,61,64,69,73,69,64,61,57,61,64,76,73,69,64,61]]},{name:"Neural Cascade",bpm:116,swing:0,chords:[[45,48,52,55,59],[41,48,52,55,60],[43,47,50,55,59],[40,44,47,50,55],[45,48,52,55,62],[43,47,50,55,59],[41,48,52,55,60],[40,44,47,52,56]],bass:[[33,33,33,33,33,33,45,33,33,33,40,33,45,33,43,33],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,40,29],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,41,31],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,40],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,33],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,45,31],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,43,29],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,47]],arp:[[57,60,64,67,71,67,64,60,57,60,64,72,71,67,64,60],[53,57,60,64,69,64,60,57,53,57,60,67,65,64,60,57],[55,59,62,67,71,67,62,59,55,59,62,69,67,62,59,55],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56],[57,60,64,69,74,69,64,60,57,60,64,76,74,69,64,60],[55,59,62,67,71,67,62,59,55,59,62,74,71,67,62,59],[53,57,60,64,69,64,60,57,53,57,60,72,69,64,60,57],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56]]}],zh=i=>i==="matrix"?Zb:Yb,Os=(i,t)=>{let e=zh(i);return e[t%e.length]};function Kb(i,t=1.1){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),a=0;for(let o=0;o<e;o++)a=a*.65+(Math.random()*2-1)*.35,r[o]=a*Math.pow(1-o/e,3)*.55}return n}function Ig(i){let t=i.createBuffer(1,i.sampleRate*1.2,i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}function Jb(){let t=new Float32Array(256),e=Math.tanh(1.45);for(let n=0;n<256;n++){let s=n*2/255-1;t[n]=Math.tanh(s*1.45)/e}return t}function Lg(i,t,e,n=.6){let s=i.createDynamicsCompressor();s.threshold.value=-15,s.knee.value=12,s.ratio.value=4,s.attack.value=.004,s.release.value=.22;let r=i.createWaveShaper();r.curve=Jb(),r.oversample="none";let a=i.createBiquadFilter();a.type="peaking",a.frequency.value=2200,a.Q.value=.9,a.gain.value=-4;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=18e3,o.Q.value=.6;let l=i.createGain();l.gain.value=1;let c=i.createGain();c.gain.value=.27*n,c.connect(r),r.connect(l),l.connect(a),a.connect(o),o.connect(s),s.connect(i.destination);let u=i.createConvolver();u.buffer=Kb(i,1.1);let h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=4e3;let f=i.createGain();f.gain.value=1,f.connect(u),u.connect(h),h.connect(l);let p=i.createDelay(1.5),d=i.createDelay(1.5),x=.75*60/e;p.delayTime.value=x,d.delayTime.value=x*.666;let g=i.createGain(),m=i.createGain();g.gain.value=.3,m.gain.value=.26;let y=i.createBiquadFilter();y.type="lowpass",y.frequency.value=2e3;let _=i.createGain();_.gain.value=.24;let v=i.createGain();v.gain.value=1,v.connect(p),v.connect(d),p.connect(g),g.connect(y),y.connect(d),d.connect(m),m.connect(p),p.connect(_),d.connect(_),_.connect(l);let T=()=>{let Q=i.createGain();return Q.gain.value=0,Q.connect(c),Q},M=T(),b=T(),S=T(),C=T(),R=T(),I=T(),N=T(),O=i.createBiquadFilter();O.type="lowpass",O.frequency.value=2300,O.Q.value=.5;let D=i.createGain();D.gain.value=1;let G=i.createGain();G.gain.value=.36,D.connect(O),O.connect(M),O.connect(G),G.connect(f);let J=i.createGain();J.gain.value=.48,b.connect(J),J.connect(f);let A=i.createGain();A.gain.value=.16,C.connect(A),A.connect(f);let W=i.createGain();W.gain.value=.22,I.connect(W),W.connect(f);let F=i.createGain();F.gain.value=.34,N.connect(F),F.connect(f);let q=i.createGain();return q.gain.value=.32,N.connect(q),q.connect(v),{ctx:i,noiseBuf:t,master:c,duckGain:l,muffle:o,reverbSend:f,delaySend:v,delayL:p,delayR:d,chordsIn:D,layers:{chords:M,pad:b,bass:S,drums:C,perc:R,stab:I,lead:N},prevLeadFreq:0}}function pd(i,t,e,n){let s=i.ctx,r=i.chordsIn;e.forEach((a,o)=>{let l=t+o*.016,c=aa(a),u=s.createOscillator();u.type="sine",u.frequency.setValueAtTime(c,l);let h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(c*3,l);let f=s.createGain();f.gain.setValueAtTime(c*1.35,l),f.gain.exponentialRampToValueAtTime(c*.04,l+.14),h.connect(f),f.connect(u.frequency);let p=s.createGain();p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(.105/Math.sqrt(e.length),l+.014),p.gain.exponentialRampToValueAtTime(.032/Math.sqrt(e.length),l+n*.45),p.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(p),p.connect(r),u.start(l),h.start(l),u.stop(l+n+.04),h.stop(l+n+.04)})}function Sg(i,t,e,n,s=1){let r=i.ctx,a=r.createBiquadFilter();a.type="lowpass",a.Q.value=.7,a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(980*s,t+n*.35),a.frequency.exponentialRampToValueAtTime(520,t+n),a.connect(i.layers.pad),e.slice(0,4).forEach((o,l)=>{let c=aa(o),u=r.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(c,t),u.detune.value=l%2===0?-7:7;let h=r.createOscillator();h.type="triangle",h.frequency.setValueAtTime(c*.5,t);let f=r.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.038,t+Math.min(.45,n*.25)),f.gain.exponentialRampToValueAtTime(.026,t+n*.75),f.gain.exponentialRampToValueAtTime(1e-4,t+n);let p=r.createGain();p.gain.value=.45,u.connect(f),h.connect(p),p.connect(f),f.connect(a),u.start(t),h.start(t),u.stop(t+n+.06),h.stop(t+n+.06)})}function Qb(i,t,e){let n=i.ctx,s=n.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(1650,t),s.frequency.exponentialRampToValueAtTime(520,t+.085);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.09,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.11),s.connect(r),r.connect(i.layers.stab),e.slice(1,4).forEach(a=>{let o=n.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(aa(a+12),t),o.connect(s),o.start(t),o.stop(t+.13)})}function md(i,t,e,n,s=!1){let r=i.ctx,a=aa(e),o=r.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(a,t);let l=r.createOscillator();l.type="sine",l.frequency.setValueAtTime(a,t);let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=s?1.2:2.5,c.frequency.setValueAtTime(130,t),c.frequency.exponentialRampToValueAtTime(s?380:880,t+.025),c.frequency.exponentialRampToValueAtTime(190,t+Math.min(n,.28));let u=r.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(s?.22:.28,t+.01),u.gain.exponentialRampToValueAtTime(.16,t+n*.5),u.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(c),c.connect(u),l.connect(u),u.connect(i.layers.bass),o.start(t),l.start(t),o.stop(t+n+.03),l.stop(t+n+.03)}function jb(i,t,e,n){let s=i.ctx,r=aa(e),a=i.prevLeadFreq||r;i.prevLeadFreq=r;let o=s.createOscillator();o.type="triangle";let l=s.createOscillator();l.type="sine",o.frequency.setValueAtTime(a,t),o.frequency.exponentialRampToValueAtTime(r,t+.075),l.frequency.setValueAtTime(a,t),l.frequency.exponentialRampToValueAtTime(r,t+.075);let c=s.createOscillator();c.frequency.value=5.2;let u=s.createGain();u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(2.6,t+.16),c.connect(u),u.connect(o.frequency),u.connect(l.frequency);let h=s.createGain();h.gain.value=.65;let f=s.createBiquadFilter();f.type="lowpass",f.frequency.value=1950;let p=s.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(.15,t+.035),p.gain.exponentialRampToValueAtTime(.1,t+n*.65),p.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(f),l.connect(h),h.connect(f),f.connect(p),p.connect(i.layers.lead),o.start(t),l.start(t),c.start(t),o.stop(t+n+.05),l.stop(t+n+.05),c.stop(t+n+.05)}function gd(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(125,t),s.frequency.exponentialRampToValueAtTime(44,t+.07);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.45*e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.28),s.connect(r),r.connect(i.layers.drums),s.start(t),s.stop(t+.3)}function Tg(i,t,e=1){let n=i.ctx,s=i.layers.drums,r=n.createOscillator();r.type="triangle",r.frequency.setValueAtTime(195,t),r.frequency.exponentialRampToValueAtTime(110,t+.07);let a=n.createGain();a.gain.setValueAtTime(.18*e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(a),a.connect(s),r.start(t),r.stop(t+.13);let o=n.createBufferSource();o.buffer=i.noiseBuf;let l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1850,l.Q.value=.85;let c=n.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.24*e,t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+.14),o.connect(l),l.connect(c),c.connect(s),o.start(t,Math.random()*.4,.16)}function wg(i,t,e=!1,n=1){let s=i.ctx,r=s.createBufferSource();r.buffer=i.noiseBuf;let a=s.createBiquadFilter();a.type="highpass",a.frequency.value=7800;let o=e?.18:.042,l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime((e?.075:.058)*n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+o),r.connect(a),a.connect(l),l.connect(i.layers.perc),r.start(t,Math.random()*.5,o+.02)}function Eg(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(840,t),s.frequency.exponentialRampToValueAtTime(410,t+.025);let r=n.createGain();r.gain.setValueAtTime(.1*e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.045);let a=n.createGain();a.gain.value=.22,s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),s.start(t),s.stop(t+.06)}function Ag(i,t,e,n=.85){let s=i.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*1.35,t),r.frequency.exponentialRampToValueAtTime(e,t+.12);let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.28*n,t+.005),a.gain.exponentialRampToValueAtTime(1e-4,t+.2),r.connect(a),a.connect(i.layers.drums),r.start(t),r.stop(t+.22)}function Rg(i,t){let e=i.ctx,n=e.createBufferSource();n.buffer=i.noiseBuf;let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=5200;let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.11,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.95);let a=e.createGain();a.gain.value=.45,n.connect(s),s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),n.start(t,Math.random()*.2,1)}function Cg(i,t,e){let n=i.ctx,s=n.createBufferSource();s.buffer=i.noiseBuf;let r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(350,t),r.frequency.exponentialRampToValueAtTime(3600,t+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.08,t+e*.9),a.gain.exponentialRampToValueAtTime(1e-4,t+e+.04),s.connect(r),r.connect(a),a.connect(i.layers.perc),s.start(t,Math.random()*.2,e+.08)}function tM(i,t,e,n){let s=i.ctx,r=aa(e),a=s.createOscillator();a.type="triangle",a.frequency.setValueAtTime(r,t);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(850,t+n);let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.1,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o),o.connect(l),l.connect(i.layers.lead),a.start(t),a.stop(t+n+.03)}function Dg(i,t,e,n,s,r,a=0){let o=v=>r[v]>=.02||i.layers[v].gain.value>=.02,l=n>>4&15,c=l&7,u=n&15,h=Pg(l),f=60/e.bpm/4,p=h==="climax"||r.lead>=.6,d=h==="groove"||p||r.drums>=.5||a>=25,x=l===7||l===15;if(t==="matrix"){u===0&&o("pad")&&Sg(i,s,e.chords[c],f*16.5,p?1.15:.8);let v=e.bass[c][u];v&&o("bass")&&(h!=="breathe"||u%4===0)&&md(i,s,v,f*.85,h==="intro");let T=e.arp[c][u];T&&o("lead")&&d&&(u%2===0||u===7||u===15)&&tM(i,s,T,f*1.4),o("drums")&&h!=="breathe"&&(x&&u>=8?u%2===0&&Ag(i,s,150-(u-8)*9,.85):((u===0||u===6||u===8||u===14)&&gd(i,s,u===0?1:.8),(u===4||u===12)&&Tg(i,s,.9))),x&&u===8&&o("perc")&&Cg(i,s,f*8),l===8&&u===0&&o("perc")&&Rg(i,s),u%2===0&&o("perc")&&wg(i,s,u===10,u%4===0?.9:.55);return}let g=u%2===1?e.swing:0,m=s+g;u===0&&o("pad")&&Sg(i,m,e.chords[c],f*16.5,p?1.15:.82),o("chords")&&(u===0?pd(i,m,e.chords[c],f*6.2):u===6&&h!=="breathe"?pd(i,m,e.chords[c],f*5.6):u===12&&(d||h==="intro")&&pd(i,m,e.chords[c],f*3.8)),o("stab")&&d&&h!=="breathe"&&!x&&(u===6||u===14)&&Qb(i,m,e.chords[c]);let y=e.bass[c][u];y&&o("bass")&&(h==="intro"||h==="breathe"?(u===0||u===10)&&md(i,m,y,f*4.5,!0):md(i,m,y,f*(u===0||u===6?2.2:1.4),!1));let _=e.lead[c][u];_&&o("lead")&&p&&h!=="breathe"&&jb(i,m,_,f*(u===0||u===8?3.2:1.9)),o("drums")&&h!=="breathe"&&(x&&u>=8?(u===8||u===10||u===12||u===14||u===15)&&Ag(i,m,155-(u-8)*10,.85):d?((u===0||u===3||u===10)&&gd(i,m,u===0?1:.78),(u===4||u===12)&&Tg(i,m,.92)):(u===0||u===10)&&gd(i,m,.65)),o("perc")&&(l===8&&u===0&&Rg(i,m),x&&u===8&&Cg(i,m,f*8),u===4||u===12?Eg(i,m,d?.75:.55):(u===7||u===15)&&d&&Eg(i,m,.42),u%2===0&&h!=="breathe"&&wg(i,m,u===14&&p,u%4===0?.9:.52))}var Ee=null,Bo=null,wn="solstice",us="hideout",ei=0,xd=0,hs=0,qi=0,yd=.6,Bh=!1,vd=!1;function Hh(i,t){let e=45/t.bpm;i.delayL.delayTime.value=e,i.delayR.delayTime.value=e*.666}function _d(i,t,e=!1){let n=ra[t]||ra.calm,s=i.ctx.currentTime;for(let r of Object.keys(i.layers)){let a=i.layers[r].gain;e?a.setValueAtTime(n[r],s):a.setTargetAtTime(n[r],s,.65)}}function bd(i){let t=i.ctx.currentTime;i.muffle.frequency.setTargetAtTime(Bh?680:18e3,t,.08),i.master.gain.setTargetAtTime(.27*yd*(Bh?.62:1),t,.08)}function eM(){let i=dg();return i?((!Ee||Ee.ctx!==i)&&(Ee=Lg(i,fg()||Ig(i),Os(wn,ei).bpm,yd),_d(Ee,us,!0),bd(Ee)),Ee):null}function nM(){if(!Ee||Ee.ctx.state!=="running")return;let i=Ee.ctx.currentTime;hs<i-.05&&(hs=i+.05);let t=ra[us]||ra.calm;for(;hs<i+.32;){let e=Os(wn,ei),n=60/e.bpm/4;Dg(Ee,wn,e,qi,hs,t,xd),hs+=n,qi=qi+1&255,qi===0&&(ei=(ei+1)%zh(wn).length,Ee.prevLeadFreq=0,Hh(Ee,Os(wn,ei)))}}function Ng(i=.45,t=.08,e=.38){if(!Ee||Ee.ctx.state!=="running")return;let n=Ee.ctx.currentTime,s=Ee.duckGain.gain;s.cancelScheduledValues(n),s.setTargetAtTime(i,n,.015),s.setTargetAtTime(1,n+t,e*.35)}function Md(i){xd=i||0}function zo(i=wn,t=us){let e=i!==wn;wn=i,us=t,vd=!0,xd=0,e&&(ei=0,qi=0),ug(Ng);let n=eM();n&&(Hh(n,Os(wn,ei)),_d(n,us,!1),Bo?e&&(n.prevLeadFreq=0,hs=n.ctx.currentTime+.05):(hs=n.ctx.currentTime+.05,qi=0,Bo=setInterval(nM,50)))}function Sd(i){i!==wn&&(wn=i,ei=0,qi=0,Ee&&(Hh(Ee,Os(wn,ei)),Ee.prevLeadFreq=0,hs=Ee.ctx.currentTime+.05))}function iM(){ei=(ei+1)%zh(wn).length,qi=0,Ee&&(Hh(Ee,Os(wn,ei)),Ee.prevLeadFreq=0,hs=Ee.ctx.currentTime+.05)}function sM(){return{theme:wn,state:us,trackIdx:ei,track:Os(wn,ei).name,total:zh(wn).length,bar:qi>>4&15,section:Pg(qi>>4&15)}}function oa(i){i!==us&&(us=i,Ee&&_d(Ee,i,!1))}function ds(i){!!i!==Bh&&(Bh=!!i,Ee&&bd(Ee))}function Gh(i){yd=i,Ee&&bd(Ee)}function rM(){vd=!1,Bo&&(clearInterval(Bo),Bo=null),Ee&&Ee.master.gain.setTargetAtTime(1e-4,Ee.ctx.currentTime,.15)}function Td(){vd&&zo(wn,us)}async function aM(i="solstice",t=["combat"],e=8,n=0,s=4){let r=Os(i,n),a=60/r.bpm/4,l=t.length*e*16*a+.8,c=44100,u=new OfflineAudioContext(2,Math.ceil(l*c),c),h=Lg(u,Ig(u),r.bpm,.85),f=(s&15)*16,p=.05;for(let d=0;d<t.length;d++){let x=ra[t[d]]||ra.combat;for(let g of Object.keys(h.layers))d===0?h.layers[g].gain.setValueAtTime(x[g],0):h.layers[g].gain.setTargetAtTime(x[g],p,.45);for(let g=0;g<e;g++)for(let m=0;m<16;m++)Dg(h,i,r,f&255,p,x,30),p+=a,f++}return u.startRendering()}var Fg=1.62,oM=1.08,lM=.34,Wh=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=Ps[e]||Ps.solstice;this.seed=Math.random()*1e9|0,this.map=th(this.seed,e),this.objs=yh(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(Uo(t.settings).lights),this.camera=new en(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new Ah(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new ko(this.scene,360,!1),this.glow=new ko(this.scene,220,!0),this.decals=new Ph(this.scene),this.shells=new Ih(this.scene,this.map,(l,c)=>{let u=this.rel(c.x,c.z);pg(l,u.dist,u.pan)}),this.mLight=new ns(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:Fg},this.timeLeft=im,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.lo.primary?"primary":"sidearm",this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.combatHoldT=0,this.musicState="calm",this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:mo[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),a=n.enemies||11;for(let l=0;l<a&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],u=_o(this.map,(c.x+.5)*2,(c.y+.5)*2),h=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";u&&(u.type==="vault"||u.type==="security"||u.type==="suite"||u.type==="dome"||u.type==="server")&&Math.random()<.72&&(h="elite"),this.enemies.push(new Fh(this,h,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let o=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${o}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=vh(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Qt[t.key].name}grids(){let t=[this.lo.pockets],e=Rn(this.lo.backpack);return e&&t.push(e),t}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:$n[Qt[t.key].weapon],slot:this.active}:null}reserve(){let t=this.curWeapon();return t?jc(this.grids(),t.W.caliber):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=Ni(e);return t}zoneName(){let t=_o(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let a=Math.hypot(r.x-t,r.z-e);a>=n||(vo(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&a<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Qt[t.item.key].weapon:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&sa("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.lo.primary?"primary":"sidearm"),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),hd())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let a=this.recAcc*Math.min(1,t*jp);this.recAcc-=a,n.pitch-=a}for(let a of this.enemies)a.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t),Md(this.elapsed),this.combatHoldT>0&&(this.combatHoldT=Math.max(0,this.combatHoldT-t));let r="calm";this.extractT>0?r="extract":this.elapsed-this.lastShot<4.5||this.combatHoldT>0||this.enemies.some(a=>!a.dead&&a.state==="engage")?r="combat":this.enemies.some(a=>!a.dead&&(a.state==="investigate"||a.aware>.2))&&(r="alert"),r!==this.musicState&&(this.musicState=r,oa(r))}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=be.dx*n,e.pitch-=be.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),be.dy>0&&(this.recAcc=Math.max(0,this.recAcc-be.dy*n)),this.mdx=be.dx,this.mdy=be.dy,(Qn.has("KeyC")||Qn.has("ControlLeft"))&&(e.crouch=!e.crouch),Qn.has("Digit1")&&this.switchTo("primary"),Qn.has("Digit2")&&this.switchTo("sidearm"),Qn.has("KeyR")&&this.startReload(),Qn.has("Digit4")&&this.startHeal();let s=0,r=0;ci.has("KeyW")&&(r-=1),ci.has("KeyS")&&(r+=1),ci.has("KeyA")&&(s-=1),ci.has("KeyD")&&(s+=1);let a=Math.hypot(s,r);e.moving=a>0;let l=(ci.has("ShiftLeft")||ci.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),a){s/=a,r/=a;let h=Math.sin(e.yaw),f=Math.cos(e.yaw),p=s*f+r*h,d=-s*h+r*f;Oo(this.map,e,p*c*t,d*c*t,lM);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(ud(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?oM:Fg)-e.eye)*Math.min(1,t*10),this.ads=be.right&&!e.sprinting&&this.reloadT<=0;let u=this.curWeapon();u&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(u.W.auto?be.down:be.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),u.item.mag>0?this.fire(u):be.pressed&&(hd(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Qn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}startReload(){let t=this.curWeapon();if(!(!t||this.reloadT>0)&&!(t.item.mag>=t.W.mag)){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=t.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?t.W.reloadEmpty:t.W.reload,this.relPrev=0,yg()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,a)=>{n<r&&e>=r&&sa(a)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=om(this.grids(),t.W.caliber,t.W.mag-t.item.mag);t.item.mag+=e,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,ld(n.sound),this.noise(e.x,e.z,30,!0),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=Qp,a=r.v.length,o=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<a?r.v[s]:r.v[a-1])*(.93+Math.random()*.14),l=s<a?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=o,e.yaw-=o*l,this.recAcc+=o*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let u=new L;c.getWorldPosition(u);let h=this.spreadNow(),f=null;for(let p=0;p<n.pellets;p++){let d=new L((Math.random()-.5)*2*h,(Math.random()-.5)*2*h,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(u,d,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),m=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z);this.dmgDealt+=m.dmg,this.hits++,(p===0||Math.random()<.3)&&(vg(x.head),cd("flesh")),this.blood(x.point,d,x.head),x.enemy.stagger=x.head?po.head:po.body,m.killed?(f="kill",this.onKill(x.enemy,x.head,t)):f!=="kill"&&(f=x.head?"head":"body")}else this.impactFx(x.point,x.normal,p===0||Math.random()<.35);p===0&&this.tracer(u.clone().add(new L(0,-.06,0)),x.point,16767392)}f&&this.hud.hitmark(f)}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);r>1e-4&&(s=Math.min(s,Nu(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0?s=Math.min(s,t.y/-e.y):e.y>0&&(s=Math.min(s,(3.4-t.y)/e.y));let a=null,o=!1;for(let u of this.enemies){if(u.dead)continue;let h=.3*u.m.ck,f=id(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.3,0,u.z-.3,u.x+.3,1.58-h,u.z+.3),p=id(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.17,1.58-h,u.z-.17,u.x+.17,1.98-h,u.z+.17);p>=0&&p<s&&(s=p,a=u,o=!0),f>=0&&f<s&&(s=f,a=u,o=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new L(0,1,0);else if(l.y>3.4-.02)c=new L(0,-1,0);else{let u=l.x/2-Math.round(l.x/2),h=l.z/2-Math.round(l.z/2);c=Math.abs(u)<Math.abs(h)?new L(-Math.sign(e.x),0,0):new L(0,0,-Math.sign(e.z))}return{t:s,enemy:a,head:o,point:l,normal:c}}onKill(t,e,n){gg(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Qt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;ld(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let a=new L(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),o=new L(s.x,s.eye-.3,s.z);if(e||(o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.4)*1.2,o.z+=(Math.random()-.5)*2.4),this.tracer(a,o,16746581),this.flashAt(a,.5),!e&&n>4&&Math.random()<.55&&mg(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let l=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),c=Math.random()<.1;c&&(l*=1.8);let u=this.lo.armor;if(u&&!c&&u.dur>0){let h=Qt[u.key].armor,f=l*h.cut*Math.min(1,.4+u.dur/h.dur);l-=f,u.dur=Math.max(0,u.dur-f*.4)}s.hp-=l,_g(),this.cancelHeal(),this.combatHoldT=5,this.shake=Math.min(1.2,this.shake+l/30),l>28&&xg(Math.min(1,l/50)),this.hud.damageFrom(t.x,t.z,l),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&ud(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let o=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-o+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&vo(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let a of this.interactables()){let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>2.5)continue;let u=Math.abs((Math.atan2(o,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(u>.95&&c>1.2)continue;let h=c+u*1.5;h<s&&(s=h,n=a.c)}if(this.focus=n,n&&!e.dead){let a=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${a} <b>${n.name}</b>`),t&&Qn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Qn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=cm(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,bg(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(a=>a.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:mo[e.kind].search)*(.55+Qt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,Mg(Qt[n.item.key].rarity),Qt[n.item.key].rarity>=3&&this.hud.banner(`<span>${ss[Qt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${ss[Qt[n.item.key].rarity].color}">${Qt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:Vi(8,6),opened:!0};let s=new Zt(new cn(.5,.2,.4),new Ya({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return Ue(n.grid,t)||(n.grid.w+=2,Ue(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Qt[s.item.key];if(r.type!=="med")continue;let a=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||a>e.s)&&(e={s:a,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Qt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Qt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Qt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),hi(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),dd(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let a=Math.ceil(s-this.extractT);a!==r&&dd(a<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let a=new Zt(new cn(.018,.018,Math.min(r,6)),new Ie({color:n,transparent:!0,opacity:.9,blending:oi,depthWrite:!1}));a.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),a.lookAt(e),a.position.copy(t.clone().lerp(e,.55)),this.scene.add(a),this.effects.push({m:a,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new L),r=new L(0,0,-1).applyQuaternion(n),a=new L(1,0,0).applyQuaternion(n),o=new L(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,u=s.clone().addScaledVector(r,c).addScaledVector(a,.1*l).addScaledVector(o,-.07-.04*l);this.flashAt(u,1);let h=t.pellets>1?6:3;for(let p=0;p<h;p++)this.puffs.emit(u,r.clone().multiplyScalar(.4+Math.random()*.9).add(new L((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let f=()=>{let p=s.clone().addScaledVector(r,.3).addScaledVector(a,.08+.05*l).addScaledVector(o,-.06),d=a.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(o,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,p,d)};t.caliber==="12g"?(this.later(.12,()=>sa("pumpBack")),this.later(.2,f),this.later(.33,()=>sa("pumpFwd"))):f()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new L(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);cd("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new L(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){Lm(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,u=this.elapsed*38;n.rotation.x+=Math.sin(u)*c,n.rotation.y+=Math.sin(u*1.3+1)*c,n.rotation.z=Math.sin(u*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),a=r?r.W.zoom:1,o=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(a-1)*o);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var cM=new Ci(-1,1,1,-1,0,1),wd=class extends qe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},hM=new wd,Xh=class{constructor(t){this._mesh=new Zt(hM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var la={bloom:.48,threshold:.78,warm:.55,vignette:.38},uM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ed=`
vec3 safeRGB(vec3 x) {
  return vec3(
    (x.r >= 0.0 && x.r <= 65000.0) ? min(x.r, 16.0) : 0.0,
    (x.g >= 0.0 && x.g <= 65000.0) ? min(x.g, 16.0) : 0.0,
    (x.b >= 0.0 && x.b <= 65000.0) ? min(x.b, 16.0) : 0.0
  );
}`,dM=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
${Ed}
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
}`,fM=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
${Ed}
void main() {
  vec3 c = safeRGB(texture2D(tSrc, vUv).rgb) * 0.227027;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 1.384615).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 1.384615).rgb)) * 0.316216;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 3.230769).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 3.230769).rgb)) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,pM=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${Ed}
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
}`,mM=`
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
}`,gM=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,Ho=(i,t)=>new un({vertexShader:uM,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),qh=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),a=Math.max(1,s*.25|0);this.sceneRT=new Ze(n,s,{type:rn,samples:0}),this.sceneRT.depthTexture=new Ri(n,s),this.aoRT=new Ze(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=Ho(mM,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new Kt},uRes:{value:new ut(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=Ho(gM,{tAO:{value:this.aoRT.texture},uT:{value:new ut(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:rc,blendSrc:ac,blendDst:oc}),this.bloomA=new Ze(r,a,{type:rn,depthBuffer:!1}),this.bloomB=new Ze(r,a,{type:rn,depthBuffer:!1}),this.brightMat=Ho(dM,{tSrc:{value:null},uTexel:{value:new ut(1/n,1/s)},uThresh:{value:la.threshold}}),this.blurMat=Ho(fM,{tSrc:{value:null},uDir:{value:new ut}}),this.finalMat=Ho(pM,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:la.bloom},uWarm:{value:la.warm},uVig:{value:la.vignette},uSh:{value:new L(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new L},uHi:{value:new L(1.08,1,.86)}}),this.quad=new Xh(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=.74):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=la.threshold)}setQuality(t){let e=t.ssao?0:t.samples;this.sceneRT.samples!==e&&(this.sceneRT.samples=e,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?la.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),a=Math.max(1,s*.25|0),o=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(a,o),this.bloomB.setSize(a,o),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let a=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=a}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var Rd=document.getElementById("c"),Vn=new Kc({canvas:Rd,antialias:!0,powerPreference:"high-performance"});Vn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));Vn.toneMapping=eo;Vn.toneMappingExposure=1.05;Vn.outputColorSpace=tn;Vn.shadowMap.enabled=!0;Vn.shadowMap.type=sc;Vn.shadowMap.autoUpdate=!1;Xm(Vn);var ha=new qh(Vn),Og="gh-extract-settings",Mi={sens:1,vol:.6};try{Object.assign(Mi,JSON.parse(localStorage.getItem(Og)||"{}"))}catch{}var Lt={renderer:Vn,post:ha,settings:Mi,profile:dm(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){Wo(),Lt.raid&&Lt.raid.setLights(Uo(Mi).lights)},saveSettings(){od(Mi.vol),Gh(Mi.vol);try{localStorage.setItem(Og,JSON.stringify(Mi))}catch{}}};od(Mi.vol);Gh(Mi.vol);Lt.hud=new wh(document.getElementById("hud"));Lt.screens=new Eh(Lt);Kp(Rd);function Bg(){let i=th(20261213),t=yh(i,Vn);vh(t.scene,t.anchors,6).update(92/2,92/2);let e=new en(55,innerWidth/innerHeight,.1,200);Lt.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},Wo()}function Wo(){let i=Uo(Mi);Vn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),ha.setQuality(i),Vn.setSize(innerWidth,innerHeight,!1),ha.setSize(innerWidth,innerHeight);let t=Vn.getPixelRatio();for(let e of[Lt.raid?.objs.refl,Lt.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[Lt.raid?.camera,Lt.raid?.vmCam,Lt.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",Wo);var ca=document.getElementById("loading");Lt.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Lt.menu||Bg(),Lt.screens.tab=Lt.screens.tab||"stash",Lt.screens.show("hideout"),Sd(Lt.selectedMap||"solstice"),oa("hideout"),ds(!1)};Lt.startRaid=()=>{ad(),zo(Lt.selectedMap,"calm"),ds(!1),Is(Lt.profile),Lt.screens.hide(),ca.classList.remove("hidden"),ca.style.opacity=1,document.getElementById("ltxt").textContent=Lt.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{ha.setTheme(Lt.selectedMap),Lt.raid=new Wh(Lt,Lt.selectedMap),Wo(),ca.style.opacity=0,setTimeout(()=>ca.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Lt.screens.mode=null,Cu(),Vo=0},60)};Lt.openLoot=i=>{!Lt.raid||Lt.raid.ended||(Lt.raid.loot=i,Lt.screens.show("loot",i),ds(!0),Pu())};Lt.closeLoot=()=>{Lt.raid&&(Lt.raid.closeLoot(),Lt.screens.hide(),ds(!1),Cd())};Lt.refreshLoot=()=>{Lt.screens.mode==="loot"&&Lt.screens.refresh()};Lt.lootProgress=i=>{Lt.screens.mode==="loot"&&Lt.screens.lootProgress(i)};Lt.resume=()=>{Lt.screens.hide(),ds(!1),Cd()};var xr=document.createElement("div");xr.id="click-hint";xr.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";xr.className="hidden";document.body.appendChild(xr);var Xo=!1;function Cd(){Vo=-.6,Cu().then(i=>{!i&&Lt.raid&&!Lt.screens.mode&&(Xo=!0,xr.classList.remove("hidden"))})}Rd.addEventListener("mousedown",()=>{Xo&&Lt.raid&&!Lt.screens.mode&&Cd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(Xo=!1,xr.classList.add("hidden"))});Lt.endRaid=i=>{Xo=!1,xr.classList.add("hidden");let t=Lt.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[e.pockets,Rn(e.backpack),e.secure].filter(Boolean);i.items=[];for(let r of s)for(let a of r.items)a.item.key&&!a.item.hidden&&i.items.push(a.item.key);if(i.items.sort((r,a)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,Rn(e.backpack),e.secure].filter(Boolean))for(let a of[...r.items])Qt[a.item.key].type==="loot"&&(delete a.item.hidden,Ue(t.stash,a.item)&&(hi(r,a.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Di(o),0)+Ni(e.pockets)+(Rn(e.backpack)?Ni(Rn(e.backpack)):0),i.saved=Ni(e.secure),i.items=e.secure.items.map(a=>a.item.key);let r=e.secure;t.loadout=Lu(),t.loadout.secure=r}for(let r of[t.loadout.pockets,Rn(t.loadout.backpack),t.loadout.secure].filter(Boolean))for(let a of r.items)delete a.item.hidden;Is(t),Pu(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Lt.screens.show("result",i),oa("hideout"),ds(i.result!=="extract"),Lt.raid&&(Lt.raid.dispose(),Lt.raid=null)},i.result==="dead"?1400:300)};Zp(i=>{Lt.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Lt.closeLoot())});var $h=performance.now(),Vo=0,Ug=!1,Pd=document.createElement("div");Pd.id="fps";document.body.appendChild(Pd);var Ad=0,Yh=0,Zh=0;function zg(i){requestAnimationFrame(zg);let t=Math.min(.05,(i-$h)/1e3);Ad++,Yh+=i-$h,Zh=Math.max(Zh,i-$h),$h=i,Yh>500&&(Pd.textContent=Mi.fps?`${Math.round(Ad*1e3/Yh)} FPS \xB7 \u6700\u6162 ${Zh.toFixed(0)} ms`:"",Ad=Yh=Zh=0);let e=Lt.raid;if(e&&!e.ended){let n=Lt.screens.mode;!be.locked&&!n&&!Xo?(Vo+=t,Vo>.3&&Lt.screens.show("pause")):be.locked&&(Vo=0);let s=Lt.screens.mode==="pause"||!be.locked&&!Lt.screens.mode,r=s||Lt.screens.mode==="loot";r!==Ug&&(Ug=r,ds(r)),s||e.update(t,be.locked&&!Lt.screens.mode),ha.render(e,Mi.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),ha.render(e,Mi.post!==!1);else if(Lt.menu){let n=Lt.menu;n.t+=t*.04;let s=92/2,r=92/2,a=92*.18;n.cam.position.set(s+Math.cos(n.t)*a,2.2,r+Math.sin(n.t)*a),n.cam.lookAt(s+Math.cos(n.t+1.2)*a*1.6,1.6,r+Math.sin(n.t+1.2)*a*1.6),n.cam.updateMatrixWorld(),n.refl.render(Vn,n.scene,n.cam),Vn.render(n.scene,n.cam)}Jp()}var kg=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=kg[Math.floor(Math.random()*kg.length)];var Go=0,xM=document.querySelector("#lbar b"),yM=document.getElementById("lpct"),vM=setInterval(()=>{Go=Math.min(100,Go+9+Math.random()*14),xM.style.transform=`scaleX(${Go/100})`,yM.textContent=Math.round(Go)+"%",Go>=100&&(clearInterval(vM),_M())},70);function _M(){Wo(),Bg(),ca.style.opacity=0,setTimeout(()=>ca.classList.add("hidden"),350),Lt.toHideout(),addEventListener("pointerdown",()=>{ad(),Td(),zo(Lt.selectedMap||"solstice","hideout")},{once:!0})}requestAnimationFrame(zg);window.__app=Lt;Lt.input={mouse:be,keys:ci,pressed:Qn};Lt.music=Vh;})();
