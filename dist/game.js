(()=>{var _1=Object.defineProperty;var b1=(i,t)=>{for(var e in t)_1(i,e,{get:t[e],enumerable:!0})};var Yf=0,eu=1,Zf=2;var ho=1,mc=2,ta=3,Ls=0,Sn=1,wn=2,cr=0,Ds=1,ci=2,nu=3,iu=4,gc=5;var hr=100,Kf=101,Jf=102,jf=103,Qf=104,xc=200,tp=201,yc=202,ep=203,su=204,ru=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,Dl=0,Nl=1,kl=2,zr=3,Fl=4,Ul=5,Ol=6,Bl=7,uo=0,up=1,dp=2,Xi=0,au=1,ou=2,lu=3,fo=4,cu=5,hu=6,uu=7,G0="attached",fp="detached",du=300,ur=301,dr=302,vc=303,_c=304,Es=1e3,Nn=1001,zl=1002,bn=1003,pp=1004;var po=1005;var Mn=1006,bc=1007;var vi=1008;var on=1009,fu=1010,pu=1011,ea=1012,Mc=1013,Fi=1014,hi=1015,_i=1016,Sc=1017,wc=1018,fr=1020,mu=35902,gu=35899,xu=1021,yu=1022,jn=1023,os=1026,cs=1027,Tc=1028,Ec=1029,Ns=1030,Ac=1031;var Rc=1033,mo=33776,go=33777,xo=33778,yo=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,kc=37496,Fc=37488,Uc=37489,vo=37490,Oc=37491,Bc=37808,zc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,$c=37816,Yc=37817,Zc=37818,Kc=37819,Jc=37820,jc=37821,Qc=36492,th=36494,eh=36495,nh=36283,ih=36284,_o=36285,sh=36286;var Na=2300,Hl=2301,Il=2302,V0=2303,W0=2400,X0=2401,q0=2402;var mp=3200;var bo=0,gp=1,Ui="",tn="srgb",ka="srgb-linear",Fa="linear",ke="srgb";var Ll=7680;var xp=519,yp=512,vp=513,_p=514,vu=515,bp=516,Mp=517,_u=518,bu=519,Sp=35044;var Mu="300 es",gi=2e3,Hr=2001;function M1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function S1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=Ua("canvas");return i.style.display="block",i}var hf={},Gr=null;function Su(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Tp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Tp(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Tp(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ia(...i){let t=i.join(" ");t in hf||(hf[t]=!0,Jt(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ap={[Dl]:Dl,[kl]:Ol,[Fl]:Fl,[zr]:Ul,[Nl]:Nl,[Ol]:kl,[Bl]:Bl,[Ul]:zr},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var m0=Math.PI/180,Gl=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function w1(i,t){return(i%t+t)%t}function g0(i,t,e){return(1-e)*i+e*t}function Rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T1(i,t){if(t.constructor===Float32Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function E1(i,t){if(t.constructor===Float32Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pu=class Pu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pu.prototype.isVector2=!0;var xt=Pu,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Iu=class Iu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return x0.copy(this).projectOnVector(t),this.sub(x0)}reflect(t){return this.sub(x0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Iu.prototype.isVector3=!0;var D=Iu,x0=new D,uf=new Rn,Lu=class Lu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],_=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*y+l*M,r[6]=a*m+o*_+l*b,r[1]=c*x+h*v+d*w,r[4]=c*g+h*y+d*M,r[7]=c*m+h*_+d*b,r[2]=u*x+f*v+p*w,r[5]=u*g+f*y+p*M,r[8]=u*m+f*_+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(y0.makeScale(t,e)),this}rotate(t){return Ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(y0.makeRotation(-t)),this}translate(t,e){return Ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(y0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lu.prototype.isMatrix3=!0;var oe=Lu,y0=new oe,df=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A1(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Se=A1();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Ua("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},R1=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(v0(s[a].image)):r.push(v0(s[a]))}else r=v0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function v0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var C1=0,_0=new D,Yn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Mn,a=vi,o=jn,l=on,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=pr(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_0).x}get height(){return this.source.getSize(_0).y}get depth(){return this.source.getSize(_0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=du;Yn.DEFAULT_ANISOTROPY=1;var Du=class Du{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,w=(m+1)/2,M=(h+u)/4,b=(d+x)/4,S=(p+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=b/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Du.prototype.isVector4=!0;var Le=Du,Wl=class extends Vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pc=class pc{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P1,t,I1)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),_s.crossVectors(n,ii),_s.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),_s.crossVectors(n,ii)),_s.normalize(),rl.crossVectors(ii,_s),s[0]=_s.x,s[4]=rl.x,s[8]=ii.x,s[1]=_s.y,s[5]=rl.y,s[9]=ii.y,s[2]=_s.z,s[6]=rl.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],y=n[7],_=n[11],w=n[15],M=s[0],b=s[4],S=s[8],R=s[12],A=s[1],L=s[5],k=s[9],F=s[13],I=s[2],V=s[6],X=s[10],q=s[14],ht=s[3],Z=s[7],st=s[11],C=s[15];return r[0]=a*M+o*A+l*I+c*ht,r[4]=a*b+o*L+l*V+c*Z,r[8]=a*S+o*k+l*X+c*st,r[12]=a*R+o*F+l*q+c*C,r[1]=h*M+d*A+u*I+f*ht,r[5]=h*b+d*L+u*V+f*Z,r[9]=h*S+d*k+u*X+f*st,r[13]=h*R+d*F+u*q+f*C,r[2]=p*M+x*A+g*I+m*ht,r[6]=p*b+x*L+g*V+m*Z,r[10]=p*S+x*k+g*X+m*st,r[14]=p*R+x*F+g*q+m*C,r[3]=v*M+y*A+_*I+w*ht,r[7]=v*b+y*L+_*V+w*Z,r[11]=v*S+y*k+_*X+w*st,r[15]=v*R+y*F+_*q+w*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*f-c*u,y=o*f-c*d,_=o*u-l*d,w=a*f-c*h,M=a*u-l*h,b=a*d-o*h;return e*(x*v-g*y+m*_)-n*(p*v-g*w+m*M)+s*(p*y-x*w+m*b)-r*(p*_-x*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,y=e*l-s*a,_=e*c-r*a,w=n*l-s*o,M=n*c-r*o,b=s*c-r*l,S=h*x-d*p,R=h*g-u*p,A=h*m-f*p,L=d*g-u*x,k=d*m-f*x,F=u*m-f*g,I=v*F-y*k+_*L+w*A-M*R+b*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(o*F-l*k+c*L)*V,t[1]=(s*k-n*F-r*L)*V,t[2]=(x*b-g*M+m*w)*V,t[3]=(u*M-d*b-f*w)*V,t[4]=(l*A-a*F-c*R)*V,t[5]=(e*F-s*A+r*R)*V,t[6]=(g*_-p*b-m*y)*V,t[7]=(h*b-u*_+f*y)*V,t[8]=(a*k-o*A+c*S)*V,t[9]=(n*A-e*k-r*S)*V,t[10]=(p*M-x*_+m*v)*V,t[11]=(d*_-h*M-f*v)*V,t[12]=(o*R-a*L-l*S)*V,t[13]=(e*L-n*R+s*S)*V,t[14]=(x*y-p*w-g*v)*V,t[15]=(h*w-d*y+u*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,v=l*c,y=l*h,_=l*d,w=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+_)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(u+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+y)*b,s[9]=(g-v)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/o,d=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===gi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pc.prototype.isMatrix4=!0;var ee=pc,Er=new D,Pi=new ee,P1=new D(0,0,0),I1=new D(1,1,1),_s=new D,rl=new D,ii=new D,pf=new ee,mf=new Rn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L1=0,gf=new D,Ar=new Rn,es=new ee,al=new D,Sa=new D,D1=new D,N1=new Rn,xf=new D(1,0,0),yf=new D(0,1,0),vf=new D(0,0,1),_f={type:"added"},k1={type:"removed"},Rr={type:"childadded",child:null},b0={type:"childremoved",child:null},Ve=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new kn,n=new Rn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new oe}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?al.copy(t):al.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Sa,al,this.up):es.lookAt(al,Sa,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(es),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k1),b0.child=t,this.dispatchEvent(b0),b0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,D1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,N1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},ol={h:0,s:0,l:0};function M0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=w1(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=M0(a,r,t+1/3),this.g=M0(a,r,t),this.b=M0(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Se.workingToColorSpace(Dn.copy(this),t),Math.round(ve(Dn.r*255,0,255))*65536+Math.round(ve(Dn.g*255,0,255))*256+Math.round(ve(Dn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=tn){Se.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(ol);let n=g0(bs.h,ol.h,e),s=g0(bs.s,ol.s,e),r=g0(bs.l,ol.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Wt;Wt.NAMES=Cp;var za=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new D,ns=new D,S0=new D,is=new D,Cr=new D,Pr=new D,bf=new D,w0=new D,T0=new D,E0=new D,A0=new Le,R0=new Le,C0=new Le,Ts=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),ns.subVectors(n,e),S0.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(ns),l=Ii.dot(S0),c=ns.dot(ns),h=ns.dot(S0),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return A0.setScalar(0),R0.setScalar(0),C0.setScalar(0),A0.fromBufferAttribute(t,e),R0.fromBufferAttribute(t,n),C0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(A0,r.x),a.addScaledVector(R0,r.y),a.addScaledVector(C0,r.z),a}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),ns.subVectors(t,e),Ii.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ii.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Pr.subVectors(r,n),w0.subVectors(t,n);let l=Cr.dot(w0),c=Pr.dot(w0);if(l<=0&&c<=0)return e.copy(n);T0.subVectors(t,s);let h=Cr.dot(T0),d=Pr.dot(T0);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Cr,a);E0.subVectors(t,r);let f=Cr.dot(E0),p=Pr.dot(E0);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Pr,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return bf.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(bf,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Cr,a).addScaledVector(Pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),cl.subVectors(this.max,wa),Ir.subVectors(t.a,wa),Lr.subVectors(t.b,wa),Dr.subVectors(t.c,wa),Ms.subVectors(Lr,Ir),Ss.subVectors(Dr,Lr),Ys.subVectors(Ir,Dr);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Ys.z,Ys.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Ys.z,0,-Ys.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Ys.y,Ys.x,0];return!P0(e,Ir,Lr,Dr,cl)||(e=[1,0,0,0,1,0,0,0,1],!P0(e,Ir,Lr,Dr,cl))?!1:(hl.crossVectors(Ms,Ss),e=[hl.x,hl.y,hl.z],P0(e,Ir,Lr,Dr,cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new D,new D,new D,new D,new D,new D,new D,new D],Li=new D,ll=new Fn,Ir=new D,Lr=new D,Dr=new D,Ms=new D,Ss=new D,Ys=new D,wa=new D,cl=new D,hl=new D,Zs=new D;function P0(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hn=new D,ul=new xt,U1=0,Ne=class extends Vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sp,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):T1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):E1(t,this.array)}};var Ha=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},O1=new Fn,Ta=new D,I0=new D,Di=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(I0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(I0)),this.expandByPoint(Ta.copy(t.center).sub(I0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B1=0,mi=new ee,L0=new Ve,Nr=new D,si=new Fn,Ea=new Fn,_n=new D,Xe=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M1(t)?Ga:Ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return L0.lookAt(t),L0.updateMatrix(),this.applyMatrix4(L0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(si.min,Ea.min),si.expandByPoint(_n),_n.addVectors(si.max,Ea.max),si.expandByPoint(_n)):(si.expandByPoint(Ea.min),si.expandByPoint(Ea.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(t,c),_n.add(Nr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let h=new D,d=new D,u=new D,f=new xt,p=new xt,x=new xt,g=new D,m=new D;function v(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),o[R].add(g),o[A].add(g),o[L].add(g),l[R].add(m),l[A].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let L=y[R],k=L.start,F=L.count;for(let I=k,V=k+F;I<V;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new D,w=new D,M=new D,b=new D;function S(R){M.fromBufferAttribute(s,R),b.copy(M);let A=o[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),w.crossVectors(b,A);let k=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,k)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ne(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var D0=new D,z1=new D,H1=new oe,ri=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=D0.subVectors(n,e).cross(z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(D0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H1.getNormalMatrix(t),s=this.coplanarPoint(D0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G1=0,Wi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Ds,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rs=new D,N0=new D,dl=new D,fl=new D,qr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){N0.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),fl.copy(this.origin).sub(N0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dl),o=fl.dot(this.direction),l=-fl.dot(dl),c=fl.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(N0).addScaledVector(dl,u),f}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),w=Math.abs(c),M=Math.abs(h),b,S,R,A,L,k,F,I,V,X,q,ht;if(_>=w&&_>=M?(R=l,k=d,V=p,ht=m,l>=0?(b=c,S=h,A=u,L=f,F=x,I=g,X=v,q=y):(b=h,S=c,A=f,L=u,F=g,I=x,X=y,q=v)):w>=M?(R=c,k=u,V=x,ht=v,c>=0?(b=h,S=l,A=f,L=d,F=g,I=p,X=y,q=m):(b=l,S=h,A=d,L=f,F=p,I=g,X=m,q=y)):(R=h,k=f,V=g,ht=y,h>=0?(b=l,S=c,A=d,L=u,F=p,I=x,X=m,q=v):(b=c,S=l,A=u,L=d,F=x,I=p,X=v,q=m)),R===0)return null;let Z=b/R,st=S/R,C=1/R,W=A-Z*k,nt=L-st*k,B=F-Z*V,ut=I-st*V,pt=X-Z*ht,mt=q-st*ht,O=pt*ut-mt*B,K=W*mt-nt*pt,ft=B*nt-ut*W;if(s){if(O<0||K<0||ft<0)return null}else if((O<0||K<0||ft<0)&&(O>0||K>0||ft>0))return null;let at=O+K+ft;if(at===0)return null;let yt=C*(O*k+K*V+ft*ht);return(at>0?yt<0:yt>0)?null:this.at(yt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mf=new ee,Ks=new qr,pl=new Di,Sf=new D,ml=new D,gl=new D,xl=new D,k0=new D,yl=new D,wf=new D,vl=new D,jt=class extends Ve{constructor(t=new Xe,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(k0.fromBufferAttribute(d,t),a?yl.addScaledVector(k0,h):yl.addScaledVector(k0.sub(e),h))}e.add(yl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(pl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(pl,Sf)===null||Ks.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(Mf.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let M=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=_l(this,m,t,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=_l(this,a,t,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let M=_,b=_+1,S=_+2;s=_l(this,m,t,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,_=g+2;s=_l(this,a,t,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function V1(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ls,o),l===null)return null;vl.copy(o),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function _l(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ml),i.getVertexPosition(l,gl),i.getVertexPosition(c,xl);let h=V1(i,t,e,n,ml,gl,xl,wf);if(h){let d=new D;Ts.getBarycoord(wf,ml,gl,xl,d),s&&(h.uv=Ts.getInterpolatedAttribute(s,o,l,c,d,new xt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,o,l,c,d,new xt)),a&&(h.normal=Ts.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ts.getNormal(ml,gl,xl,u.normal),h.face=u,h.barycoord=d}return h}var Aa=new Le,Tf=new Le,Ef=new Le,W1=new Le,Af=new ee,bl=new D,F0=new Di,Rf=new ee,U0=new qr,Va=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=G0,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),F0.copy(this.boundingSphere),F0.applyMatrix4(s),t.ray.intersectsSphere(F0)!==!1&&(Rf.copy(s).invert(),U0.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&U0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,U0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===G0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,t),Ef.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Aa.copy(e),e.set(0,0,0,0)):(Aa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ef.getComponent(r);if(a!==0){let o=Tf.getComponent(r);Af.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(W1.copy(Aa).applyMatrix4(Af),a)}}return e.isVector4&&(e.w=Aa.w),e.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},As=class extends Yn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,h=bn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new ee,X1=new ee,Wa=class i{constructor(t=[],e=[]){this.uuid=pr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:X1;Cf.multiplyMatrices(o,e[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new As(e,t,t,jn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Jt("Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Yr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new ee,Pf=new ee,Ml=[],If=new Fn,q1=new ee,Ra=new jt,Ca=new Di,Un=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),If.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(If)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ca.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Pf.multiplyMatrices(n,kr),Ra.matrixWorld=Pf,Ra.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,Tc,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new Di,$1=new xt(.5,.5),Sl=new D,Rs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-v).normalize(),s[1].setComponents(c+a,f+h,m+p,w+v).normalize(),s[2].setComponents(c+o,f+d,m+x,w+y).normalize(),s[3].setComponents(c-o,f-d,m-x,w-y).normalize(),n)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,f-u,m-g,w-_).normalize();else if(s[4].setComponents(c-l,f-u,m-g,w-_).normalize(),e===gi)s[5].setComponents(c+l,f+u,m+g,w+_).normalize();else if(e===Hr)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=$1.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new ee,ql=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $l=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new ee,$0=new qr,wl=new Di,Tl=new D,Xa=class extends Ve{constructor(t=new Xe,e=new $l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;Df.copy(s).invert(),$0.copy(t.ray).applyMatrix4(Df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);Tl.fromBufferAttribute(d,g),Nf(Tl,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)Tl.fromBufferAttribute(d,p),Nf(Tl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(i,t,e,n,s,r,a){let o=$0.distanceSqToPoint(i);if(o<e){let l=new D;$0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends Yn{constructor(t=[],e=ur,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends Yn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Yn{constructor(t,e,n=Fi,s,r,a,o=bn,l=bn,c,h=os,d=1){if(h!==os&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends Ni{constructor(t,e=Fi,n=ur,s,r,a=bn,o=bn,l,c=os){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function p(x,g,m,v,y,_,w,M,b,S,R){let A=_/b,L=w/S,k=_/2,F=w/2,I=M/2,V=b+1,X=S+1,q=0,ht=0,Z=new D;for(let st=0;st<X;st++){let C=st*L-F;for(let W=0;W<V;W++){let nt=W*A-k;Z[x]=nt*v,Z[g]=C*y,Z[m]=I,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(W/b),d.push(1-st/S),q+=1}}for(let st=0;st<S;st++)for(let C=0;C<b;C++){let W=u+C+V*st,nt=u+C+V*(st+1),B=u+(C+1)+V*(st+1),ut=u+(C+1)+V*st;l.push(W,nt,ut),l.push(nt,B,ut),ht+=6}o.addGroup(f,ht,R),f+=ht,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qs=class i extends Xe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,x=s+1,g=new D,m=new D;for(let v=0;v<=p;v++){let y=0,_=0,w=0,M=0;if(v<=n){let R=v/n,A=R*Math.PI/2;_=-h-t*Math.cos(A),w=t*Math.sin(A),M=-t*Math.cos(A),y=R*d}else if(v<=n+r){let R=(v-n)/r;_=-h+R*e,w=t,M=0,y=d+R*u}else{let R=(v-n-r)/n,A=R*Math.PI/2;_=h+t*Math.sin(A),w=t*Math.cos(A),M=t*Math.sin(A),y=d+u+R*d}let b=Math.max(0,Math.min(1,y/f)),S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let R=0;R<=s;R++){let A=R/s,L=A*Math.PI*2,k=Math.sin(L),F=Math.cos(L);m.x=-w*F,m.y=_,m.z=w*k,o.push(m.x,m.y,m.z),g.set(-w*F,M,w*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,b)}if(v>0){let R=(v-1)*x;for(let A=0;A<s;A++){let L=R+A,k=R+A+1,F=v*x+A,I=v*x+A+1;a.push(L,k,F),a.push(k,I,F)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},tr=class i extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ai=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function v(){let _=new D,w=new D,M=0,b=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,L=A*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,I=F*l+o,V=Math.sin(I),X=Math.cos(I);w.x=L*V,w.y=-A*n+g,w.z=L*X,d.push(w.x,w.y,w.z),_.set(V,b,X).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-A),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],L=x[R+1][S],k=x[R+1][S+1],F=x[R][S+1];(t>0||R!==0)&&(h.push(A,L,F),M+=3),(e>0||R!==r-1)&&(h.push(L,k,F),M+=3)}c.addGroup(m,M,0),m+=M}function y(_){let w=p,M=new xt,b=new D,S=0,R=_===!0?t:e,A=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=s;k++){let I=k/s*l+o,V=Math.cos(I),X=Math.sin(I);b.x=R*X,b.y=g*A,b.z=R*V,d.push(b.x,b.y,b.z),u.push(0,A,0),M.x=V*.5+.5,M.y=X*.5*A+.5,f.push(M.x,M.y),p++}for(let k=0;k<s;k++){let F=w+k,I=L+k;_===!0?h.push(I,I+1,F):h.push(I+1,I,F),S+=3}c.addGroup(m,S,_===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yl=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new D,_=new D,w=new D;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],_),f(e[M+2],w),l(y,_,w,v)}function l(v,y,_,w){let M=w+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let R=v.clone().lerp(_,S/M),A=y.clone().lerp(_,S/M),L=M-S;for(let k=0;k<=L;k++)k===0&&S===M?b[S][k]=R:b[S][k]=R.clone().lerp(A,k/L)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(u(b[S][A+1]),u(b[S+1][A]),u(b[S][A])):(u(b[S][A+1]),u(b[S+1][A+1]),u(b[S+1][A]))}}function c(v){let y=new D;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(_,1-w)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],w=a[v+4],M=Math.max(y,_,w),b=Math.min(y,_,w);M>.9&&b<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let v=new D,y=new D,_=new D,w=new D,M=new xt,b=new xt,S=new xt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),b.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(v).add(y).add(_).divideScalar(3);let L=g(w);x(M,A+0,v,L),x(b,A+2,y,L),x(S,A+4,_,L)}}function x(v,y,_,w){w<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends Zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kf=new D,Ff=new D,O0=new Tu,B0=new Tu,z0=new Tu,Kr=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),O0.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),B0.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),z0.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(O0.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),B0.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),z0.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(O0.calc(l),B0.calc(l),z0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Y1(i,t){let e=1-i;return e*e*t}function Z1(i,t){return 2*(1-i)*i*t}function K1(i,t){return i*i*t}function La(i,t,e,n){return Y1(i,t)+Z1(i,e)+K1(i,n)}function J1(i,t){let e=1-i;return e*e*e*t}function j1(i,t){let e=1-i;return 3*e*e*i*t}function Q1(i,t){return 3*(1-i)*i*i*t}function tx(i,t){return i*i*i*t}function Da(i,t,e,n,s){return J1(i,t)+j1(i,e)+Q1(i,n)+tx(i,s)}var Za=class extends oi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends oi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y),Da(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends oi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends oi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends oi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends oi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y),La(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uf(o,l.x,c.x,h.x,d.x),Uf(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Kr,CubicBezierCurve:Za,CubicBezierCurve3:Kl,EllipseCurve:Zr,LineCurve:Ka,LineCurve3:Jl,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:ja,SplineCurve:Qa}),Ql=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},er=class extends Ql{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Za(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nr=class extends er{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}};function ex(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ax(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return to(r,a,e,o,l,c,0),a}function Pp(i,t,e,n,s){let r;if(s===xx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Of(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Of(a/n|0,i[a],i[a+1],r);return r&&Jr(r,r.next)&&(no(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||nn(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ux(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ix(i,n,s,r):nx(i)){t.push(l.i,i.i,c.i),no(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sx(ir(i),t),to(i,t,e,n,s,r,2)):a===2&&rx(i,t,e,n,s,r):to(ir(i),t,e,n,s,r,1);break}}}function nx(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Pa(s,o,r,l,a,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ix(i,t,e,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=Y0(f,p,t,e,n),v=Y0(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Pa(o,h,l,d,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Pa(o,h,l,d,c,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Pa(o,h,l,d,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Pa(o,h,l,d,c,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Jr(n,s)&&Lp(n,e,e.next,s)&&eo(n,s)&&eo(s,n)&&(t.push(n.i,e.i,s.i),no(e),no(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function rx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&px(a,o)){let l=Dp(a,o);a=ir(a,a.next),l=ir(l,l.next),to(a,t,e,n,s,r,0),to(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ax(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fx(c))}s.sort(ox);for(let r=0;r<s.length;r++)e=lx(s[r],e);return e}function ox(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lx(i,t){let e=cx(i,t);if(!e)return t;let n=Dp(e,i);return ir(n,n.next),ir(e,e.next)}function cx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Jr(i,e))return e;do{if(Jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);eo(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&hx(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function hx(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function ux(i,t,e,n){let s=i;do s.z===0&&(s.z=Y0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Y0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ip(i,t,e,n,s,r,a,o)}function px(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mx(i,t)&&(eo(i,t)&&eo(t,i)&&gx(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Jr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function Lp(i,t,e,n){let s=Al(nn(i,t,e)),r=Al(nn(i,t,n)),a=Al(nn(e,n,i)),o=Al(nn(e,n,t));return!!(s!==r&&a!==o||s===0&&El(i,e,t)||r===0&&El(i,n,t)||a===0&&El(e,i,n)||o===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Al(i){return i>0?1:i<0?-1:0}function mx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function gx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=Z0(i.i,i.x,i.y),n=Z0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Of(i,t,e,n){let s=Z0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Z0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var K0=class{static triangulate(t,e,n=2){return ex(t,e,n)}},js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),zf(n,t);let a=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zf(n,e[l]);let o=K0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jr=class i extends Xe{constructor(t=new nr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:yx,y,_=!1,w,M,b,S;if(m){y=m.getSpacedPoints(h),_=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Q),M=new D,b=new D,S=new D}u||(g=0,f=0,p=0,x=0);let R=o.extractPoints(c),A=R.shape,L=R.holes;if(!js.isClockWise(A)){A=A.reverse();for(let Q=0,dt=L.length;Q<dt;Q++){let gt=L[Q];js.isClockWise(gt)&&(L[Q]=gt.reverse())}}function F(Q){let gt=10000000000000001e-36,Ut=Q[0];for(let Rt=1;Rt<=Q.length;Rt++){let ae=Rt%Q.length,Vt=Q[ae],de=Vt.x-Ut.x,me=Vt.y-Ut.y,Ie=de*de+me*me,G=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Ut.x),Math.abs(Ut.y)),ln=gt*G*G;if(Ie<=ln){Q.splice(ae,1),Rt--;continue}Ut=Vt}}F(A),L.forEach(F);let I=L.length,V=A;for(let Q=0;Q<I;Q++){let dt=L[Q];A=A.concat(dt)}function X(Q,dt,gt){return dt||se("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(dt,gt)}let q=A.length;function ht(Q,dt,gt){let Ut,Rt,ae,Vt=Q.x-dt.x,de=Q.y-dt.y,me=gt.x-Q.x,Ie=gt.y-Q.y,G=Vt*Vt+de*de,ln=Vt*Ie-de*me;if(Math.abs(ln)>Number.EPSILON){let ye=Math.sqrt(G),He=Math.sqrt(me*me+Ie*Ie),Ct=dt.x-de/ye,rn=dt.y+Vt/ye,Kt=gt.x-Ie/He,re=gt.y+me/He,P=((Kt-Ct)*Ie-(re-rn)*me)/(Vt*Ie-de*me);Ut=Ct+Vt*P-Q.x,Rt=rn+de*P-Q.y;let T=Ut*Ut+Rt*Rt;if(T<=2)return new xt(Ut,Rt);ae=Math.sqrt(T/2)}else{let ye=!1;Vt>Number.EPSILON?me>Number.EPSILON&&(ye=!0):Vt<-Number.EPSILON?me<-Number.EPSILON&&(ye=!0):Math.sign(de)===Math.sign(Ie)&&(ye=!0),ye?(Ut=-de,Rt=Vt,ae=Math.sqrt(G)):(Ut=Vt,Rt=de,ae=Math.sqrt(G/2))}return new xt(Ut/ae,Rt/ae)}let Z=[];for(let Q=0,dt=V.length,gt=dt-1,Ut=Q+1;Q<dt;Q++,gt++,Ut++)gt===dt&&(gt=0),Ut===dt&&(Ut=0),Z[Q]=ht(V[Q],V[gt],V[Ut]);let st=[],C,W=Z.concat();for(let Q=0,dt=I;Q<dt;Q++){let gt=L[Q];C=[];for(let Ut=0,Rt=gt.length,ae=Rt-1,Vt=Ut+1;Ut<Rt;Ut++,ae++,Vt++)ae===Rt&&(ae=0),Vt===Rt&&(Vt=0),C[Ut]=ht(gt[Ut],gt[ae],gt[Vt]);st.push(C),W=W.concat(C)}let nt;if(g===0)nt=js.triangulateShape(V,L);else{let Q=[],dt=[];for(let gt=0;gt<g;gt++){let Ut=gt/g,Rt=f*Math.cos(Ut*Math.PI/2),ae=p*Math.sin(Ut*Math.PI/2)+x;for(let Vt=0,de=V.length;Vt<de;Vt++){let me=X(V[Vt],Z[Vt],ae);K(me.x,me.y,-Rt),Ut===0&&Q.push(me)}for(let Vt=0,de=I;Vt<de;Vt++){let me=L[Vt];C=st[Vt];let Ie=[];for(let G=0,ln=me.length;G<ln;G++){let ye=X(me[G],C[G],ae);K(ye.x,ye.y,-Rt),Ut===0&&Ie.push(ye)}Ut===0&&dt.push(Ie)}}nt=js.triangulateShape(Q,dt)}let B=nt.length,ut=p+x;for(let Q=0;Q<q;Q++){let dt=u?X(A[Q],W[Q],ut):A[Q];_?(b.copy(w.normals[0]).multiplyScalar(dt.x),M.copy(w.binormals[0]).multiplyScalar(dt.y),S.copy(y[0]).add(b).add(M),K(S.x,S.y,S.z)):K(dt.x,dt.y,0)}for(let Q=1;Q<=h;Q++)for(let dt=0;dt<q;dt++){let gt=u?X(A[dt],W[dt],ut):A[dt];_?(b.copy(w.normals[Q]).multiplyScalar(gt.x),M.copy(w.binormals[Q]).multiplyScalar(gt.y),S.copy(y[Q]).add(b).add(M),K(S.x,S.y,S.z)):K(gt.x,gt.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){let dt=Q/g,gt=f*Math.cos(dt*Math.PI/2),Ut=p*Math.sin(dt*Math.PI/2)+x;for(let Rt=0,ae=V.length;Rt<ae;Rt++){let Vt=X(V[Rt],Z[Rt],Ut);K(Vt.x,Vt.y,d+gt)}for(let Rt=0,ae=L.length;Rt<ae;Rt++){let Vt=L[Rt];C=st[Rt];for(let de=0,me=Vt.length;de<me;de++){let Ie=X(Vt[de],C[de],Ut);_?K(Ie.x,Ie.y+y[h-1].y,y[h-1].x+gt):K(Ie.x,Ie.y,d+gt)}}}pt(),mt();function pt(){let Q=s.length/3;if(u){let dt=0,gt=q*dt;for(let Ut=0;Ut<B;Ut++){let Rt=nt[Ut];ft(Rt[2]+gt,Rt[1]+gt,Rt[0]+gt)}dt=h+g*2,gt=q*dt;for(let Ut=0;Ut<B;Ut++){let Rt=nt[Ut];ft(Rt[0]+gt,Rt[1]+gt,Rt[2]+gt)}}else{for(let dt=0;dt<B;dt++){let gt=nt[dt];ft(gt[2],gt[1],gt[0])}for(let dt=0;dt<B;dt++){let gt=nt[dt];ft(gt[0]+q*h,gt[1]+q*h,gt[2]+q*h)}}n.addGroup(Q,s.length/3-Q,0)}function mt(){let Q=s.length/3,dt=0;O(V,dt),dt+=V.length;for(let gt=0,Ut=L.length;gt<Ut;gt++){let Rt=L[gt];O(Rt,dt),dt+=Rt.length}n.addGroup(Q,s.length/3-Q,1)}function O(Q,dt){let gt=Q.length;for(;--gt>=0;){let Ut=gt,Rt=gt-1;Rt<0&&(Rt=Q.length-1);for(let ae=0,Vt=h+g*2;ae<Vt;ae++){let de=q*ae,me=q*(ae+1),Ie=dt+Ut+de,G=dt+Rt+de,ln=dt+Rt+me,ye=dt+Ut+me;at(Ie,G,ln,ye)}}}function K(Q,dt,gt){l.push(Q),l.push(dt),l.push(gt)}function ft(Q,dt,gt){yt(Q),yt(dt),yt(gt);let Ut=s.length/3,Rt=v.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);bt(Rt[0]),bt(Rt[1]),bt(Rt[2])}function at(Q,dt,gt,Ut){yt(Q),yt(dt),yt(Ut),yt(dt),yt(gt),yt(Ut);let Rt=s.length/3,ae=v.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);bt(ae[0]),bt(ae[1]),bt(ae[3]),bt(ae[1]),bt(ae[2]),bt(ae[3])}function yt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function bt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,t.options)}},yx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-d),new xt(u,1-p),new xt(x,1-m)]:[new xt(o,1-l),new xt(h,1-d),new xt(f,1-p),new xt(g,1-m)]}};function vx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends Xe{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new xt,f=new D,p=new D,x=new D,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*s,_=Math.sin(y),w=Math.cos(y);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*_,d.y=t[M].y,d.z=t[M].x*w,a.push(d.x,d.y,d.z),u.x=v/e,u.y=M/(t.length-1),o.push(u.x,u.y);let b=l[3*M+0]*_,S=l[3*M+1],R=l[3*M+0]*w;c.push(b,S,R)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,w=_,M=_+t.length,b=_+t.length+1,S=_+1;r.push(w,M,S),r.push(b,S,M)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},rr=class i extends Yl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Oe=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let y=0;y<c;y++){let _=y*d-r;p.push(_,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,_=v+c*(m+1),w=v+1+c*(m+1),M=v+1+c*m;f.push(y,_,M),f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},io=class i extends Xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new D,p=new xt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,y=v,_=v+n+1,w=v+n+2,M=v+1;o.push(y,_,M),o.push(_,w,M)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Je=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=a+y*o,w=t*Math.cos(_),M=Math.sqrt(t*t-w*w),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+b,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=h[m][v+1],_=h[m][v],w=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&f.push(y,_,M),(m!==n-1||l<Math.PI)&&f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(m,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Qr=class i extends Xe{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new D,u=new D,f=new D,p=new D,x=new D,g=new D,m=new D;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;v(_,r,a,t,f),v(_+.01,r,a,t,p),g.subVectors(p,f),m.addVectors(p,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let w=0;w<=s;++w){let M=w/s*Math.PI*2,b=-e*Math.cos(M),S=e*Math.sin(M);d.x=f.x+(b*m.x+S*x.x),d.y=f.y+(b*m.y+S*x.y),d.z=f.z+(b*m.z+S*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(w/s)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),b=(s+1)*y+_,S=(s+1)*(y-1)+_;o.push(w,M,S),o.push(M,b,S)}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2));function v(y,_,w,M,b){let S=Math.cos(y),R=Math.sin(y),A=w/_*y,L=Math.cos(A);b.x=M*(2+L)*.5*S,b.y=M*(2+L)*R*.5,b.z=M*Math.sin(A)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},so=class i extends Xe{constructor(t=new ja(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new xt,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){h=t.getPointAt(y/e,h);let _=a.normals[y],w=a.binormals[y];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,S=Math.sin(b),R=-Math.cos(b);l.x=R*_.x+S*w.x,l.y=R*_.y+S*w.y,l.z=R*_.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),b=(s+1)*y+_,S=(s+1)*(y-1)+_;p.push(w,M,S),p.push(M,b,S)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function Hf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _x(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Np={clone:mr,merge:On},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=_x(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tc=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ro=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ec=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W0,endingEnd:W0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case X0:r=t,o=2*e-n;break;case q0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case X0:a=t,l=2*n-e;break;case q0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+y*a[l+w]+_*a[d+w];return r}},sc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Cs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,v=d[m],y=d[m+1],_=t*u+p*2,w=h[_],M=h[_+1],b=wx(n,e,v,w,s);r[p]=kp(b,x,y,M,g)}return r}};function kp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Rl(t.settings)&&(n.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case V0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return V0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Rl(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Rl(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&S1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Hl;var Ps=class extends li{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Na;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="color";var lc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="number";var cc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends li{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Na;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="vector";var uc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new uc,dc=class{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ls=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},H0=new ee,Wf=new D,Xf=new D,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){H0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(H0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(H0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cl=new D,Pl=new Rn,Gi=new D,lo=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,Pl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Cl,Pl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new D,qf=new xt,$f=new xt,en=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(m0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(m0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,qf,$f),e.subVectors($f,qf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(m0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var J0=class extends oo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},or=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new J0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ki=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},j0=class extends oo{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new j0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},co=class extends ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ur=-90,Or=1,lr=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ur,Or,t,e);s.layers=this.layers,this.add(s);let r=new en(Ur,Or,t,e);r.layers=this.layers,this.add(r);let a=new en(Ur,Or,t,e);a.layers=this.layers,this.add(a);let o=new en(Ur,Or,t,e);o.layers=this.layers,this.add(o);let l=new en(Ur,Or,t,e);l.layers=this.layers,this.add(l);let c=new en(Ur,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Au="\\[\\]\\.:\\/",Tx=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",Ex="[^"+Au.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",Ru),Rx=/(WCOD+)?/.source.replace("WCOD",Ex),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),Ix=new RegExp("^"+Ax+Rx+Cx+Px+"$"),Lx=["material","materials","bones","map"],Q0=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Q0;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tS=new Float32Array(1);var Nu=class Nu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nu.prototype.isMatrix2=!0;var tu=Nu;function Cu(i,t,e,n){let s=Dx(n);switch(e){case xu:return i*t;case Tc:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case Ns:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Fc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kc:case vo:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dx(i){switch(i){case on:case fu:return{byteLength:1,components:1};case ea:case pu:case _i:return{byteLength:2,components:1};case Sc:case wc:return{byteLength:2,components:4};case Fi:case Mc:case hi:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hx(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ny=`#ifdef USE_BUMPMAP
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,dy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,my=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ry=`#ifdef USE_GRADIENTMAP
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
}`,Cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,By=`uniform sampler2D dfgLUT;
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
}`,zy=`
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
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
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gv=`uniform sampler2D t2D;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform float backgroundBlurriness;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,r2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,u2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,p2=`#define TOON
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Gx,alphahash_pars_fragment:Vx,alphamap_fragment:Wx,alphamap_pars_fragment:Xx,alphatest_fragment:qx,alphatest_pars_fragment:$x,aomap_fragment:Yx,aomap_pars_fragment:Zx,batching_pars_vertex:Kx,batching_vertex:Jx,begin_vertex:jx,beginnormal_vertex:Qx,bsdfs:ty,iridescence_fragment:ey,bumpmap_pars_fragment:ny,clipping_planes_fragment:iy,clipping_planes_pars_fragment:sy,clipping_planes_pars_vertex:ry,clipping_planes_vertex:ay,color_fragment:oy,color_pars_fragment:ly,color_pars_vertex:cy,color_vertex:hy,common:uy,defaultnormal_vertex:dy,displacementmap_pars_vertex:fy,displacementmap_vertex:py,emissivemap_fragment:my,emissivemap_pars_fragment:gy,colorspace_fragment:xy,colorspace_pars_fragment:yy,envmap_fragment:vy,envmap_common_pars_fragment:_y,envmap_pars_fragment:by,envmap_pars_vertex:My,envmap_physical_pars_fragment:Dy,envmap_vertex:Sy,fog_vertex:wy,fog_pars_vertex:Ty,fog_fragment:Ey,fog_pars_fragment:Ay,gradientmap_pars_fragment:Ry,lightmap_pars_fragment:Cy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Iy,lights_pars_begin:Ly,lights_toon_fragment:Ny,lights_toon_pars_fragment:ky,lights_phong_fragment:Fy,lights_phong_pars_fragment:Uy,lights_physical_fragment:Oy,lights_physical_pars_fragment:By,lights_fragment_begin:zy,lights_fragment_maps:Hy,lights_fragment_end:Gy,lightprobes_pars_fragment:Vy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:$y,map_fragment:Yy,map_pars_fragment:Zy,map_particle_fragment:Ky,map_particle_pars_fragment:Jy,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:tv,morphcolor_vertex:ev,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:av,normal_pars_fragment:ov,normal_pars_vertex:lv,normal_vertex:cv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:xv,project_vertex:yv,dithering_fragment:vv,dithering_pars_fragment:_v,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:wv,shadowmap_vertex:Tv,shadowmask_pars_fragment:Ev,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:Pv,specularmap_fragment:Iv,specularmap_pars_fragment:Lv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Nv,transmission_fragment:kv,transmission_pars_fragment:Fv,uv_pars_fragment:Uv,uv_pars_vertex:Ov,uv_vertex:Bv,worldpos_vertex:zv,background_vert:Hv,background_frag:Gv,backgroundCube_vert:Vv,backgroundCube_frag:Wv,cube_vert:Xv,cube_frag:qv,depth_vert:$v,depth_frag:Yv,distance_vert:Zv,distance_frag:Kv,equirect_vert:Jv,equirect_frag:jv,linedashed_vert:Qv,linedashed_frag:t2,meshbasic_vert:e2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:r2,meshmatcap_frag:a2,meshnormal_vert:o2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:u2,meshphysical_frag:d2,meshtoon_vert:f2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:x2,shadow_frag:y2,sprite_vert:v2,sprite_frag:_2},Nt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},$i={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};$i.physical={uniforms:On([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var rh={r:0,b:0,g:0},b2=new ee,rm=new oe;rm.set(-1,0,0,0,1,0,0,0,1);function M2(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function p(v){let y=!1,_=f(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new jt(new un(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:mr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=Se.getTransfer(_.colorSpace)!==ke,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new jt(new Oe(2,2),new dn({name:"BackgroundMaterial",uniforms:mr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(rh,Eu(i)),e.buffers.color.setClear(rh.r,rh.g,rh.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function S2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,k,F,I,V){let X=!1,q=d(L,I,F,k);r!==q&&(r=q,c(r.object)),X=f(L,I,F,V),X&&p(L,I,F,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(L,k,F,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,k,F,I){let V=I.wireframe===!0,X=n[k.id];X===void 0&&(X={},n[k.id]=X);let q=L.isInstancedMesh===!0?L.id:0,ht=X[q];ht===void 0&&(ht={},X[q]=ht);let Z=ht[F.id];Z===void 0&&(Z={},ht[F.id]=Z);let st=Z[V];return st===void 0&&(st=u(l()),Z[V]=st),st}function u(L){let k=[],F=[],I=[];for(let V=0;V<e;V++)k[V]=0,F[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,k,F,I){let V=r.attributes,X=k.attributes,q=0,ht=F.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let C=V[Z],W=X[Z];if(W===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),C===void 0||C.attribute!==W||W&&C.data!==W.data)return!0;q++}return r.attributesNum!==q||r.index!==I}function p(L,k,F,I){let V={},X=k.attributes,q=0,ht=F.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let C=X[Z];C===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(C=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(C=L.instanceColor));let W={};W.attribute=C,C&&C.data&&(W.data=C.data),V[Z]=W,q++}r.attributes=V,r.attributesNum=q,r.index=I}function x(){let L=r.newAttributes;for(let k=0,F=L.length;k<F;k++)L[k]=0}function g(L){m(L,0)}function m(L,k){let F=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;F[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),V[L]!==k&&(i.vertexAttribDivisor(L,k),V[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let F=0,I=k.length;F<I;F++)k[F]!==L[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function y(L,k,F,I,V,X,q){q===!0?i.vertexAttribIPointer(L,k,F,V,X):i.vertexAttribPointer(L,k,F,I,V,X)}function _(L,k,F,I){x();let V=I.attributes,X=F.getAttributes(),q=k.defaultAttributeValues;for(let ht in X){let Z=X[ht];if(Z.location>=0){let st=V[ht];if(st===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),st!==void 0){let C=st.normalized,W=st.itemSize,nt=t.get(st);if(nt===void 0)continue;let B=nt.buffer,ut=nt.type,pt=nt.bytesPerElement,mt=ut===i.INT||ut===i.UNSIGNED_INT||st.gpuType===Mc;if(st.isInterleavedBufferAttribute){let O=st.data,K=O.isInterleavedBuffer===!0?O.stride:O.itemSize,ft=st.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let at=0;at<Z.locationSize;at++)m(Z.location+at,O.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let at=0;at<Z.locationSize;at++)g(Z.location+at);i.bindBuffer(i.ARRAY_BUFFER,B);for(let at=0;at<Z.locationSize;at++)y(Z.location+at,W/Z.locationSize,ut,C,K*pt,(ft+W/Z.locationSize*at)*pt,mt)}else{if(st.isInstancedBufferAttribute){for(let O=0;O<Z.locationSize;O++)m(Z.location+O,st.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let O=0;O<Z.locationSize;O++)g(Z.location+O);i.bindBuffer(i.ARRAY_BUFFER,B);for(let O=0;O<Z.locationSize;O++)y(Z.location+O,W/Z.locationSize,ut,C,W*pt,W/Z.locationSize*O*pt,mt)}}else if(q!==void 0){let C=q[ht];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(Z.location,C);break;case 3:i.vertexAttrib3fv(Z.location,C);break;case 4:i.vertexAttrib4fv(Z.location,C);break;default:i.vertexAttrib1fv(Z.location,C)}}}}v()}function w(){R();for(let L in n){let k=n[L];for(let F in k){let I=k[F];for(let V in I){let X=I[V];for(let q in X)h(X[q].object),delete X[q];delete I[V]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let F in k){let I=k[F];for(let V in I){let X=I[V];for(let q in X)h(X[q].object),delete X[q];delete I[V]}}delete n[L.id]}function b(L){for(let k in n){let F=n[k];for(let I in F){let V=F[I];if(V[L.id]===void 0)continue;let X=V[L.id];for(let q in X)h(X[q].object),delete X[q];delete V[L.id]}}}function S(L){for(let k in n){let F=n[k],I=L.isInstancedMesh===!0?L.id:0,V=F[I];if(V!==void 0){for(let X in V){let q=V[X];for(let ht in q)h(q[ht].object),delete q[ht];delete V[X]}delete F[I],Object.keys(F).length===0&&delete n[k]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function w2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==on&&b!==hi&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:M}}function E2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=m.clippingState||null;l.value=_,_=h(p,u,y,f);for(let w=0;w!==y;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ia=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:cr});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=Mn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Up=256,A2=3,R2=20,am=256,om=16,C2=3,P2=new D,I2=new Wt,sa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new jt(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=P2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(I2));let g=new lr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Up,Rp(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===dr?this._setSize(t.image.length===0?Up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Op(t,!1,!1),n=Math.log2(t)-A2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Op(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ur||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L2(),this._integrationMaterial=D2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/om);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C2)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Op(i,t,e){return new ia(i,{minFilter:vi,generateMipmaps:t,type:_i,colorSpace:ka,depthBuffer:e})}function wo(i,t,e){return new dn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Sn,blending:cr,depthTest:!1,depthWrite:!1})}function L2(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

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
	`)}function D2(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`)}function N2(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R2}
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
	`)}function Bp(){return wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(){return wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===vc||f===_c)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ia(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===vc||f===_c,x=f===ur||f===dr;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new sa(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new sa(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===vc?u.mapping=ur:f===_c&&(u.mapping=dr),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function F2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ia("WebGLRenderer: "+n+" extension not supported."),s}}}function U2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Ga:Ha,_=new y(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){let A=b[S+0],L=b[S+1],k=b[S+2];w[R++]=A,w[R++]=L,w[R++]=L,w[R++]=k,w[R++]=k,w[R++]=A}}else{m=g.version;for(let b=0,S=0;b<v;b+=3){let R=b+0,A=b+1,L=b+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=R}}_.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function O2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z2(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*d),b=new Oa(M,_,w,d);b.type=hi,b.needsUpdate=!0;let S=y*4;for(let A=0;A<d;A++){let L=g[A],k=m[A],F=v[A],I=_*w*4*A;for(let V=0;V<L.count;V++){let X=V*S;f===!0&&(s.fromBufferAttribute(L,V),M[I+X+0]=s.x,M[I+X+1]=s.y,M[I+X+2]=s.z,M[I+X+3]=0),p===!0&&(s.fromBufferAttribute(k,V),M[I+X+4]=s.x,M[I+X+5]=s.y,M[I+X+6]=s.z,M[I+X+7]=0),x===!0&&(s.fromBufferAttribute(F,V),M[I+X+8]=s.x,M[I+X+9]=s.y,M[I+X+10]=s.z,M[I+X+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new xt(_,w)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function H2(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var G2={[au]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function V2(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xe;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let d=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(h,d),f=new ki(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,y=[],_=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let b=0;b<y.length;b++){let S=y[b];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;let M=a.width,b=a.height;y.length>0&&o===null&&(o=new Ke(M,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(M,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ni(M,b),r===!0&&(c.format=cs,c.type=fr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(M,b),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,M){if(g||w.toneMapping===Xi&&y.length===0)return!1;if(v=M,M!==null){let b=M.width,S=M.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return _===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return _},this.end=function(w,M){w.toneMapping=m,g=!0;let b=a,S=o;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(w,S,b,M),A.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},Se.getTransfer(p)===ke&&(d.defines.SRGB_TRANSFER="");let R=G2[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(v),w.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var lm=new Yn,cm=new Ni(1,1),hm=new $a(1),um=new Oa,dm=new Xl,fm=new qa,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lh(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function $2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function Y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),gn(e,n)}}function Z2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),gn(e,n)}}function K2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),gn(e,n)}}function J2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function ch(i){return i.version===0&&(i.compareFunction=bu,i.needsUpdate=!0),i}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ch(cm):r=lm,e.setTexture2D(t||r,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dm,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ch(hm):r=fm,e.setTextureCube(t||r,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||um,s)}function c_(i){switch(i){case 5126:return W2;case 35664:return X2;case 35665:return q2;case 35666:return $2;case 35674:return Y2;case 35675:return Z2;case 35676:return K2;case 5124:case 35670:return J2;case 35667:case 35671:return j2;case 35668:case 35672:return Q2;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(i,t){i.uniform1fv(this.addr,t)}function u_(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function f_(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function p_(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m_(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g_(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x_(i,t){i.uniform1iv(this.addr,t)}function y_(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function __(i,t){i.uniform4iv(this.addr,t)}function b_(i,t){i.uniform1uiv(this.addr,t)}function M_(i,t){i.uniform2uiv(this.addr,t)}function S_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function T_(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ch(cm):a=lm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function E_(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dm,r[a])}function A_(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ch(hm):a=fm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function R_(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||um,r[a])}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}var Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function P_(i,t,e){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),a=ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qp(e,c===void 0?new Uu(o,i,t):new Ou(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Bu(o),qp(e,d)),e=d}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);P_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I_=37297,L_=0;function D_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yp=new oe;function N_(i){Se._getMatrix(Yp,Se.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+D_(i.getShaderSource(t),o)}else return r}function k_(i,t){let e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[au]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[fo]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function U_(i,t){let e=F_[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new D;function O_(){Se.getLuminanceCoefficients(ah);let i=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function So(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(G_,V_)}function V_(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(W_,X_)}function X_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var q_={[ho]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function $_(i){return q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y_={[dr]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[uo]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function J_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z_(e),d=J_(e),u=B_(e),f=z_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(So).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(So).join(`
`),g.length>0&&(g+=`
`)):(x=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Xi?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=zu(a),a=Kp(a,e),a=Jp(a,e),o=zu(o),o=Kp(o,e),o=Jp(o,e),a=jp(a),o=jp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,_=$p(s,s.VERTEX_SHADER,v),w=$p(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",I=L.trim(),V=k.trim(),X=F.trim(),q=!0,ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,w);else{let Z=Zp(s,_,"vertex"),st=Zp(s,w,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+Z+`
`+st)}else I!==""?Jt("WebGLProgram: Program Info Log:",I):(V===""||X==="")&&(ht=!1);ht&&(A.diagnostics={runnable:q,programLog:I,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(_),s.deleteShader(w),b=new na(s,p),S=H_(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,I_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var Q_=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function tb(i){return i===Ns||i===vo||i===_o}function eb(i,t,e,n,s,r){let a=new Ba,o=new Hu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,R,A,L,k){let F=A.fog,I=L.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=t.get(b.envMap||V,X),ht=u[b.type],Z=n.precision;b.precision!==null&&(Z=n.getMaxPrecision(b.precision),Z!==b.precision&&Jt("WebGLProgram.getParameters:",b.precision,"not supported, using",Z,"instead."));let st=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,C=st!==void 0?st.length:0,W=0;I.morphAttributes.position!==void 0&&(W=1),I.morphAttributes.normal!==void 0&&(W=2),I.morphAttributes.color!==void 0&&(W=3);let nt,B,ut,pt;if(ht){let Dt=$i[ht];nt=Dt.vertexShader,B=Dt.fragmentShader}else{nt=b.vertexShader,B=b.fragmentShader;let Dt=o.getVertexShaderStage(b),Ue=o.getFragmentShaderStage(b);o.update(b,Dt,Ue),ut=Dt.id,pt=Ue.id}let mt=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),K=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,at=!!b.map,yt=!!b.matcap,bt=!!q,Q=bt&&q.isPMREMTexture===!0,dt=!!b.aoMap,gt=!!b.lightMap,Ut=!!b.bumpMap&&b.wireframe===!1,Rt=!!b.normalMap,ae=!!b.displacementMap,Vt=!!b.emissiveMap,de=!!b.metalnessMap,me=!!b.roughnessMap,Ie=b.anisotropy>0,G=b.clearcoat>0,ln=b.diffuseRoughness>0,ye=b.dispersion>0,He=b.retroreflectivity>0,Ct=b.iridescence>0,rn=b.sheen>0,Kt=b.transmission>0,re=Ie&&!!b.anisotropyMap,P=G&&!!b.clearcoatMap,T=G&&!!b.clearcoatNormalMap,Y=G&&!!b.clearcoatRoughnessMap,vt=ln&&!!b.diffuseRoughnessMap,ct=Ct&&!!b.iridescenceMap,St=Ct&&!!b.iridescenceThicknessMap,Pt=rn&&!!b.sheenColorMap,rt=rn&&!!b.sheenRoughnessMap,ot=!!b.specularMap,Tt=!!b.specularColorMap,U=!!b.specularIntensityMap,lt=Kt&&!!b.transmissionMap,it=Kt&&!!b.thicknessMap,Et=!!b.gradientMap,Mt=!!b.alphaMap,wt=b.alphaTest>0,$t=!!b.alphaHash,ge=!!b.extensions,_t=Xi;b.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Zt=Q?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,fe={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:B,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Z,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:K,instancingColor:K&&L.instanceColor!==null,instancingMorph:K&&L.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:at,matcap:yt,envMap:bt,envMapMode:bt&&q.mapping,envMapPMREM:Q,envMapMaxLod:Q?Zt.length-1:null,envMapSize:Q?Zt[0].width:null,aoMap:dt,lightMap:gt,bumpMap:Ut,normalMap:Rt,displacementMap:ae,emissiveMap:Vt,normalMapObjectSpace:Rt&&b.normalMapType===gp,normalMapTangentSpace:Rt&&b.normalMapType===bo,packedNormalMap:Rt&&b.normalMapType===bo&&tb(b.normalMap.format),metalnessMap:de,roughnessMap:me,anisotropy:Ie,anisotropyMap:re,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ln,diffuseRoughnessMap:vt,dispersion:ye,retroreflection:He,iridescence:Ct,iridescenceMap:ct,iridescenceThicknessMap:St,sheen:rn,sheenColorMap:Pt,sheenRoughnessMap:rt,specularMap:ot,specularColorMap:Tt,specularIntensityMap:U,transmission:Kt,transmissionMap:lt,thicknessMap:it,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:wt,alphaHash:$t,combine:b.combine,mapUv:at&&f(b.map.channel),aoMapUv:dt&&f(b.aoMap.channel),lightMapUv:gt&&f(b.lightMap.channel),bumpMapUv:Ut&&f(b.bumpMap.channel),normalMapUv:Rt&&f(b.normalMap.channel),displacementMapUv:ae&&f(b.displacementMap.channel),emissiveMapUv:Vt&&f(b.emissiveMap.channel),metalnessMapUv:de&&f(b.metalnessMap.channel),roughnessMapUv:me&&f(b.roughnessMap.channel),anisotropyMapUv:re&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(b.sheenRoughnessMap.channel),specularMapUv:ot&&f(b.specularMap.channel),specularColorMapUv:Tt&&f(b.specularColorMap.channel),specularIntensityMapUv:U&&f(b.specularIntensityMap.channel),transmissionMapUv:lt&&f(b.transmissionMap.channel),thicknessMapUv:it&&f(b.thicknessMap.channel),alphaMapUv:Mt&&f(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Rt||Ie),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(at||Mt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&Rt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:W,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:at&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===ke,decodeVideoTextureEmissive:Vt&&b.emissiveMap.isVideoTexture===!0&&Se.getTransfer(b.emissiveMap.colorSpace)===ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ge&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&b.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=u[b.type],R;if(S){let A=$i[S];R=Np.clone(A.uniforms)}else R=b.uniforms;return R}function y(b,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new j_(i,S,b,s),c.push(R),h.set(S,R)),R}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function nb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ib(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(u,f,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,f,p,x,g,m){let v=o(u,f,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||ib),n.length>1&&n.sort(f||tm),s.length>1&&s.sort(f||tm)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function sb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new em,i.set(n,[a])):s>=r.length?(a=new em,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function ab(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ob=0;function lb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cb(i){let t=new rb,e=ab(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ee,a=new ee;function o(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,y=0,_=0,w=0,M=0,b=0,S=0,R=0,A=0;c.sort(lb);for(let k=0,F=c.length;k<F;k++){let I=c[k],V=I.color,X=I.intensity,q=I.distance,ht=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ns?ht=I.shadow.map.texture:ht=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*X,d+=V.g*X,u+=V.b*X;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],X);A++}else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,C=e.get(I);C.shadowIntensity=st.intensity,C.shadowBias=st.bias,C.shadowNormalBias=st.normalBias,C.shadowRadius=st.radius,C.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[p]=C,n.sunShadowMap[p]=ht;let W=st.getViewportCount();for(let nt=0;nt<W;nt++)n.sunShadowMatrix[x+nt]=st.getMatrix(nt),n.sunShadowCascade[x+nt]=st._cascadeData[nt];x+=W,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,C=e.get(I);C.shadowIntensity=st.intensity,C.shadowBias=st.bias,C.shadowNormalBias=st.normalBias,C.shadowRadius=st.radius,C.shadowMapSize=st.mapSize,n.directionalShadow[g]=C,n.directionalShadowMap[g]=ht,n.directionalShadowMatrix[g]=I.shadow.matrix,w++}n.directional[g]=Z,g++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(V).multiplyScalar(X),Z.distance=q,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[v]=Z;let st=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,st.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=st.matrix,I.castShadow){let C=e.get(I);C.shadowIntensity=st.intensity,C.shadowBias=st.bias,C.shadowNormalBias=st.normalBias,C.shadowRadius=st.radius,C.shadowMapSize=st.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=ht,b++}v++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(V).multiplyScalar(X),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Z,y++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let st=I.shadow,C=e.get(I);C.shadowIntensity=st.intensity,C.shadowBias=st.bias,C.shadowNormalBias=st.normalBias,C.shadowRadius=st.radius,C.shadowMapSize=st.mapSize,C.shadowCameraNear=st.camera.near,C.shadowCameraFar=st.camera.far,n.pointShadow[m]=C,n.pointShadowMap[m]=ht,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=Z,m++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(X),Z.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[_]=Z,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==y||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==b||L.numSpotMaps!==S||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=y,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=b,L.numSpotMaps=S,L.numLightProbes=A,n.version=ob++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function nm(i){let t=new cb(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nm(i),t.set(s,[o])):r>=a.length?(o=new nm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,db=`uniform sampler2D shadow_pass;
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
}`,fb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],pb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],im=new ee,Mo=new D,Fu=new D;function mb(i,t,e){let n=new Rs,s=new xt,r=new xt,a=new Le,o=new ec,l=new nc,c={},h=e.maxTextureSize,d={[Ls]:Sn,[Sn]:Ls,[wn]:wn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:ub,fragmentShader:db}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Xe;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===mc&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(cr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;F&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=M.length;I<V;I++){let X=M[I],q=X.shadow;if(q===void 0){Jt("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ht=q.getFrameExtents();s.multiply(ht),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,q.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ta){if(X.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ke(s.x,s.y,{format:Ns,type:_i,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new Ni(s.x,s.y,hi),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=os,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bn,q.map.depthTexture.magFilter=bn}else X.isPointLight?(q.map=new ia(s.x),q.map.depthTexture=new $a(s.x,Fi)):(q.map=new Ke(s.x,s.y),q.map.depthTexture=new Ni(s.x,s.y,Fi)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=os,this.type===ho?(q.map.depthTexture.compareFunction=Z?_u:vu,q.map.depthTexture.minFilter=Mn,q.map.depthTexture.magFilter=Mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bn,q.map.depthTexture.magFilter=bn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let st=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,S);let C=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let W=0;W<st;W++){let nt=q.getCamera(W);if(X.isPointLight){let B=q.camera,ut=q.matrix,pt=X.distance||B.far;pt!==B.far&&(B.far=pt,B.updateProjectionMatrix()),Mo.setFromMatrixPosition(X.matrixWorld),B.position.copy(Mo),Fu.copy(B.position),Fu.add(fb[W]),B.up.copy(pb[W]),B.lookAt(Fu),B.updateMatrixWorld(),ut.makeTranslation(-Mo.x,-Mo.y,-Mo.z),im.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q._frustum.setFromProjectionMatrix(im,B.coordinateSystem,B.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,W),i.clear();else{W===0&&(i.setRenderTarget(q.map),i.clear());let B=q.getViewport(W);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),k.viewport(a)}n=q.getFrustum(W),_(b,S,nt,X,C,this.type)}q.isPointLightShadow!==!0&&this.type===ta&&v(q,S),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,L)};function v(M,b){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ke(s.x,s.y,{format:Ns,type:_i}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,f,x,null)}function y(M,b,S,R){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=A.uuid,F=b.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let V=I[F];V===void 0&&(V=A.clone(),I[F]=V,b.addEventListener("dispose",w)),A=V}if(A.visible=b.visible,A.wireframe=b.wireframe,R===ta?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=S}return A}function _(M,b,S,R,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===ta)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let I=t.update(M),V=M.material;if(Array.isArray(V)){let X=I.groups;for(let q=0,ht=X.length;q<ht;q++){let Z=X[q],st=V[Z.materialIndex];if(st&&st.visible){let C=y(M,st,R,L);M.onBeforeShadow(i,M,b,S,I,C,Z),i.renderBufferDirect(S,null,I,C,M,Z),M.onAfterShadow(i,M,b,S,I,C,Z)}}}else if(V.visible){let X=y(M,V,R,L);M.onBeforeShadow(i,M,b,S,I,X,null),i.renderBufferDirect(S,null,I,X,M,null),M.onAfterShadow(i,M,b,S,I,X,null)}}let F=M.children;for(let I=0,V=F.length;I<V;I++)_(F[I],b,S,R,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function gb(i,t){function e(){let U=!1,lt=new Le,it=null,Et=new Le(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,wt,$t,ge,_t){_t===!0&&(Mt*=ge,wt*=ge,$t*=ge),lt.set(Mt,wt,$t,ge),Et.equals(lt)===!1&&(i.clearColor(Mt,wt,$t,ge),Et.copy(lt))},reset:function(){U=!1,it=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,it=null,Et=null,Mt=null;return{setReversed:function(wt){if(lt!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),lt=wt;let ge=Mt;Mt=null,this.setClear(ge)}},getReversed:function(){return lt},setTest:function(wt){wt?O(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(wt){it!==wt&&!U&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(lt&&(wt=Ap[wt]),Et!==wt){switch(wt){case Dl:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=wt}},setLocked:function(wt){U=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,lt&&(wt=1-wt),i.clearDepth(wt))},reset:function(){U=!1,it=null,Et=null,Mt=null,lt=!1}}}function s(){let U=!1,lt=null,it=null,Et=null,Mt=null,wt=null,$t=null,ge=null,_t=null;return{setTest:function(Zt){U||(Zt?O(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Zt){lt!==Zt&&!U&&(i.stencilMask(Zt),lt=Zt)},setFunc:function(Zt,fe,Dt){(it!==Zt||Et!==fe||Mt!==Dt)&&(i.stencilFunc(Zt,fe,Dt),it=Zt,Et=fe,Mt=Dt)},setOp:function(Zt,fe,Dt){(wt!==Zt||$t!==fe||ge!==Dt)&&(i.stencilOp(Zt,fe,Dt),wt=Zt,$t=fe,ge=Dt)},setLocked:function(Zt){U=Zt},setClear:function(Zt){_t!==Zt&&(i.clearStencil(Zt),_t=Zt)},reset:function(){U=!1,lt=null,it=null,Et=null,Mt=null,wt=null,$t=null,ge=null,_t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,_=null,w=null,M=null,b=null,S=new Wt(0,0,0),R=0,A=!1,L=null,k=null,F=null,I=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ht=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ht>=1):Z.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ht>=2);let st=null,C={},W=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),B=new Le().fromArray(W),ut=new Le().fromArray(nt);function pt(U,lt,it,Et){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(U,wt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<it;$t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(lt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let mt={};mt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(zr),Ut(!1),Rt(eu),O(i.CULL_FACE),dt(cr);function O(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function K(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ft(U,lt){return u[U]!==lt?(i.bindFramebuffer(U,lt),u[U]=lt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function at(U,lt){let it=p,Et=!1;if(U){it=f.get(lt),it===void 0&&(it=[],f.set(lt,it));let Mt=U.textures;if(it.length!==Mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,$t=Mt.length;wt<$t;wt++)it[wt]=i.COLOR_ATTACHMENT0+wt;it.length=Mt.length,Et=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Et=!0);Et&&i.drawBuffers(it)}function yt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let bt={[hr]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};bt[jf]=i.MIN,bt[Qf]=i.MAX;let Q={[xc]:i.ZERO,[tp]:i.ONE,[yc]:i.SRC_COLOR,[su]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[ru]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(U,lt,it,Et,Mt,wt,$t,ge,_t,Zt){if(U===cr){g===!0&&(K(i.BLEND),g=!1);return}if(g===!1&&(O(i.BLEND),g=!0),U!==gc){if(U!==m||Zt!==A){if((v!==hr||w!==hr)&&(i.blendEquation(i.FUNC_ADD),v=hr,w=hr),Zt)switch(U){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",U);break}else switch(U){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",U);break}y=null,_=null,M=null,b=null,S.set(0,0,0),R=0,m=U,A=Zt}return}Mt=Mt||lt,wt=wt||it,$t=$t||Et,(lt!==v||Mt!==w)&&(i.blendEquationSeparate(bt[lt],bt[Mt]),v=lt,w=Mt),(it!==y||Et!==_||wt!==M||$t!==b)&&(i.blendFuncSeparate(Q[it],Q[Et],Q[wt],Q[$t]),y=it,_=Et,M=wt,b=$t),(ge.equals(S)===!1||_t!==R)&&(i.blendColor(ge.r,ge.g,ge.b,_t),S.copy(ge),R=_t),m=U,A=!1}function gt(U,lt){U.side===wn?K(i.CULL_FACE):O(i.CULL_FACE);let it=U.side===Sn;lt&&(it=!it),Ut(it),U.blending===Ds&&U.transparent===!1?dt(cr):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;o.setTest(Et),Et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Rt(U){U!==Yf?(O(i.CULL_FACE),U!==k&&(U===eu?i.cullFace(i.BACK):U===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),k=U}function ae(U){U!==F&&(q&&i.lineWidth(U),F=U)}function Vt(U,lt,it){U?(O(i.POLYGON_OFFSET_FILL),(I!==lt||V!==it)&&(I=lt,V=it,a.getReversed()&&(lt=-lt,it=-it),i.polygonOffset(lt,it))):K(i.POLYGON_OFFSET_FILL)}function de(U){U?O(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function me(U){U===void 0&&(U=i.TEXTURE0+X-1),st!==U&&(i.activeTexture(U),st=U)}function Ie(U,lt,it){it===void 0&&(st===null?it=i.TEXTURE0+X-1:it=st);let Et=C[it];Et===void 0&&(Et={type:void 0,texture:void 0},C[it]=Et),(Et.type!==U||Et.texture!==lt)&&(st!==it&&(i.activeTexture(it),st=it),i.bindTexture(U,lt||mt[U]),Et.type=U,Et.texture=lt)}function G(){let U=C[st];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ln(){try{i.compressedTexImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function He(){try{i.texSubImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function rn(){try{i.compressedTexSubImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function re(){try{i.texStorage2D(...arguments)}catch(U){se("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){se("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function vt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function ct(U,lt){d[U]!==lt&&(i.pixelStorei(U,lt),d[U]=lt)}function St(U){B.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),B.copy(U))}function Pt(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function rt(U,lt){let it=c.get(lt);it===void 0&&(it=new WeakMap,c.set(lt,it));let Et=it.get(U);Et===void 0&&(Et=i.getUniformBlockIndex(lt,U.name),i.uniformBlockBinding(lt,Et,Et),it.set(U,Et))}function ot(U,lt,it){let Mt=c.get(lt).get(U);l[Mt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,it),l[Mt]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},st=null,C={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,_=null,w=null,M=null,b=null,S=new Wt(0,0,0),R=0,A=!1,L=null,k=null,F=null,I=null,V=null,B.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:K,bindFramebuffer:ft,drawBuffers:at,useProgram:yt,setBlending:dt,setMaterial:gt,setFlipSided:Ut,setCullFace:Rt,setLineWidth:ae,setPolygonOffset:Vt,setScissorTest:de,activeTexture:me,bindTexture:Ie,unbindTexture:G,compressedTexImage2D:ln,compressedTexImage3D:ye,texImage2D:T,texImage3D:Y,pixelStorei:ct,getParameter:vt,updateUBOMapping:rt,uniformBlockBinding:ot,texStorage2D:re,texStorage3D:P,texSubImage2D:He,texSubImage3D:Ct,compressedTexSubImage2D:rn,compressedTexSubImage3D:Kt,scissor:St,viewport:Pt,reset:Tt}}function xb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Ua("canvas")}function v(P,T,Y){let vt=1,ct=re(P);if((ct.width>Y||ct.height>Y)&&(vt=Y/Math.max(ct.width,ct.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let St=Math.floor(vt*ct.width),Pt=Math.floor(vt*ct.height);u===void 0&&(u=m(St,Pt));let rt=T?m(St,Pt):u;return rt.width=St,rt.height=Pt,rt.getContext("2d").drawImage(P,0,0,St,Pt),Jt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+Pt+")."),rt}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,Y,vt,ct,St=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pt;vt&&(Pt=t.get("EXT_texture_norm16"),Pt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8),Y===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.R16_EXT),Y===i.SHORT&&Pt&&(rt=Pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8),Y===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RG16_EXT),Y===i.SHORT&&Pt&&(rt=Pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RGB16_EXT),Y===i.SHORT&&Pt&&(rt=Pt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),T===i.RGBA){let ot=St?Fa:Se.getTransfer(ct);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=ot===ke?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RGBA16_EXT),Y===i.SHORT&&Pt&&(rt=Pt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function b(P,T){let Y;return P?T===null||T===Fi||T===fr?Y=i.DEPTH24_STENCIL8:T===hi?Y=i.DEPTH32F_STENCIL8:T===ea&&(Y=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===fr?Y=i.DEPTH_COMPONENT24:T===hi?Y=i.DEPTH_COMPONENT32F:T===ea&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(P){F(P.target)}function k(P){I(P.target)}function F(P){P.removeEventListener("dispose",L),A(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",k),A(P),ht(P)}function V(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):F(T))}p.clear(),d.clear()}function X(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,vt=f.get(Y);if(vt){let ct=vt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&q(P),Object.keys(vt).length===0&&f.delete(Y)}n.remove(P)}function q(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Y=P.source,vt=f.get(Y);delete vt[T.__cacheKey],a.memory.textures--}function ht(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&F(Y),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let St=0;St<T.__webglFramebuffer[ct].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ct][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=P.textures;for(let ct=0,St=vt.length;ct<St;ct++){let Pt=n.get(vt[ct]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(vt[ct])}n.remove(P)}let Z=0;function st(){Z=0}function C(){return Z}function W(P){Z=P}function nt(){let P=Z;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,P}function B(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ut(P,T){let Y=n.get(P);if(P.isVideoTexture&&rn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let vt=P.image;if(vt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function pt(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){gt(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function mt(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){gt(Y,P,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function O(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Ut(Y,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let K={[Es]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},ft={[bn]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},at={[yp]:i.NEVER,[bu]:i.ALWAYS,[vp]:i.LESS,[vu]:i.LEQUAL,[_p]:i.EQUAL,[_u]:i.GEQUAL,[bp]:i.GREATER,[Mp]:i.NOTEQUAL};function yt(P,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===bc||T.magFilter===po||T.magFilter===vi||T.minFilter===Mn||T.minFilter===bc||T.minFilter===po||T.minFilter===vi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ft[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==po&&T.minFilter!==vi||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function bt(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),R(T));let vt=T.source,ct=f.get(vt);ct===void 0&&(ct={},f.set(vt,ct));let St=B(T);if(St!==P.__cacheKey){ct[St]===void 0&&(ct[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[St].usedTimes++;let Pt=ct[P.__cacheKey];Pt!==void 0&&(ct[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&q(T)),P.__cacheKey=St,P.__webglTexture=ct[St].texture}return Y}function Q(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function dt(P,T,Y,vt){let St=P.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,vt,T.data);else{St.sort((U,lt)=>U.start-lt.start);let Pt=0;for(let U=1;U<St.length;U++){let lt=St[Pt],it=St[U],Et=lt.start+lt.count,Mt=Q(it.start,T.width,4),wt=Q(lt.start,T.width,4);it.start<=Et+1&&Mt===wt&&Q(it.start+it.count-1,T.width,4)===Mt?lt.count=Math.max(lt.count,it.start+it.count-lt.start):(++Pt,St[Pt]=it)}St.length=Pt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,lt=St.length;U<lt;U++){let it=St[U],Et=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),wt=Et%T.width,$t=Math.floor(Et/T.width),ge=Mt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,wt,$t,ge,_t,Y,vt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function gt(P,T,Y){let vt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=i.TEXTURE_3D);let ct=bt(P,T),St=T.source;e.bindTexture(vt,P.__webglTexture,i.TEXTURE0+Y);let Pt=n.get(St);if(St.version!==Pt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=Se.getPrimaries(Se.workingColorSpace),Zt=T.colorSpace===Ui?null:Se.getPrimaries(T.colorSpace),fe=T.colorSpace===Ui||_t===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=v(T.image,!1,s.maxTextureSize);ot=Kt(T,ot);let Tt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),lt=M(T.internalFormat,Tt,U,T.normalized,T.colorSpace,T.isVideoTexture);yt(vt,T);let it,Et=T.mipmaps,Mt=T.isVideoTexture!==!0,wt=Pt.__version===void 0||ct===!0,$t=St.dataReady,ge=S(T,ot);if(T.isDepthTexture)lt=b(T.format===cs,T.type),wt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,Tt,U,null));else if(T.isDataTexture)if(Et.length>0){Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ge,lt,Et[0].width,Et[0].height);for(let _t=0,Zt=Et.length;_t<Zt;_t++)it=Et[_t],Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,U,it.data):e.texImage2D(i.TEXTURE_2D,_t,lt,it.width,it.height,0,Tt,U,it.data);T.generateMipmaps=!1}else Mt?(wt&&e.texStorage2D(i.TEXTURE_2D,ge,lt,ot.width,ot.height),$t&&dt(T,ot,Tt,U)):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,Tt,U,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,Et[0].width,Et[0].height,ot.depth);for(let _t=0,Zt=Et.length;_t<Zt;_t++)if(it=Et[_t],T.format!==jn)if(Tt!==null)if(Mt){if($t)if(T.layerUpdates.size>0){let fe=Cu(it.width,it.height,T.format,T.type);for(let Dt of T.layerUpdates){let Ue=it.data.subarray(Dt*fe/it.data.BYTES_PER_ELEMENT,(Dt+1)*fe/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Dt,it.width,it.height,1,Tt,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,ot.depth,Tt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,lt,it.width,it.height,ot.depth,0,it.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,ot.depth,Tt,U,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,lt,it.width,it.height,ot.depth,0,Tt,U,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ge,lt,Et[0].width,Et[0].height);for(let _t=0,Zt=Et.length;_t<Zt;_t++)it=Et[_t],T.format!==jn?Tt!==null?Mt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,lt,it.width,it.height,0,it.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,U,it.data):e.texImage2D(i.TEXTURE_2D,_t,lt,it.width,it.height,0,Tt,U,it.data)}else if(T.isDataArrayTexture)if(Mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,ot.width,ot.height,ot.depth),$t)if(T.layerUpdates.size>0){let _t=Cu(ot.width,ot.height,T.format,T.type);for(let Zt of T.layerUpdates){let fe=ot.data.subarray(Zt*_t/ot.data.BYTES_PER_ELEMENT,(Zt+1)*_t/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,ot.width,ot.height,1,Tt,U,fe)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,U,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,Tt,U,ot.data);else if(T.isData3DTexture)Mt?(wt&&e.texStorage3D(i.TEXTURE_3D,ge,lt,ot.width,ot.height,ot.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,U,ot.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,Tt,U,ot.data);else if(T.isFramebufferTexture){if(wt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ge,lt,ot.width,ot.height);else{let _t=ot.width,Zt=ot.height;for(let fe=0;fe<ge;fe++)e.texImage2D(i.TEXTURE_2D,fe,lt,_t,Zt,0,Tt,U,null),_t>>=1,Zt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),ot.parentNode!==_t){_t.appendChild(ot),d.add(T),_t.onpaint=Zt=>{let fe=Zt.changedElements;for(let Dt of d)fe.includes(Dt.image)&&(Dt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let fe=i.RGBA,Dt=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,fe,Dt,Ue,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Mt&&wt){let _t=re(Et[0]);e.texStorage2D(i.TEXTURE_2D,ge,lt,_t.width,_t.height)}for(let _t=0,Zt=Et.length;_t<Zt;_t++)it=Et[_t],Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt,U,it):e.texImage2D(i.TEXTURE_2D,_t,lt,Tt,U,it);T.generateMipmaps=!1}else if(Mt){if(wt){let _t=re(ot);e.texStorage2D(i.TEXTURE_2D,ge,lt,_t.width,_t.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,U,ot)}else e.texImage2D(i.TEXTURE_2D,0,lt,Tt,U,ot);y(T)&&T.mipmapsAutoUpdate===!0&&_(vt),Pt.__version=St.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ut(P,T,Y){if(T.image.length!==6)return;let vt=bt(P,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let St=n.get(ct);if(ct.version!==St.__version||vt===!0){e.activeTexture(i.TEXTURE0+Y);let Pt=Se.getPrimaries(Se.workingColorSpace),rt=T.colorSpace===Ui?null:Se.getPrimaries(T.colorSpace),ot=T.colorSpace===Ui||Pt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!U?lt[Dt]=v(T.image[Dt],!0,s.maxCubemapSize):lt[Dt]=U?T.image[Dt].image:T.image[Dt],lt[Dt]=Kt(T,lt[Dt]);let it=lt[0],Et=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),wt=M(T.internalFormat,Et,Mt,T.normalized,T.colorSpace),$t=T.isVideoTexture!==!0,ge=St.__version===void 0||vt===!0,_t=ct.dataReady,Zt=S(T,it);yt(i.TEXTURE_CUBE_MAP,T);let fe;if(T.isDepthTexture){if(wt=b(T.format===cs,T.type),ge)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,it.width,it.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,wt,it.width,it.height,0,Et,Mt,null)}else if(Tt){$t&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,wt,it.width,it.height);for(let Dt=0;Dt<6;Dt++){fe=lt[Dt].mipmaps;for(let Ue=0;Ue<fe.length;Ue++){let yn=fe[Ue];T.format!==jn?Et!==null?$t?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,0,0,yn.width,yn.height,Et,yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,wt,yn.width,yn.height,0,yn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,0,0,yn.width,yn.height,Et,Mt,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,wt,yn.width,yn.height,0,Et,Mt,yn.data)}}}else{if(fe=T.mipmaps,$t&&ge){fe.length>0&&Zt++;let Dt=re(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,wt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(U){$t?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,lt[Dt].width,lt[Dt].height,Et,Mt,lt[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,wt,lt[Dt].width,lt[Dt].height,0,Et,Mt,lt[Dt].data);for(let Ue=0;Ue<fe.length;Ue++){let ys=fe[Ue].image[Dt].image;$t?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,0,0,ys.width,ys.height,Et,Mt,ys.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,wt,ys.width,ys.height,0,Et,Mt,ys.data)}}else{$t?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Et,Mt,lt[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,wt,Et,Mt,lt[Dt]);for(let Ue=0;Ue<fe.length;Ue++){let yn=fe[Ue];$t?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,0,0,Et,Mt,yn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,wt,Et,Mt,yn.image[Dt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),St.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,Y,vt,ct,St){let Pt=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),ot=M(Y.internalFormat,Pt,rt,Y.normalized,Y.colorSpace),Tt=n.get(T),U=n.get(Y);if(U.__renderTarget=T,!Tt.__hasExternalTextures){let lt=Math.max(1,T.width>>St),it=Math.max(1,T.height>>St);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,St,ot,lt,it,T.depth,0,Pt,rt,null):e.texImage2D(ct,St,ot,lt,it,0,Pt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,U.__webglTexture,0,He(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,U.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let vt=T.depthTexture,ct=vt&&vt.isDepthTexture?vt.type:null,St=b(T.stencilBuffer,ct),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),St,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{let vt=T.textures;for(let ct=0;ct<vt.length;ct++){let St=vt[ct],Pt=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),ot=M(St.internalFormat,Pt,rt,St.normalized,St.colorSpace);Ct(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),ot,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,T,Y){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(T.depthTexture);ct.__renderTarget=T;let St=vt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),vt?O(T.depthTexture,0):ut(T.depthTexture,0);let Pt=ct.__webglTexture,rt=He(T),ot=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=T.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===os)Ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Pt,0);else if(T.depthTexture.format===cs)Ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let vt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",ct)};vt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=vt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let vt=0;vt<6;vt++)Vt(T.__webglFramebuffer[vt],P,vt);else P.texture.mipmaps.length>0?Vt(T.__webglFramebuffer[0],P,0):Vt(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=i.createRenderbuffer(),ae(T.__webglDepthbuffer[vt],P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ae(T.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,T,Y){let vt=n.get(P);T!==void 0&&Rt(vt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&de(P)}function Ie(P){let T=P.texture,Y=n.get(P),vt=n.get(T);P.addEventListener("dispose",k),R(P);let ct=P.textures,St=P.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=T.version,a.memory.textures++),St){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let ot=0;ot<T.mipmaps.length;ot++)Y.__webglFramebuffer[rt][ot]=i.createFramebuffer()}else Y.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let rt=0,ot=ct.length;rt<ot;rt++){let Tt=n.get(ct[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ct(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<ct.length;rt++){let ot=ct[rt];Y.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);let Tt=r.convert(ot.format,ot.colorSpace),U=r.convert(ot.type),lt=M(ot.internalFormat,Tt,U,ot.normalized,ot.colorSpace,P.isXRRenderTarget===!0),it=He(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),yt(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Rt(Y.__webglFramebuffer[rt][ot],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else Rt(Y.__webglFramebuffer[rt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);y(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let rt=0,ot=ct.length;rt<ot;rt++){let Tt=ct[rt],U=n.get(Tt),lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,U.__webglTexture),yt(lt,Tt),Rt(Y.__webglFramebuffer,P,Tt,i.COLOR_ATTACHMENT0+rt,lt,0),y(Tt)&&_(lt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,vt.__webglTexture),yt(rt,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Rt(Y.__webglFramebuffer[ot],P,T,i.COLOR_ATTACHMENT0,rt,ot);else Rt(Y.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,rt,0);y(T)?_(rt):T.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&de(P)}function G(P){let T=P.textures;for(let Y=0,vt=T.length;Y<vt;Y++){let ct=T[Y];if(y(ct)&&ct.mipmapsAutoUpdate===!0){let St=w(P),Pt=n.get(ct).__webglTexture;e.bindTexture(St,Pt),_(St),e.unbindTexture()}}}let ln=[];function ye(P){if(P.samples>0){if(Ct(P)===!1){let T=P.textures,Y=P.width,vt=P.height,ct=i.COLOR_BUFFER_BIT,St=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),rt=T.length>1;if(rt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let U=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Y,vt,0,0,Y,vt,ct,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ln.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let U=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function He(P){return Math.min(s.maxSamples,P.samples)}function Ct(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rn(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Kt(P,T){let Y=P.colorSpace,vt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ka&&Y!==Ui&&(Se.getTransfer(Y)===ke?(vt!==jn||ct!==on)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Y)),T}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=st,this.getTextureUnits=C,this.setTextureUnits=W,this.setTexture2D=ut,this.setTexture2DArray=pt,this.setTexture3D=mt,this.setTextureCube=O,this.rebindTextures=me,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Ct,this.dispose=V}function yb(i,t){function e(n,s=Ui){let r,a=Se.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===pu)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===yu)return i.RGB;if(n===jn)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===yo)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===kc||n===Fc||n===Uc||n===vo||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===Kc||n===Jc||n===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===_o||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:vb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Vu,m={},v=e.getContextAttributes(),y=null,_=null,w=[],M=[],b=new xt,S=null,R=null,A=new en;A.viewport=new Le;let L=new en;L.viewport=new Le;let k=[A,L],F=new fc,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ut=w[B];return ut===void 0&&(ut=new Wr,w[B]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(B){let ut=w[B];return ut===void 0&&(ut=new Wr,w[B]=ut),ut.getGripSpace()},this.getHand=function(B){let ut=w[B];return ut===void 0&&(ut=new Wr,w[B]=ut),ut.getHandSpace()};function X(B){let ut=M.indexOf(B.inputSource);if(ut===-1)return;let pt=w[ut];pt!==void 0&&(pt.update(B.inputSource,B.frame,c||a),pt.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ht);for(let B=0;B<w.length;B++){let ut=M[B];ut!==null&&(M[B]=null,w[B].disconnect(ut))}I=null,V=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,_=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,mt=null,O=null;v.depth&&(O=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?cs:os,mt=v.stencil?fr:Fi);let K={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ke(u.textureWidth,u.textureHeight,{format:jn,type:on,depthTexture:new Ni(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ke(f.framebufferWidth,f.framebufferHeight,{format:jn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(B){for(let ut=0;ut<B.removed.length;ut++){let pt=B.removed[ut],mt=M.indexOf(pt);mt>=0&&(M[mt]=null,w[mt].disconnect(pt))}for(let ut=0;ut<B.added.length;ut++){let pt=B.added[ut],mt=M.indexOf(pt);if(mt===-1){for(let K=0;K<w.length;K++)if(K>=M.length){M.push(pt),mt=K;break}else if(M[K]===null){M[K]=pt,mt=K;break}if(mt===-1)break}let O=w[mt];O&&O.connect(pt)}}function Z(B,ut){ut===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ut.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let ut=B.near,pt=B.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),F.near=L.near=A.near=ut,F.far=L.far=A.far=pt,(I!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,V=F.far),F.layers.mask=B.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let mt=B.parent,O=F.cameras;Z(F,mt);for(let K=0;K<O.length;K++)Z(O[K],mt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),st(B,F,mt)};function st(B,ut,pt){pt===null?B.matrix.copy(ut.matrixWorld):(B.matrix.copy(pt.matrixWorld),B.matrix.invert(),B.matrix.multiply(ut.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ut.projectionMatrix),B.projectionMatrixInverse.copy(ut.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Gl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(B){return m[B]};let C=null;function W(B,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let mt=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,mt=!0);for(let at=0;at<pt.length;at++){let yt=pt[at],bt=null;if(f!==null)bt=f.getViewport(yt);else{let dt=d.getViewSubImage(u,yt);bt=dt.viewport,at===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let Q=k[at];Q===void 0&&(Q=new en,Q.layers.enable(at),Q.viewport=new Le,k[at]=Q),Q.matrix.fromArray(yt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(yt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(bt.x,bt.y,bt.width,bt.height),at===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),mt===!0&&F.cameras.push(Q)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let at=d.getDepthInformation(pt[0]);at&&at.isValid&&at.texture&&g.init(at,s.renderState)}if(O&&O.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let at=0;at<pt.length;at++){let yt=pt[at].camera;if(yt){let bt=m[yt];bt||(bt=new Ya,m[yt]=bt);let Q=d.getCameraImage(yt);bt.sourceTexture=Q}}}}for(let pt=0;pt<w.length;pt++){let mt=M[pt],O=w[pt];mt!==null&&O!==void 0&&O.update(mt,ut,c||a)}C&&C(B,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let nt=new sm;nt.setAnimationLoop(W),this.setAnimationLoop=function(B){C=B},this.dispose=function(){}}},bb=new ee,pm=new oe;pm.set(-1,0,0,0,1,0,0,0,1);function Mb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sb(i,t,e,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let y=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,b=_.length;M<b;M++){let S=_[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,w){if(u(v,y,_,w)===!0){let M=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let R=0;R<b.length;R++){let A=b[R],L=x(A,!0);d(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function u(v,y,_,w){let M=v.value,b=y+"_"+_;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],R=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(R=!0);return R}return f(M,w,b)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let w=y[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let b=0,S=y.length;b<S;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,L=R.length;A<L;A++){let k=R[A],F=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(y[b])||Array.isArray(k.value),V=_;for(let q=0,ht=F.length;q<ht;q++){let Z=F[q],st=x(Z,I),C=_%w,W=C%st.boundary,nt=C+W;_+=W,nt!==0&&w-nt<st.storage&&(_+=w-nt),q===0&&(V=_),_+=st.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((_-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let M=_%w;return M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Tb(){return qi===null&&(qi=new As(wb,16,16,Ns,_i),qi.name="DFG_LUT",qi.minFilter=Mn,qi.magFilter=Mn,qi.wrapS=Nn,qi.wrapT=Nn,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var oh=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=on}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Rc,Ac,Ec]),m=new Set([on,Fi,ea,fr,Sc,wc]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,k=null,F=null,I=null,V=null;this._outputColorSpace=tn;let X=0,q=0,ht=null,Z=-1,st=null,C=new Le,W=new Le,nt=null,B=new Wt(0),ut=0,pt=e.width,mt=e.height,O=1,K=null,ft=null,at=new Le(0,0,pt,mt),yt=new Le(0,0,pt,mt),bt=!1,Q=new Rs,dt=new ql,gt=!1,Ut=!1,Rt=new ee,ae=new D,Vt=new Le,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ie(){return ht===null?O:1}let G=n;function ln(E,z){return e.getContext(E,z)}let ye,He,Ct,rn,Kt,re,P,T,Y,vt,ct,St,Pt,rt,ot,Tt,U,lt,it,Et,Mt,wt,$t;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let z="webgl2";if(G=ln(z,E),G===null)throw ln(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),se("WebGLRenderer: "+E.message),E}function ge(){ye=new F2(G),ye.init(),Mt=new yb(G,ye),He=new T2(G,ye,t,Mt),Ct=new gb(G,ye),He.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),F=G.createFramebuffer(),I=G.createFramebuffer(),V=G.createFramebuffer(),rn=new B2(G),Kt=new nb,re=new xb(G,ye,Ct,Kt,He,Mt,rn),P=new k2(A),T=new Hx(G),wt=new S2(G,T),Y=new U2(G,T,rn,wt),vt=new H2(G,Y,T,wt,rn),lt=new z2(G,He,re),ot=new E2(Kt),ct=new eb(A,P,ye,He,wt,ot),St=new Mb(A,Kt),Pt=new sb,rt=new hb(ye),U=new M2(A,P,Ct,vt,p,l),Tt=new mb(A,vt,He),$t=new Sb(G,rn,He,Ct),it=new w2(G,ye,rn),Et=new O2(G,ye,rn),rn.programs=ct.programs,A.capabilities=He,A.extensions=ye,A.properties=Kt,A.renderLists=Pt,A.shadowMap=Tt,A.state=Ct,A.info=rn}x!==on&&(R=new V2(x,e.width,e.height,o,s,r));let _t=new Wu(A,G);this.xr=_t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(pt,mt,!1))},this.getSize=function(E){return E.set(pt,mt)},this.setSize=function(E,z,et=!0){if(_t.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=E,mt=z,e.width=Math.floor(E*O),e.height=Math.floor(z*O),et===!0&&(e.style.width=E+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(pt*O,mt*O).floor()},this.setDrawingBufferSize=function(E,z,et){pt=E,mt=z,O=et,e.width=Math.floor(E*et),e.height=Math.floor(z*et),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===on){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,z,et,$){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,z,et,$),Ct.viewport(C.copy(at).multiplyScalar(Ie()).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,z,et,$){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,z,et,$),Ct.scissor(W.copy(yt).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(E){Ct.setScissorTest(bt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,et=!0){let $=0;if(E){let J=!1;if(ht!==null){let It=ht.texture.format;J=g.has(It)}if(J){let It=ht.texture.type,zt=m.has(It),At=U.getClearColor(),kt=U.getClearAlpha(),qt=At.r,he=At.g,be=At.b;zt?(v[0]=qt,v[1]=he,v[2]=be,v[3]=kt,G.clearBufferuiv(G.COLOR,0,v)):(y[0]=qt,y[1]=he,y[2]=be,y[3]=kt,G.clearBufferiv(G.COLOR,0,y))}else $|=G.COLOR_BUFFER_BIT}z&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),U.dispose(),Pt.dispose(),rt.dispose(),re.dispose(),Kt.dispose(),P.dispose(),vt.dispose(),Y.dispose(),wt.dispose(),$t.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Qd),_t.removeEventListener("sessionend",tf),Xs.stop()};function Zt(E){E.preventDefault(),Su("WebGLRenderer: Context Lost."),L=!0}function fe(){Su("WebGLRenderer: Context Restored."),L=!1;let E=rn.autoReset,z=Tt.enabled,et=Tt.autoUpdate,$=Tt.needsUpdate,J=Tt.type;ge(),rn.autoReset=E,Tt.enabled=z,Tt.autoUpdate=et,Tt.needsUpdate=$,Tt.type=J}function Dt(E){se("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ue(E){let z=E.target;z.removeEventListener("dispose",Ue),yn(z)}function yn(E){ys(E),Kt.remove(E)}function ys(E){let z=Kt.get(E).programs;z!==void 0&&(z.forEach(function(et){ct.releaseProgram(et)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,et,$,J,It){z===null&&(z=de);let zt=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=x1(E,z,et,$,J);Ct.setMaterial($,zt);let kt=et.index,qt=1;if($.wireframe===!0){if(kt=Y.getWireframeAttribute(et),kt===void 0)return;qt=2}let he=et.drawRange,be=et.attributes.position,Ht=he.start*qt,Me=(he.start+he.count)*qt;It!==null&&(Ht=Math.max(Ht,It.start*qt),Me=Math.min(Me,(It.start+It.count)*qt)),kt!==null?(Ht=Math.max(Ht,0),Me=Math.min(Me,kt.count)):be!=null&&(Ht=Math.max(Ht,0),Me=Math.min(Me,be.count));let cn=Me-Ht;if(cn<0||cn===1/0)return;wt.setup(J,$,At,et,kt);let We,Ge=it;if(kt!==null&&(We=T.get(kt),Ge=Et,Ge.setIndex(We)),J.isMesh)$.wireframe===!0?(Ct.setLineWidth($.wireframeLinewidth*Ie()),Ge.setMode(G.LINES)):Ge.setMode(G.TRIANGLES);else if(J.isLine){let Pn=$.linewidth;Pn===void 0&&(Pn=1),Ct.setLineWidth(Pn*Ie()),J.isLineSegments?Ge.setMode(G.LINES):J.isLineLoop?Ge.setMode(G.LINE_LOOP):Ge.setMode(G.LINE_STRIP)}else J.isPoints?Ge.setMode(G.POINTS):J.isSprite&&Ge.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ge.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Pn=J._multiDrawStarts,Gt=J._multiDrawCounts,$n=J._multiDrawCount,De=kt?T.get(kt).bytesPerElement:1,qs=Kt.get($).currentProgram.getUniforms();for(let In=0;In<$n;In++)qs.setValue(G,"_gl_DrawID",In),Ge.render(Pn[In]/De,Gt[In])}else if(J.isInstancedMesh)Ge.renderInstances(Ht,cn,J.count);else if(et.isInstancedBufferGeometry){let Pn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Gt=Math.min(et.instanceCount,Pn);Ge.renderInstances(Ht,cn,Gt)}else Ge.render(Ht,cn)};function jd(E,z,et,$){k!==null&&E.isNodeMaterial&&k.setObject($,E),gt===!0&&ot.setState(E,et,!1),E.transparent===!0&&E.side===wn&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,Ma(E,z,$),E.side=Ls,E.needsUpdate=!0,Ma(E,z,$),E.side=wn):Ma(E,z,$)}this.compile=function(E,z,et=null){et===null&&(et=E),k!==null&&k.renderStart(E,z,et),M=rt.get(et),M.init(z),S.push(M),et.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),E!==et&&E.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Ut),gt===!0&&ot.setGlobalState(this.clippingPlanes,z),k!==null&&Tt.render(M.state.shadowsArray,et,z);let $=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let It=J.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let At=It[zt];jd(At,et,z,J),$.add(At)}else jd(It,et,z,J),$.add(It)}),M=S.pop(),k!==null&&k.renderEnd(),$},this.compileAsync=function(E,z,et=null){let $=this.compile(E,z,et);return new Promise(J=>{function It(){if($.forEach(function(zt){let kt=Kt.get(zt).currentProgram;(kt===void 0||kt.isReady())&&$.delete(zt)}),$.size===0){J(E);return}setTimeout(It,10)}ye.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let f0=null;function m1(E){f0&&f0(E)}function Qd(){Xs.stop()}function tf(){Xs.start()}let Xs=new sm;Xs.setAnimationLoop(m1),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(E){f0=E,_t.setAnimationLoop(E),E===null?Xs.stop():Xs.start()},_t.addEventListener("sessionstart",Qd),_t.addEventListener("sessionend",tf),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(E,z);let et=_t.enabled===!0&&_t.isPresenting===!0,$=R!==null&&(ht===null||et)&&R.begin(A,ht);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(z),z=_t.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,ht),M=rt.get(E,S.length),M.init(z),M.state.textureUnits=re.getTextureUnits(),S.push(M),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?dt.setFromArrayCamera(z):Q.setFromProjectionMatrix(Rt,gi,z.reversedDepth),Ut=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Ut),w=Pt.get(E,b.length),w.init(),b.push(w),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&p0(zt,z,-1/0,A.sortObjects)}p0(E,z,0,A.sortObjects),w.finish(),k!==null&&k.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(K,ft),me=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,me&&U.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ot.beginShadows();let J=M.state.shadowsArray;if(Tt.render(J,E,z),gt===!0&&ot.endShadows(),($&&R.hasRenderPass())===!1){let zt=w.opaque,At=w.transmissive;if(M.setupLights(),z.isArrayCamera){let kt=z.cameras;if(At.length>0)for(let qt=0,he=kt.length;qt<he;qt++){let be=kt[qt];nf(zt,At,E,be)}me&&U.render(E);for(let qt=0,he=kt.length;qt<he;qt++){let be=kt[qt];ef(w,E,be,be.viewport)}}else At.length>0&&nf(zt,At,E,z),me&&U.render(E),ef(w,E,z)}ht!==null&&q===0&&(re.updateMultisampleRenderTarget(ht),re.updateRenderTargetMipmap(ht)),$&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),wt.resetDefaultState(),Z=-1,st=null,S.pop(),S.length>0?(M=S[S.length-1],re.setTextureUnits(M.state.textureUnits),gt===!0&&ot.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,k!==null&&k.renderEnd()};function p0(E,z,et,$){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let zt=z.isArrayCamera?dt:Q;if(!E.frustumCulled||E.intersectsFrustum(zt)){$&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let At=vt.update(E),kt=E.material;kt.visible&&w.push(E,At,kt,et,Vt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let zt=z.isArrayCamera?dt:Q;if(!E.frustumCulled||E.intersectsFrustum(zt)){let At=vt.update(E),kt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Vt.copy(At.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(kt)){let qt=At.groups;for(let he=0,be=qt.length;he<be;he++){let Ht=qt[he],Me=kt[Ht.materialIndex];Me&&Me.visible&&w.push(E,At,Me,et,Vt.z,Ht,z)}}else kt.visible&&w.push(E,At,kt,et,Vt.z,null,z)}}}let It=E.children;for(let zt=0,At=It.length;zt<At;zt++)p0(It[zt],z,et,$)}function ef(E,z,et,$){let{opaque:J,transmissive:It,transparent:zt}=E;M.setupLightsView(et),gt===!0&&ot.setGlobalState(A.clippingPlanes,et),$&&Ct.viewport(C.copy($)),J.length>0&&il(J,z,et),It.length>0&&il(It,z,et),zt.length>0&&il(zt,z,et),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function nf(E,z,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Ht=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Ke(1,1,{generateMipmaps:!0,type:Ht?_i:on,minFilter:vi,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let It=M.state.transmissionRenderTarget[$.id],zt=$.viewport||C;It.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),kt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(B),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),me&&U.render(et);let he=A.toneMapping;A.toneMapping=Xi;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),gt===!0&&ot.setGlobalState(A.clippingPlanes,$),il(E,et,$),re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Me=0,cn=z.length;Me<cn;Me++){let We=z[Me],{object:Ge,geometry:Pn,material:Gt,group:$n}=We;if(Gt.side===wn&&Ge.layers.test($.layers)){let De=Gt.side;Gt.side=Sn,Gt.needsUpdate=!0,sf(Ge,et,$,Pn,Gt,$n),Gt.side=De,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It))}A.setRenderTarget(At,kt,qt),A.setClearColor(B,ut),be!==void 0&&($.viewport=be),A.toneMapping=he}function il(E,z,et){let $=z.isScene===!0?z.overrideMaterial:null;for(let J=0,It=E.length;J<It;J++){let zt=E[J],{object:At,geometry:kt,group:qt}=zt,he=zt.material;he.allowOverride===!0&&$!==null&&(he=$),At.layers.test(et.layers)&&sf(At,z,et,kt,he,qt)}}function sf(E,z,et,$,J,It){k!==null&&J.isNodeMaterial&&k.setObject(E,J),E.onBeforeRender(A,z,et,$,J,It),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(A,z,et,$,E,It),J.transparent===!0&&J.side===wn&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,A.renderBufferDirect(et,z,$,J,E,It),J.side=Ls,J.needsUpdate=!0,A.renderBufferDirect(et,z,$,J,E,It),J.side=wn):A.renderBufferDirect(et,z,$,J,E,It),E.onAfterRender(A,z,et,$,J,It)}function rf(E){let z=0;for(let et of E)et.texture!==null&&z++;return z}function Ma(E,z,et){z.isScene!==!0&&(z=de);let $=Kt.get(E),J=M.state.lights,It=M.state.shadowsArray,zt=J.state.version,At=ct.getParameters(E,J.state,It,z,et,M.state.lightProbeGridArray),kt=ct.getProgramCacheKey(At),qt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let he=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=P.get(E.envMap||$.environment,he),$.envMapRotation=$.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",Ue),qt=new Map,$.programs=qt,$.programVariants=new Map);let be=qt.get(kt);if(be!==void 0){if($.currentProgram===be&&$.lightsStateVersion===zt)return of(E,At),be}else At.uniforms=ct.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,et,At),E.onBeforeCompile(At,A),be=ct.acquireProgram(At,kt),qt.set(kt,be),$.uniforms=At.uniforms;let Ht=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=ot.uniform),of(E,At),$.needsLights=v1(E),$.lightsStateVersion=zt,$.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.lightProbe.value=J.state.probe,Ht.sunLights.value=J.state.sun,Ht.sunLightShadows.value=J.state.sunShadow,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.sunShadowMatrix.value=J.state.sunShadowMatrix,Ht.sunShadowCascade.value=J.state.sunShadowCascade,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=rf(M.state.lightProbeGridArray),$.currentProgram=be,$.uniformsList=null,be}function g1(E,z,et,$,J){let It=Kt.get(E),zt=It.currentProgram.id+","+$+","+J,At=It.programVariants.get(zt);return At===void 0?(At=Ma(E,z,et),It.programVariants.set(zt,At)):(It.currentProgram=At,It.uniformsList=null,It.outputColorSpace=$,It.toneMapping=J),At}function af(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=na.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function of(E,z){let et=Kt.get(E);et.outputColorSpace=z.outputColorSpace,et.batching=z.batching,et.batchingColor=z.batchingColor,et.instancing=z.instancing,et.instancingColor=z.instancingColor,et.instancingMorph=z.instancingMorph,et.skinning=z.skinning,et.morphTargets=z.morphTargets,et.morphNormals=z.morphNormals,et.morphColors=z.morphColors,et.morphTargetsCount=z.morphTargetsCount,et.numClippingPlanes=z.numClippingPlanes,et.numIntersection=z.numClipIntersection,et.vertexAlphas=z.vertexAlphas,et.vertexTangents=z.vertexTangents,et.toneMapping=z.toneMapping}function x1(E,z,et,$,J){z.isScene!==!0&&(z=de),re.resetTextureUnits();let It=z.fog,zt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,At=ht===null?A.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Se.workingColorSpace,kt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qt=P.get($.envMap||zt,kt),he=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,be=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!et.morphAttributes.position,Me=!!et.morphAttributes.normal,cn=!!et.morphAttributes.color,We=Xi;$.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(We=A.toneMapping);let Ge=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Pn=Ge!==void 0?Ge.length:0,Gt=Kt.get($),$n=M.state.lights;if(gt===!0&&(Ut===!0||E!==st)){let Qe=E===st&&$.id===Z;ot.setState($,E,Qe)}let De=!1,qs=!1;$.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==$n.state.version||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==qt||$.fog===!0&&Gt.fog!==It||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ot.numPlanes||Gt.numIntersection!==ot.numIntersection)||Gt.vertexAlphas!==he||Gt.vertexTangents!==be||Gt.morphTargets!==Ht||Gt.morphNormals!==Me||Gt.morphColors!==cn||Gt.morphTargetsCount!==Pn||Gt.numLightProbeGrids!==rf(M.state.lightProbeGridArray)?De=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==We)&&(qs=!0):(De=!0,Gt.__version=$.version);let In=Gt.currentProgram;(De===!0||qs===!0)&&(In=qs===!0?g1($,z,J,At,We):Ma($,z,J),k&&$.isNodeMaterial&&k.onUpdateProgram($,In,Gt));let sl=!1,vs=!1,$s=!1,Ae=In.getUniforms(),An=Gt.uniforms;if(Ct.useProgram(In.program)&&(sl=!0,vs=!0,$s=!0),$.id!==Z&&(Z=$.id,vs=!0),sl||st!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(G,"projectionMatrix",E.projectionMatrix),Ae.setValue(G,"viewMatrix",E.matrixWorldInverse);let vn=Ae.map.cameraPosition;vn!==void 0&&vn.setValue(G,ae.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Ae.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),st!==E&&(st=E,vs=!0,$s=!0)}if(Gt.needsLights&&($n.state.sunShadowMap.length>0&&Ae.setValue(G,"sunShadowMap",$n.state.sunShadowMap,re),$n.state.directionalShadowMap.length>0&&Ae.setValue(G,"directionalShadowMap",$n.state.directionalShadowMap,re),$n.state.spotShadowMap.length>0&&Ae.setValue(G,"spotShadowMap",$n.state.spotShadowMap,re),$n.state.pointShadowMap.length>0&&Ae.setValue(G,"pointShadowMap",$n.state.pointShadowMap,re)),J.isSkinnedMesh){Ae.setOptional(G,J,"bindMatrix"),Ae.setOptional(G,J,"bindMatrixInverse");let Qe=J.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ae.setValue(G,"boneTexture",Qe.boneTexture,re))}J.isBatchedMesh&&(Ae.setOptional(G,J,"batchingTexture"),Ae.setValue(G,"batchingTexture",J._matricesTexture,re),Ae.setOptional(G,J,"batchingIdTexture"),Ae.setValue(G,"batchingIdTexture",J._indirectTexture,re),Ae.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Ae.setValue(G,"batchingColorTexture",J._colorsTexture,re));let Ci=et.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&lt.update(J,et,In),(vs||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,Ae.setValue(G,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=Tb()),vs){if(Ae.setValue(G,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&y1(An,$s),It&&$.fog===!0&&St.refreshFogUniforms(An,It),St.refreshMaterialUniforms(An,$,O,mt,M.state.transmissionRenderTarget[E.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Qe=_,vn=0;for(let ts of M.state.lightProbeGridArray)ts.texture!==null&&(Qe.textures[vn]=ts.texture,Qe.min[vn]=ts.boundingBox.min,Qe.max[vn]=ts.boundingBox.max,Qe.resolution[vn]=ts.resolution,vn++);for(let ts in Qe)Qe[ts].length=vn;An.probesSH.value=Qe.textures,An.probesMin.value=Qe.min,An.probesMax.value=Qe.max,An.probesResolution.value=Qe.resolution}na.upload(G,af(Gt),An,re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(na.upload(G,af(Gt),An,re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(G,"center",J.center),Ae.setValue(G,"modelViewMatrix",J.modelViewMatrix),Ae.setValue(G,"normalMatrix",J.normalMatrix),Ae.setValue(G,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let Qe=$.uniformsGroups;for(let vn=0,ts=Qe.length;vn<ts;vn++){let cf=Qe[vn];$t.update(cf,In),$t.bind(cf,In)}}return In}function y1(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function v1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(E,z,et){let $=Kt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Kt.get(E.texture).__webglTexture=z,Kt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let et=Kt.get(E);et.__webglFramebuffer=z,et.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,et=0){ht=E,X=z,q=et;let $=null,J=!1,It=!1;if(E){let At=Kt.get(E);if(At.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),C.copy(E.viewport),W.copy(E.scissor),nt=E.scissorTest,Ct.viewport(C),Ct.scissor(W),Ct.setScissorTest(nt),Z=-1;return}else if(At.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(At.__hasExternalTextures)re.rebindTextures(E,Kt.get(E.texture).__webglTexture,Kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let he=E.depthTexture;if(At.__boundDepthTexture!==he){if(he!==null&&Kt.has(he)&&(E.width!==he.image.width||E.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);let qt=Kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?$=qt[z][et]:$=qt[z],J=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?$=Kt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[et]:$=qt,C.copy(E.viewport),W.copy(E.scissor),nt=E.scissorTest}else C.copy(at).multiplyScalar(O).floor(),W.copy(yt).multiplyScalar(O).floor(),nt=bt;if(et!==0&&($=F),Ct.bindFramebuffer(G.FRAMEBUFFER,$)&&Ct.drawBuffers(E,$),Ct.viewport(C),Ct.scissor(W),Ct.setScissorTest(nt),J){let At=Kt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,et)}else if(It){let At=z;for(let kt=0;kt<E.textures.length;kt++){let qt=Kt.get(E.textures[kt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+kt,qt.__webglTexture,et,At)}}else if(E!==null&&et!==0){let At=Kt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,et)}Z=-1};function lf(E){let z=Kt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=He.textureFormatReadable(E.format),z.__typeReadable=He.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,et,$,J,It,zt,At=0){if(!(E&&E.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(kt=kt[zt],Array.isArray(kt)&&(kt=kt[0])),kt){Ct.bindFramebuffer(G.FRAMEBUFFER,kt);try{let qt=E.textures[At],he=qt.format,be=qt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=lf(qt);if(Ht.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-$&&et>=0&&et<=E.height-J&&G.readPixels(z,et,$,J,Mt.convert(he),Mt.convert(be),It)}finally{let qt=ht!==null?Kt.get(ht).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,z,et,$,J,It,zt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(kt=kt[zt],Array.isArray(kt)&&(kt=kt[0])),kt)if(z>=0&&z<=E.width-$&&et>=0&&et<=E.height-J){Ct.bindFramebuffer(G.FRAMEBUFFER,kt);let qt=E.textures[At],he=qt.format,be=qt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=lf(qt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Me),G.bufferData(G.PIXEL_PACK_BUFFER,It.byteLength,G.STREAM_READ),G.readPixels(z,et,$,J,Mt.convert(he),Mt.convert(be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let cn=ht!==null?Kt.get(ht).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,cn);let We=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ep(G,We,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Me),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,It),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Me),G.deleteSync(We),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,et=0){let $=Math.pow(2,-et),J=Math.floor(E.image.width*$),It=Math.floor(E.image.height*$),zt=z!==null?z.x:0,At=z!==null?z.y:0;re.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,zt,At,J,It),Ct.unbindTexture()},this.copyTextureToTexture=function(E,z,et=null,$=null,J=0,It=0){let zt,At,kt,qt,he,be,Ht,Me,cn,We=E.isCompressedTexture?E.mipmaps[It]:E.image;if(et!==null)zt=et.max.x-et.min.x,At=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,qt=et.min.x,he=et.min.y,be=et.isBox3?et.min.z:0;else{let Ae=Math.pow(2,-J);zt=Math.floor(We.width*Ae),At=Math.floor(We.height*Ae),E.isDataArrayTexture?kt=We.depth:E.isData3DTexture?kt=Math.floor(We.depth*Ae):kt=1,qt=0,he=0,be=0}$!==null?(Ht=$.x,Me=$.y,cn=$.z):(Ht=0,Me=0,cn=0);let Ge=Mt.convert(z.format),Pn=Mt.convert(z.type),Gt;z.isData3DTexture?(re.setTexture3D(z,0),Gt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(re.setTexture2DArray(z,0),Gt=G.TEXTURE_2D_ARRAY):(re.setTexture2D(z,0),Gt=G.TEXTURE_2D),Ct.activeTexture(G.TEXTURE0),Ct.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Ct.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ct.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let $n=Ct.getParameter(G.UNPACK_ROW_LENGTH),De=Ct.getParameter(G.UNPACK_IMAGE_HEIGHT),qs=Ct.getParameter(G.UNPACK_SKIP_PIXELS),In=Ct.getParameter(G.UNPACK_SKIP_ROWS),sl=Ct.getParameter(G.UNPACK_SKIP_IMAGES);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,We.width),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,We.height),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,qt),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,he),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,be);let vs=E.isDataArrayTexture||E.isData3DTexture,$s=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ae=Kt.get(E),An=Kt.get(z),Ci=Kt.get(Ae.__renderTarget),Qe=Kt.get(An.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Ci.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let vn=0;vn<kt;vn++)vs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(E).__webglTexture,J,be+vn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(z).__webglTexture,It,cn+vn)),G.blitFramebuffer(qt,he,qt+zt,he+At,Ht,Me,Ht+zt,Me+At,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Kt.has(E)){let Ae=Kt.get(E),An=Kt.get(z);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,I),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let Ci=0;Ci<kt;Ci++)vs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.__webglTexture,J,be+Ci):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,J),$s?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,An.__webglTexture,It,cn+Ci):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,An.__webglTexture,It),J!==0?G.blitFramebuffer(qt,he,qt+zt,he+At,Ht,Me,Ht+zt,Me+At,G.COLOR_BUFFER_BIT,G.NEAREST):$s?G.copyTexSubImage3D(Gt,It,Ht,Me,cn+Ci,qt,he,zt,At):G.copyTexSubImage2D(Gt,It,Ht,Me,qt,he,zt,At);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else $s?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Gt,It,Ht,Me,cn,zt,At,kt,Ge,Pn,We.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,It,Ht,Me,cn,zt,At,kt,Ge,We.data):G.texSubImage3D(Gt,It,Ht,Me,cn,zt,At,kt,Ge,Pn,We):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,It,Ht,Me,zt,At,Ge,Pn,We.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,It,Ht,Me,We.width,We.height,Ge,We.data):G.texSubImage2D(G.TEXTURE_2D,It,Ht,Me,zt,At,Ge,Pn,We);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,$n),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,De),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,qs),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,In),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,sl),It===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Gt),Ct.unbindTexture()},this.initRenderTarget=function(E){Kt.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){X=0,q=0,ht=null,Ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var ui=new Set,Te={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Bn=new Set,Xu=null,mm=()=>{};function gm(i){mm=i}function xm(i){Xu=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ui.has(t.code)||Bn.add(t.code),ui.add(t.code),mm(t))}),addEventListener("keyup",t=>ui.delete(t.code)),addEventListener("blur",()=>{ui.clear(),Te.down=Te.right=!1}),addEventListener("mousemove",t=>{Te.locked&&(Te.dx+=t.movementX,Te.dy+=t.movementY)}),addEventListener("mousedown",t=>{Te.locked&&(t.button===0&&(Te.down=!0,Te.pressed=!0),t.button===2&&(Te.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(Te.down=!1),t.button===2&&(Te.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{Te.locked=document.pointerLockElement===Xu,Te.locked||(Te.down=Te.right=!1)})}function qu(){try{let i=Xu.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function $u(){document.pointerLockElement&&document.exitPointerLock()}function ym(){Te.dx=Te.dy=0,Te.pressed=!1,Bn.clear()}var hs=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Lt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u666E\u901A\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0,pen:1},a9ap:{name:"9mm \u7A7F\u7532\u5F39",short:"9AP",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:45,price:80,rarity:1,pen:3,dmgK:.9},a556:{name:"5.56 \u666E\u901A\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1,pen:3},a556ap:{name:"5.56 \u7A7F\u7532\u5F39",short:"5.56AP",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:95,price:170,rarity:3,pen:5,dmgK:.92},a12:{name:"12 \u53F7\u9E7F\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0,pen:1},a12slug:{name:"12 \u53F7\u72EC\u5934\u5F39",short:"\u72EC\u5934\u5F39",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:90,price:160,rarity:2,pen:3,slug:!0},a762:{name:"7.62 \u666E\u901A\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2,pen:4},a762ap:{name:"7.62 \u7A7F\u7532\u5F39",short:"7.62AP",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:190,price:330,rarity:3,pen:6,dmgK:.95},helm1:{name:"\u9632\u66B4\u5934\u76D4",short:"\u9632\u66B4\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:3e3,price:5500,rarity:0,armor:{cls:2,dur:25}},helm2:{name:"\u6218\u672F\u5934\u76D4",short:"\u6218\u672F\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:11e3,price:19e3,rarity:2,armor:{cls:4,dur:40}},helm3:{name:"\u91CD\u578B\u9632\u5F39\u5934\u76D4",short:"\u91CD\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:26e3,price:45e3,rarity:3,armor:{cls:5,dur:55}},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100}},vest4:{name:"\u91CD\u578B\u7A81\u51FB\u7532",short:"\u7A81\u51FB\u7532",type:"armor",slot:"armor",w:3,h:3,value:64e3,price:108e3,rarity:4,armor:{cls:6,dur:110}},rig1:{name:"\u7B80\u6613\u80F8\u6302",short:"\u7B80\u6613\u6302",type:"rig",slot:"rig",w:2,h:2,value:1200,price:2e3,rarity:0,grid:[3,1],only:["ammo","med"]},rig2:{name:"\u6218\u672F\u80F8\u6302",short:"\u6218\u672F\u6302",type:"rig",slot:"rig",w:2,h:2,value:6e3,price:1e4,rarity:1,grid:[4,2],only:["ammo","med"]},rig3:{name:"\u7A81\u51FB\u80F8\u6302",short:"\u7A81\u51FB\u6302",type:"rig",slot:"rig",w:3,h:2,value:14e3,price:24e3,rarity:2,grid:[5,2],only:["ammo","med"]},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},sup9:{name:"9mm \u6D88\u97F3\u5668",short:"9mm\u6D88\u97F3",type:"mod",w:2,h:1,value:6e3,price:11e3,rarity:2,mod:{kind:"muzzle",fits:["p9","vesper"],noise:.45,recoil:.92,ads:1.04,len:.13,r:.0135}},supR:{name:"\u6B65\u67AA\u6D88\u97F3\u5668",short:"\u6B65\u67AA\u6D88\u97F3",type:"mod",w:2,h:1,value:12e3,price:21e3,rarity:3,mod:{kind:"muzzle",fits:["halcyon","marrow"],noise:.5,recoil:.9,ads:1.06,len:.16,r:.0165}},comp:{name:"\u67AA\u53E3\u5236\u9000\u5668",short:"\u5236\u9000\u5668",type:"mod",w:1,h:1,value:3e3,price:5500,rarity:1,mod:{kind:"muzzle",fits:["vesper","halcyon","marrow","breaker"],recoil:.8,noise:1.15,len:.05,r:.0115}},vgrip:{name:"\u5782\u76F4\u63E1\u628A",short:"\u5782\u76F4\u63E1\u628A",type:"mod",w:1,h:1,value:2500,price:4500,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.86,ads:1.03}},agrip:{name:"\u659C\u89D2\u63E1\u628A",short:"\u659C\u89D2\u63E1\u628A",type:"mod",w:1,h:1,value:2800,price:5e3,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.94,ads:.9}},mag9x:{name:"9mm \u6269\u5BB9\u5F39\u5323",short:"9mm\u6269\u5BB9",type:"mod",w:1,h:2,value:4500,price:8e3,rarity:2,mod:{kind:"mag",fits:["p9","vesper"],magK:1.5,ads:1.04,reload:1.1}},drum556:{name:"5.56 60 \u53D1\u56DB\u6392\u5F39\u5323",short:"60\u53D1\u5F39\u5323",type:"mod",w:2,h:2,value:14e3,price:24e3,rarity:3,mod:{kind:"mag",fits:["halcyon"],magK:2,ads:1.12,reload:1.3}},mag762x:{name:"7.62 20 \u53D1\u5F39\u5323",short:"20\u53D1\u5F39\u5323",type:"mod",w:1,h:2,value:7e3,price:12e3,rarity:2,mod:{kind:"mag",fits:["marrow"],magK:2,ads:1.06,reload:1.1}},stockT:{name:"\u6218\u672F\u67AA\u6258",short:"\u6218\u672F\u6258",type:"mod",w:2,h:1,value:5e3,price:9e3,rarity:2,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:.84,ads:1.05}},stockL:{name:"\u8F7B\u91CF\u5316\u67AA\u6258",short:"\u8F7B\u91CF\u6258",type:"mod",w:2,h:1,value:3500,price:6500,rarity:1,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:1.04,ads:.86}},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},ks={solstice:{id:"solstice",name:"\u5965\u745E\u83B2\u9152\u5E97 \xB7 47F \u62CD\u5356\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},zn={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},vm={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},To={body:.1,head:.16,pause:.08},_m=6,Eo={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,a9ap:6,a556ap:2.5,a12slug:5,a762ap:1.5,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,helm1:3,helm2:1,rig1:3,rig2:1.5,bag2:2,comp:2,vgrip:2,agrip:2,stockL:1.5,stockT:1,sup9:1,mag9x:1,supR:.4,drum556:.3}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},bm={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},Mm={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,pen:1,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",helmet:"helm1",helmetChance:.5,pen:1,loot:{a9:30,a9ap:6,band:16,medkit:10,cash:10,watch:2,rig1:3,comp:1.5,vgrip:1.5},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",helmet:"helm2",helmetChance:.8,pen:3,loot:{a556:30,a556ap:8,medkit:14,ssd:8,goldbar:2,stim:6,rig2:3,stockT:1.5,supR:.8},color:5906196}},Sm=["p9","vesper","breaker","halcyon","marrow","a9","a9ap","a12","a12slug","a556","a556ap","a762","a762ap","helm1","helm2","helm3","vest1","vest2","vest3","vest4","rig1","rig2","rig3","bag1","bag2","bag3","sup9","supR","comp","vgrip","agrip","mag9x","drum556","mag762x","stockT","stockL","band","medkit","stim"],Mi={passKeep:.85,blunt:.24,bluntStep:.05,bluntMin:.06,durPass:.2,durBlock:.3,worn:.55,headChance:.1,repairCost:.55,repairLoss:.12},Yu={dmgK:6.2,spreadK:.22},Ao=1,wm=900,Tm=[2,2],Ro=[2,1];var Eb=Date.now()%1e6,Ab=()=>"i"+(Eb++).toString(36);function $e(i,t={}){let e=Lt[i];if(!e)throw new Error("unknown item "+i);let n={id:Ab(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mods={},n.ammo=uh(zn[e.weapon].caliber),n.mag=zn[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur,n.max=e.armor.dur),Object.assign(n,t)}var _e=i=>Lt[i.key],Yi=i=>i.rot?_e(i).h:_e(i).w,Fs=i=>i.rot?_e(i).w:_e(i).h;function Si(i){let t=_e(i),e=t.value;if(t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),t.type==="weapon"&&i.mods)for(let n of Object.values(i.mods))n&&Lt[n.key]&&(e+=Lt[n.key].value);return Math.round(e)}function Oi(i,t){return{w:i,h:t,items:[]}}var Em={};function hh(i){return Em[i]||(Em[i]=Object.keys(Lt).filter(t=>Lt[t].type==="ammo"&&Lt[t].caliber===i))}function uh(i){return hh(i).reduce((t,e)=>!t||Lt[e].pen<Lt[t].pen?e:t,null)}function Co(i,t){let e=0;for(let n of i)for(let s of n.items)s.item.key===t&&(e+=s.item.qty);return e}function Zu(i,t){let e=zn[Lt[t.key].weapon].caliber;if(t.ammo&&Lt[t.ammo]&&Co(i,t.ammo)>0)return t.ammo;let n=null;for(let s of hh(e))Co(i,s)>0&&(!n||Lt[s].pen>Lt[n].pen)&&(n=s);return n}function Am(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){if(r.item.key!==t)continue;let a=Math.min(e-n,r.item.qty);if(r.item.qty-=a,n+=a,r.item.qty<=0&&di(s,r.item),n>=e)return n}return n}function Us(i){let t=Lt[i.key],e=zn[t.weapon],n={...e,noise:1,pen:1};for(let r of Object.values(i.mods||{})){if(!r||!Lt[r.key])continue;let a=Lt[r.key].mod;a.recoil&&(n.recoil*=a.recoil),a.ads&&(n.adsTime*=a.ads),a.noise&&(n.noise*=a.noise),a.reload&&(n.reload*=a.reload,n.reloadEmpty*=a.reload),a.magK&&(n.mag=Math.round(e.mag*a.magK))}let s=Lt[i.ammo]||Lt[uh(e.caliber)];return s&&(n.pen=s.pen,n.dmg=e.dmg*(s.dmgK||1),n.ammoName=s.short,s.slug&&(n.dmg=e.dmg*Yu.dmgK,n.pellets=1,n.spread=e.spread*Yu.spreadK)),n}function dh(i){let t=[],e=(n,s)=>`${s}${n<1?"-":"+"}${Math.round(Math.abs(1-n)*100)}%`;return i.recoil&&i.recoil!==1&&t.push(e(i.recoil,"\u540E\u5750")),i.ads&&i.ads!==1&&t.push(e(i.ads,"\u5F00\u955C\u65F6\u95F4")),i.magK&&t.push(`\u5F39\u5323\xD7${i.magK}`),i.noise&&i.noise!==1&&t.push(i.noise<1?"\u6D88\u97F3":"\u67AA\u58F0\u66F4\u54CD"),t.join(" \xB7 ")}function fh(i,t,e){if(!i||i.dur<=0)return t;let n=Lt[i.key].armor,s=i.max||n.dur,r=e>=n.cls||Math.random()<(1-i.dur/s)*Mi.worn,a=r?t*Mi.passKeep:t*Math.max(Mi.bluntMin,Mi.blunt-(n.cls-e-1)*Mi.bluntStep);return i.dur=Math.max(0,i.dur-t*(r?Mi.durPass:Mi.durBlock)),a}function Rm(i){let t=Lt[i.key],e=i.max||t.armor.dur;if(i.dur>=e-.5)return null;let n=e-i.dur;return{cost:Math.max(100,Math.round(t.value*(n/t.armor.dur)*Mi.repairCost)),newMax:Math.max(1,Math.round(e-n*Mi.repairLoss))}}function Po(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let a of i.items){if(a.item===r)continue;let o=Yi(a.item),l=Fs(a.item);if(n<a.x+o&&n+t>a.x&&s<a.y+l&&s+e>a.y)return!1}return!0}function Io(i,t,e,n){i.items.push({item:t,x:e,y:n})}function di(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function Cm(i,t){return i.items.find(e=>e.item===t)}function Rb(i,t){for(let e of[t.rot,!t.rot]){let n=_e(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Po(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}function pe(i,t){let e=_e(t);if(i.only&&!i.only.includes(e.type))return!1;if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let a=Math.min(r,t.qty);if(s.item.qty+=a,t.qty-=a,t.qty<=0)return!0}let n=Rb(i,t);return n?(t.rot=n.rot,Io(i,t,n.x,n.y),!0):!1}function us(i){return i.items.reduce((t,e)=>t+Si(e.item),0)}function Pm(i,t){let e=0;for(let n of i)for(let s of n.items){let r=_e(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function Im(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function Lm(i,t=Math.random,e=0){let n=Eo[i],s=Oi(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let a=0;a<r;a++){let o=Im(n.table,t),l=$e(o);Lt[o].stack&&(l.qty=Math.max(1,Math.round(Lt[o].stack*(.25+t()*.5)))),Lt[o].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Lt[o].type==="armor"&&(l.max=l.dur),Lt[o].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),pe(s,l)}return s}function Dm(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=Im(i,e),a=$e(r);Lt[r].stack&&(a.qty=Math.max(1,Math.round(Lt[r].stack*(.2+e()*.5)))),n.push(a)}return n}var Nm="gh-extract-save-v1",Cb=10,Ku=30;function Ju(){return{primary:null,primary2:null,sidearm:null,helmet:null,armor:null,rig:null,backpack:null,pockets:Oi(...Ro),secure:Oi(...Tm)}}var aa=["primary","primary2","sidearm","helmet","armor","rig","backpack"];function Tn(i){if(!i)return null;let t=Lt[i.key];return i.grid||(i.grid=Oi(...t.grid)),t.only&&(i.grid.only=t.only),i.grid}function Bi(i){return[Tn(i.rig),i.pockets,Tn(i.backpack)].filter(Boolean)}function Pb(){let i={money:25e3,stash:Oi(Cb,Ku),loadout:Ju(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=$e("p9"),i.loadout.backpack=$e("bag1"),i.loadout.rig=$e("rig1");let t=$e("a9");t.qty=45,pe(Tn(i.loadout.rig),t),pe(Tn(i.loadout.rig),$e("band")),pe(i.stash,$e("vesper"));let e=$e("a9");return pe(i.stash,e),pe(i.stash,$e("medkit")),i}var gr=null;function km(){try{let i=localStorage.getItem(Nm);if(i)return gr=JSON.parse(i),Ib(gr),gr}catch{}return gr||(gr=Pb()),gr}function zi(i){gr=i;try{localStorage.setItem(Nm,JSON.stringify(i))}catch{}}function Ib(i){let t=r=>{r&&(r.items=r.items.filter(a=>Lt[a.item.key]))},e=i.loadout;t(i.stash),t(e.pockets),t(e.secure);for(let r of aa)e[r]===void 0&&(e[r]=null),e[r]&&!Lt[e[r].key]&&(e[r]=null);for(let r of["backpack","rig"])e[r]&&t(Tn(e[r]));i.stash.h<Ku&&(i.stash.h=Ku);let n=r=>{let a=Lt[r.key];if(a.type==="weapon"){let o=zn[a.weapon].caliber;(!r.mods||typeof r.mods!="object")&&(r.mods={});for(let l of Object.keys(r.mods)){let c=r.mods[l];(!c||!Lt[c.key]||Lt[c.key].type!=="mod"||!Lt[c.key].mod.fits.includes(r.key))&&delete r.mods[l]}(!r.ammo||!Lt[r.ammo]||Lt[r.ammo].caliber!==o)&&(r.ammo=uh(o))}a.type==="armor"&&(r.max>0||(r.max=a.armor.dur),r.dur=Math.min(r.dur,r.max))},s=[i.stash,e.pockets,e.secure,Tn(e.backpack),Tn(e.rig)].filter(Boolean);for(let r of s)for(let a of r.items)if(n(a.item),a.item.grid)for(let o of a.item.grid.items)n(o.item);for(let r of aa)e[r]&&n(e[r]);if(e.pockets.w!==Ro[0]||e.pockets.h!==Ro[1]){let r=e.pockets.items.map(a=>a.item);e.pockets=Oi(...Ro);for(let a of r)!pe(e.pockets,a)&&!(e.rig&&pe(Tn(e.rig),a))&&!(e.backpack&&pe(Tn(e.backpack),a))&&pe(i.stash,a)}}function Fm(i){let t=i.loadout;t.sidearm||(t.sidearm=$e("p9")),t.rig||(t.rig=$e("rig1"));let e=$e("a9");e.qty=30,pe(Tn(t.rig),e)||pe(t.pockets,e);let n=$e("band");pe(Tn(t.rig),n)||pe(t.pockets,n)}var Um=(i,t)=>_e(t).slot===(i==="primary2"?"primary":i);function Lb(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ju={lobby:{name:"\u62CD\u5356\u5927\u5385",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function ph(i,t="solstice"){let e=t==="matrix",n=Lb(i),s=(C,W)=>C+Math.floor(n()*(W-C+1)),r=new Uint8Array(2116).fill(1),a=(C,W)=>C<0||W<0||C>=46||W>=46?1:r[W*46+C],o=(C,W,nt)=>{C>0&&W>0&&C<45&&W<45&&(r[W*46+C]=nt)},l=new Uint32Array(2116).fill(e?1713190:12297868),c=new Uint8Array(2116).fill(e?2:0),h=[];function d(C,W,nt,B,ut){let pt=nt>=14,mt=B>=14;if(ut>4||!pt&&!mt||ut>2&&n()<.18){h.push({x:C,y:W,w:nt,h:B});return}if(pt&&(!mt||nt>B?!0:n()<.5)){let K=s(6,nt-7);d(C,W,K,B,ut+1),d(C+K,W,nt-K,B,ut+1)}else{let K=s(6,B-7);d(C,W,nt,K,ut+1),d(C,W+K,nt,B-K,ut+1)}}h.push({hall:!0}),d(1,1,15,16,1),d(29,1,16,16,1),d(1,17,44,28,0);let u=h.map((C,W)=>{if(C.hall)return{id:W,x:17,y:2,w:11,h:14,cx:22.5,cy:9,ceiling:e?6:9};let nt=Math.max(4,C.w-s(2,3)),B=Math.max(4,C.h-s(2,3)),ut=C.x+1+Math.floor(n()*Math.max(1,C.w-nt-1)),pt=C.y+1+Math.floor(n()*Math.max(1,C.h-B-1));return{id:W,x:ut,y:pt,w:nt,h:B,cx:ut+nt/2,cy:pt+B/2}});for(let C of u)for(let W=C.y;W<C.y+C.h;W++)for(let nt=C.x;nt<C.x+C.w;nt++)o(nt,W,0);let f=(C,W)=>{let nt=Math.floor(C.cx),B=Math.floor(C.cy),ut=Math.floor(W.cx),pt=Math.floor(W.cy),mt=n()<.5,O=(K,ft)=>{for(let at=0;at<2;at++)for(let yt=0;yt<2;yt++)a(K+yt,ft+at)===1&&(o(K+yt,ft+at,0),l[(ft+at)*46+K+yt]=e?1713190:12297868,c[(ft+at)*46+K+yt]=2)};if(mt){for(;nt!==ut;)O(nt,B),nt+=Math.sign(ut-nt);for(;B!==pt;)O(nt,B),B+=Math.sign(pt-B)}else{for(;B!==pt;)O(nt,B),B+=Math.sign(pt-B);for(;nt!==ut;)O(nt,B),nt+=Math.sign(ut-nt)}O(nt,B)};f(u[0],{cx:22,cy:20});let p=[...u].sort((C,W)=>C.cx+C.cy*.7-(W.cx+W.cy*.7));for(let C=1;C<p.length;C++)f(p[C-1],p[C]);for(let C=0;C<3;C++){let W=u[s(0,u.length-1)],nt=u[s(0,u.length-1)];W!==nt&&f(W,nt)}let x=[...u];x[0].type=e?"dome":"lobby";let g=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],m=x.slice(1);m.sort((C,W)=>C.w*C.h-W.w*W.h),m[0].type="vault";for(let C of m.slice(1))C.type=g.length>1&&n()<.7?g.splice(s(0,g.length-2),1)[0]:e?"bridge":"room";let v={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let C of u){C.type||(C.type=e?"bridge":"room"),C.type==="vault"&&C!==m[0]&&(C.type=e?"server":"room"),C.name=e&&v[C.type]||ju[C.type].name;for(let W=C.y;W<C.y+C.h;W++)for(let nt=C.x;nt<C.x+C.w;nt++)l[W*46+nt]=ju[C.type].floor,c[W*46+nt]=ju[C.type].hard??(e?2:0)}let y=[],_=[],w=C=>{let W=[];for(let nt=C.y;nt<C.y+C.h;nt++)for(let B=C.x;B<C.x+C.w;B++){if(a(B,nt)!==0)continue;let ut=a(B,nt-1)===1,pt=a(B,nt+1)===1,mt=a(B-1,nt)===1,O=a(B+1,nt)===1;if(!(ut||pt||mt||O))continue;let K=!1;for(let ft=-1;ft<=1;ft++)for(let at=-1;at<=1;at++){let yt=B+at,bt=nt+ft;(yt<C.x||bt<C.y||yt>=C.x+C.w||bt>=C.y+C.h)&&a(yt,bt)===0&&(K=!0)}K||W.push({x:B,y:nt,face:ut?0:pt?2:mt?3:1})}return W},M=C=>C.length?C.splice(s(0,C.length-1),1)[0]:null,b=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},S=e?{dome:["pillar","plinth","bench","serverbank","holo","coolpod"],server:["serverbank","coolpod","coolpod","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["robotarm","robotarm","coolpod","holo","locker"],gallery:["plinth","plinth","bench","holo"],office:["desk","serverbank","robotarm"],security:["desk","locker"],vault:["pillar","plinth","serverbank","coolpod"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]},R=(C,W,nt,B=0,ut=!1)=>{a(C,W)===0&&(o(C,W,ut?2:3),y.push({x:C,y:W,kind:nt,face:B,tall:ut}))};for(let C of u){let W=w(C),nt=Math.min(b[C.type].length,1+Math.floor(C.w*C.h/22));for(let pt=0;pt<nt;pt++){let mt=M(W);if(!mt)break;o(mt.x,mt.y,3),_.push({x:mt.x,y:mt.y,face:mt.face,kind:b[C.type][pt%b[C.type].length],room:C.id})}let B=Math.floor(C.cx);if(C.type==="lobby"){R(B,C.y+1,"rostrum");for(let pt of[-1,1]){let mt=B+pt*Math.floor((C.w-2)/2);for(let O of[1,5,9,12])R(mt,C.y+O,"column",0,!0);for(let O=4;O<C.h-2;O++)R(B+pt,C.y+O,"velvet"),Math.abs(mt-B)>2&&R(B+pt*2,C.y+O,"velvet");for(let O of[3,7,11])R(mt,C.y+O,"antique",pt<0?3:1)}continue}if(["vault","office","suite"].includes(C.type)){let pt=M(W);pt&&R(pt.x,pt.y,"strongbox",pt.face,!0)}let ut=Math.floor(C.w*C.h/16);for(let pt=0;pt<ut;pt++){let mt=S[C.type][s(0,S[C.type].length-1)],O=mt==="pillar"||mt==="shelf"||mt==="locker"||mt==="serverbank"||mt==="coolpod",K;if(mt==="pillar"||mt==="plinth"||mt==="table"||mt==="sofa"||mt==="stool"||mt==="planter"||mt==="holo"){let ft=s(C.x+1,C.x+C.w-2),at=s(C.y+1,C.y+C.h-2);if(a(ft,at)!==0)continue;K={x:ft,y:at,face:s(0,3)}}else K=M(W);K&&(o(K.x,K.y,O?2:3),y.push({x:K.x,y:K.y,face:K.face,kind:mt,tall:O}))}}if(!e){let C=[];for(let W=2;W<44;W++)for(let nt=2;nt<44;nt++){if(a(nt,W)||u.some(mt=>nt>=mt.x&&nt<mt.x+mt.w&&W>=mt.y&&W<mt.y+mt.h))continue;let B=a(nt-1,W)===1,ut=a(nt,W-1)===1;if(B===ut||C.some(mt=>Math.hypot(mt.x-nt,mt.y-W)<7))continue;[-1,0,1].every(mt=>[0,1].every(O=>a(nt+(B?O:mt),W+(B?mt:O))===0))&&(R(nt,W,"barrier",B?0:1),C.push({x:nt,y:W}))}}Db(r,y,_,a);let A=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u98DE\u8247\u6CCA\u4F4D\u4E00","\u98DE\u8247\u6CCA\u4F4D\u4E8C","\u98DE\u8247\u6CCA\u4F4D\u4E09","\u98DE\u8247\u6CCA\u4F4D\u56DB"],L=[];for(let C=1;C<45;C++)for(let W=1;W<45;W++)a(W,C)===0&&L.push({x:W,y:C});let k=C=>Math.min(C.x,C.y,45-C.x,45-C.y),F=L.filter(C=>k(C)<7&&a(C.x+1,C.y)===0&&a(C.x,C.y+1)===0&&a(C.x+1,C.y+1)===0),I=F.filter(C=>C.x+1<x[0].x||C.y+1<x[0].y||C.x>=x[0].x+x[0].w||C.y>=x[0].y+x[0].h);I.length>=12&&(F=I);let V=F.filter(C=>C.x<=2||C.y<=2||C.x>=42||C.y>=42);!e&&V.length>=8&&(F=V);let X=[];for(let C=0;C<4&&F.length;C++){let W=null,nt=-1;for(let B=0;B<60;B++){let ut=F[s(0,F.length-1)],pt=99;for(let mt of X)pt=Math.min(pt,Math.hypot(mt.x-ut.x,mt.y-ut.y));pt>nt&&(nt=pt,W=ut)}X.push({x:W.x+1,y:W.y+1,name:A[C],active:!0})}let q=[...X].sort(()=>n()-.5).slice(0,Math.max(0,X.length-2));for(let C of q)C.active=!1;if(!e){for(let C of X)if(C.active)for(let W=C.y-2;W<C.y+2;W++)for(let nt=C.x-2;nt<C.x+2;nt++)l[W*46+nt]=16772818,c[W*46+nt]=2}let ht=X.filter(C=>C.active),Z=null,st=-1;for(let C=0;C<200;C++){let W=L[s(0,L.length-1)],nt=99;for(let B of ht)nt=Math.min(nt,Math.hypot(B.x-W.x,B.y-W.y));nt>st&&a(W.x,W.y)===0&&(st=nt,Z=W)}return{seed:i,theme:t,g:r,at:a,floorCol:l,floorHard:c,rooms:u,props:y,containers:_,extracts:X,spawn:Z,floorCells:L,rng:n}}function Db(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let o=0;o<2116;o++)if(i[o]===0){r=o;break}let a=()=>{let o=0;for(let l=0;l<2116;l++)i[l]===0&&o++;return o};for(let o=0;o<6;o++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let d=l.pop(),u=d%46,f=d/46|0;for(let[p,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=(f+x)*46+u+p;!s[g]&&i[g]===0&&(s[g]=1,c++,l.push(g))}}if(c===a())return;let h=!1;for(let d=t.length-1;d>=0;d--){let u=t[d],f=u.y*46+u.x,p=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let v=(u.y+m)*46+u.x+g;i[v]===0&&(s[v]?p=!0:x=!0)}p&&x&&(i[f]=0,t.splice(d,1),h=!0)}if(!h)for(let d=e.length-1;d>=0;d--){let u=e[d],f=u.y*46+u.x,p=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let v=(u.y+m)*46+u.x+g;i[v]===0&&(s[v]?p=!0:x=!0)}p&&x&&(i[f]=0,e.splice(d,1),h=!0)}if(!h)return}}var fi=i=>i!==0;function Nb(i,t,e,n,s,r,a,o){let l=-1/0,c=1/0;for(let[h,d,u,f]of[[i,e,s,a],[t,n,r,o]]){if(Math.abs(d)<1e-9){if(h<u||h>f)return-1;continue}let p=(u-h)/d,x=(f-h)/d;if(p>x&&([p,x]=[x,p]),l=Math.max(l,p),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function Qu(i,t,e,n,s,r){let a=Math.floor(t/2),o=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,h=Math.abs(2/(n||1e-9)),d=Math.abs(2/(s||1e-9)),u=(n>0?(a+1)*2-t:t-a*2)/Math.abs(n||1e-9),f=(s>0?(o+1)*2-e:e-o*2)/Math.abs(s||1e-9),p=0,x=r,g=(m,v)=>{let y=i.colGrid&&m>=0&&v>=0&&m<46&&v<46?i.colGrid[v*46+m]:null;if(y)for(let _ of y){if(!_.tall)continue;let w=Nb(t,e,n,s,_.x0,_.z0,_.x1,_.z1);w>=0&&w<x&&(x=w)}};for(i.at(a,o)===2&&g(a,o);p<x&&(u<f?(p=u,u+=h,a+=l):(p=f,f+=d,o+=c),!(p>=x));){let m=i.at(a,o);if(m===1)return Math.min(p,x);if(m===2){if(!i.colGrid)return Math.min(p,x);g(a,o)}}return x}function Lo(i,t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<.01?!0:Qu(i,t,e,r/o,a/o,o)>=o-.05}function Om(i,t,e,n,s){if(fi(i.at(n,s))){let x=null,g=1e9;for(let m=-2;m<=2;m++)for(let v=-2;v<=2;v++)if(!fi(i.at(n+v,s+m))){let y=v*v+m*m;y<g&&(g=y,x=[n+v,s+m])}if(!x)return null;[n,s]=x}let r=[],a=new Float32Array(2116).fill(1e9),o=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,h=s*46+n;a[c]=0;let d=x=>{let g=x%46,m=x/46|0,v=Math.abs(g-n),y=Math.abs(m-s);return Math.max(v,y)+.41*Math.min(v,y)};r.push([d(c),c]);let u=0;for(;r.length&&u++<4e3;){let x=0;for(let y=1;y<r.length;y++)r[y][0]<r[x][0]&&(x=y);let[,g]=r.splice(x,1)[0];if(g===h)break;if(l[g])continue;l[g]=1;let m=g%46,v=g/46|0;for(let y=-1;y<=1;y++)for(let _=-1;_<=1;_++){if(!_&&!y)continue;let w=m+_,M=v+y;if(fi(i.at(w,M))||_&&y&&(fi(i.at(m+_,v))||fi(i.at(m,v+y))))continue;let b=M*46+w,S=a[g]+(_&&y?1.414:1);S<a[b]&&(a[b]=S,o[b]=g,r.push([S+d(b),b]))}}if(o[h]<0&&c!==h)return null;let f=[],p=h;for(;p!==c&&p>=0;)f.push([(p%46+.5)*2,((p/46|0)+.5)*2]),p=o[p];return f.reverse()}function oa(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function xr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Bm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=Bm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Do=new D;function wi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Do.copy(t),Do[n]=0,Do.normalize();let c=.5*a/(a+o),h=1-Do.angleTo(i)/l;return Math.sign(Do[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Os=class i extends un{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new D,g=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=wi(x,c,"z","y",r,n),f[v+1]=1-wi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-wi(x,c,"z","y",r,n),f[v+1]=1-wi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-wi(x,c,"x","z",r,t),f[v+1]=wi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-wi(x,c,"x","z",r,t),f[v+1]=1-wi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-wi(x,c,"x","y",r,t),f[v+1]=1-wi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=wi(x,c,"x","y",r,t),f[v+1]=1-wi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Qn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let u=0;for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)u+=r[(h+f+i)%i*i+(d+p+i)%i];c[h*i+d]=u/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let a=1e9,o=-1e9;for(let l of r)l<a&&(a=l),l>o&&(o=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-a)/(o-a||1);return r}function zm(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i);for(let o=0;o<i*i;o++){let l=t(o);a.data[o*4]=l[0],a.data[o*4+1]=l[1],a.data[o*4+2]=l[2],a.data[o*4+3]=255}return r.putImageData(a,0,0),xn(s,e,n)}function xn(i,t=1,e=!1){let n=new Jn(i);return n.wrapS=n.wrapT=Es,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=tn),n}function Zn(i,t,e=2,n=1){return zm(t,s=>{let r=s%t,a=s/t|0,o=i[a*t+(r+1)%t]-i[a*t+(r-1+t)%t],l=i[(a+1)%t*t+r]-i[(a-1+t)%t*t+r],c=-o*e,h=-l*e,d=Math.hypot(c,h,1);return[(c/d*.5+.5)*255,(h/d*.5+.5)*255,(1/d*.5+.5)*255]},n)}function Bs(i,t,e,n,s=1){return zm(t,r=>{let a=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[a,a,a]},s)}function zs(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),xn(s,n,!0)}var Gn=xt,mh=null;function ad(){if(mh)return mh;let i=128,t=Qn(i,{blur:1}),e=Qn(i,{blur:1,dots:2600}),n=Qn(i,{blur:0,fn:(m,v)=>(Math.sin(m*Math.PI/2)*.5+.5)*(Math.sin(v*Math.PI/2+(m>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Zn(t,i,.7,30),r=Bs(t,i,.55,.16,30),a=Zn(e,i,3,26),o=Bs(e,i,.8,.2,26),l=Zn(n,i,2.2,40),c=zs(256,256,(m,v,y)=>{m.fillStyle="#5b3420",m.fillRect(0,0,v,y);for(let _=0;_<90;_++){let w=Math.random()*y,M=2+Math.random()*5,b=.01+Math.random()*.02,S=Math.random()*6;m.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,m.lineWidth=.6+Math.random()*1.8,m.beginPath();for(let R=0;R<=v;R+=4)m.lineTo(R,w+Math.sin(R*b+S)*M);m.stroke()}},7),h=zs(256,256,(m,v,y)=>{m.fillStyle="#272d35",m.fillRect(0,0,v,y);let _=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let w=0;w<80;w++){m.fillStyle=_[w%_.length],m.globalAlpha=.88,m.beginPath();let M=Math.random()*v,b=Math.random()*y,S=8+Math.random()*22;for(let R=0;R<9;R++){let A=R/9*6.283,L=S*(.5+Math.random()*.6);m.lineTo(M+Math.cos(A)*L*1.4,b+Math.sin(A)*L)}m.fill()}m.globalAlpha=1},5),d=zs(256,256,(m,v,y)=>{m.fillStyle="#4e5258",m.fillRect(0,0,v,y),m.strokeStyle="rgba(20,22,25,0.35)",m.lineWidth=2;for(let _=0;_<y;_+=64)m.beginPath(),m.moveTo(0,_),m.lineTo(v,_),m.stroke();for(let _=0;_<v;_+=64)m.beginPath(),m.moveTo(_,0),m.lineTo(_,y),m.stroke();m.strokeStyle="#c4c9cf",m.lineWidth=2,m.setLineDash([7,5]);for(let _=14;_<y;_+=64)m.beginPath(),m.moveTo(4,_),m.lineTo(v-4,_),m.stroke();for(let _=14;_<v;_+=64)m.beginPath(),m.moveTo(_,4),m.lineTo(_,y-4),m.stroke();m.setLineDash([])},6),u=zs(128,128,(m,v,y)=>{m.fillStyle="#040a0b",m.fillRect(0,0,v,y),m.strokeStyle="#44e6d2",m.lineWidth=2.2,m.beginPath(),m.arc(64,64,54,0,7),m.stroke(),m.strokeStyle="rgba(68,230,210,0.28)",m.lineWidth=1.2,m.beginPath(),m.arc(64,64,42,0,7),m.stroke();for(let _=0;_<12;_++){let w=_*Math.PI/6;m.strokeStyle=_%3===0?"#7ef2e2":"#257a72",m.lineWidth=_%3===0?2.2:1.2,m.beginPath(),m.moveTo(64+Math.cos(w)*44,64+Math.sin(w)*44),m.lineTo(64+Math.cos(w)*51,64+Math.sin(w)*51),m.stroke()}m.strokeStyle="#8af5e6",m.lineWidth=2.5,m.lineCap="round",m.beginPath(),m.moveTo(64,64),m.lineTo(64,34),m.stroke(),m.beginPath(),m.moveTo(64,64),m.lineTo(88,76),m.stroke(),m.fillStyle="#44e6d2",m.beginPath(),m.arc(64,64,3.5,0,7),m.fill()},1);u.wrapS=u.wrapT=Nn,u.repeat.set(1,1);let f=zs(128,64,(m,v,y)=>{m.fillStyle="#1e2024",m.fillRect(0,0,v,y),m.strokeStyle="#363a42",m.lineWidth=2,m.strokeRect(2,2,v-4,y-4),m.fillStyle="#e2e6ec",m.font="bold 20px sans-serif",m.textAlign="center",m.fillText("GH-HOLO",v/2,30),m.font="bold 13px monospace",m.fillStyle="#aeb6c2",m.fillText("UP \u25B8  |  R \u25B8",v/2,50)},1);f.wrapS=f.wrapT=Nn,f.repeat.set(1,1);let p=zs(128,32,(m,v,y)=>{m.clearRect(0,0,v,y),m.font="bold 18px monospace",m.fillStyle="rgba(190,200,206,0.75)",m.textBaseline="middle",m.fillText("P9 \xB7 GH-0417",4,y/2)},1);p.wrapS=p.wrapT=Nn,p.repeat.set(1,1);let x=m=>new pn(m),g=m=>x({color:m,metalness:.05,roughness:.88,roughnessMap:o,normalMap:a,normalScale:new Gn(.45,.45)});return mh={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Gn(.25,.25)}),alum:x({color:2895926,metalness:.78,roughness:.56,roughnessMap:r,normalMap:s,normalScale:new Gn(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:wn}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new Gn(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new Gn(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.4,1.4)}),stipTan:x({color:8153679,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.6,1.6)}),stipOdg:x({color:4475445,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.6,1.6)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:p,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Gn(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:d,color:11580602,roughness:.88,normalMap:l,normalScale:new Gn(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new Gn(.35,.35)}),sleeve:x({map:h,roughness:.94,normalMap:l,normalScale:new Gn(.65,.65)}),lcd:x({map:u,emissiveMap:u,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:f,roughness:.45,metalness:.5}),dot:new Fe({color:16722458}),trit:new Fe({color:11075440})},mh}function Be(i,t,e=.0025,n=null,s=6){let r=new nr(i.map(l=>new Gn(l[0],l[1])));if(n)for(let l of n)r.holes.push(new er(l.map(c=>new Gn(c[0],c[1]))));let a=Math.max(5e-4,t-2*e),o=new jr(r,{depth:a,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return o.rotateY(Math.PI/2),o.translate(-a/2,0,0),o}function Xt(i,t,e=16,n=i){let s=new ai(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function gh(i,t=24){let e=new sr(i.map(n=>new Gn(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function Hm(i,t,e=.001){let n=new jr(new nr(i.map(s=>new Gn(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var Bt=(i,t,e)=>new un(i,t,e),Ce=(i,t,e,n=.004)=>new Os(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),kb=(i,t)=>new Qs(i,t,4,10);function Kn(i,t,e,n,s,r=.0032){return H(i,Xt(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function td(i,t,e,n){H(i,Ce(.024,.009,.028,.002),t.alum,0,n,e),H(i,Ce(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),H(i,Bt(.008,.004,.006),t.bore,0,n+.008,e-.006)}function H(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new jt(t,e);return c.position.set(n,s,-r),c.rotation.set(a,o,l),i.add(c),c}function Hi(i,t,e,n,s){let r=new D(t[0],t[1],-t[2]),o=new D(e[0],e[1],-e[2]).clone().sub(r),l=o.length(),c=new jt(kb(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(c),c}function No(i,t,e,n,s,r=.021){H(i,Bt(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let a=e+.004;a<n-.003;a+=.01)H(i,Bt(r,.0035,.0052),t.alum,0,s+.0062,a)}function Gm(i,t,e,n,s,r=8){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,h=s*c*c;a.push([i+h,e-n*c]),o.push([t+h*.9,e-n*c*.985])}return[...a,...o.reverse()]}function ko(i,t,e,n,s,r,a){let o=[[n,r],[s,r],[s+.002,r-.006],[s-.004,a],[n-.004,a],[n-.006,a+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,a+.005],[n,a+.005]];H(i,Be(o,.009,.0015,[l]),e),H(i,Bt(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function Fb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s)),l,c;r>=a&&r>=o?(l=t.getZ(s),c=t.getY(s)):a>=o?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Ne(n,2))}function od(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);Fb(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&od(e);for(let[e,n]of t){let s=xr(n);n.forEach(r=>r.dispose()),i.add(new jt(s,e))}}var Ti=(i,t,e)=>{let n=new Re;return n.name=t,i.add(n),e[t]=n,n},ed={};function Ub(i){if(ed[i])return ed[i];let t=zs(256,32,(e,n,s)=>{e.clearRect(0,0,n,s),e.font="bold 17px monospace",e.fillStyle="rgba(190,200,206,0.75)",e.textBaseline="middle",e.fillText(i,4,s/2)},1);return t.wrapS=t.wrapT=Nn,t.repeat.set(1,1),ed[i]=new pn({map:t,transparent:!0,roughness:.5,metalness:.4})}function Hn(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])H(i,Bt(8e-4,a,r-s),t.bore,o*e,n,(s+r)/2),H(i,Bt(6e-4,5e-4,r-s),t.edge,o*e,n-a*.5-25e-5,(s+r)/2)}function nd(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])H(i,Bt(8e-4,s-n,a),t.bore,o*e,(n+s)/2,r),H(i,Bt(6e-4,s-n,5e-4),t.edge,o*e,(n+s)/2,r+a*.5+25e-5)}function xh(i,t,e,n,s,r){for(let a of[-1,1])H(i,Bt(7e-4,7e-4,r-s),t.edge,a*e,n,(s+r)/2)}function yr(i,t,e,n,s,r=.0022){for(let a of[-1,1])H(i,Xt(r,.003,10),t.edge,a*e+.0015,n,s,0,Math.PI/2),H(i,Bt(8e-4,r*1.5,6e-4),t.bore,a*(e+.0016),n,s,.6)}function id(i,t,e,n,s,r,a,o){let l=e*Math.cos(Math.PI/8),c=l*Math.SQRT1_2;for(let h=0;h<r;h++){let d=s+h*a;for(let u of[-1,1])H(i,Ce(.0016,.0062,o,.0016),t.bore,u*l,n,d),h%2===0&&H(i,Ce(.0016,.0055,o*.8,.0016),t.bore,u*c,n-c,d,0,0,-u*Math.PI/4);H(i,Ce(.0062,.0016,o,.0016),t.bore,0,n-l,d)}H(i,Xt(e*1.01,.004,8),t.edge,0,n,s+(r-1)*a+o,0,0,Math.PI/8)}function yh(i,t,e,n,s=t.stip){for(let r of[-1,1])H(i,Be(e,.0016,5e-4),s,r*n,0,0)}function Fo(i,t,e,n,s,r,a,o=!1){let l=H(i,new Oe(r,a),Ub(t),o?-e:e,n,s,0,o?-Math.PI/2:Math.PI/2);return l.userData.keep=!0,l}function rd(i,t,e,n,s,r,a,o=16){for(let l=0;l<r;l++)H(i,Xt(e,a*.4,o),t.bore,0,n,s+l*a)}function Vm(i,t,e,n,s){H(i,new an(.0055,.0012,6,16),t.steel,e,n,s,0,Math.PI/2)}function Uo(i,t,e,n,s,r){let a=new D(t[0],t[1],-t[2]),o=new D(e[0],e[1],-e[2]),l=s.isObject3D?s:new jt(s,r);return l.position.lerpVectors(a,o,n),l.quaternion.setFromUnitVectors(new D(0,0,1),o.sub(a).normalize()),i.add(l),l}function ld(i,t,e,n,s){let r=new D(e[0],e[1],-e[2]),o=new D(n[0],n[1],-n[2]).clone().sub(r),l=o.length(),c=new ai(s*1.18,s*.88,l,18,16,!1),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getX(u),p=h.getY(u),x=h.getZ(u),g=(p+l*.5)/l;if(Math.hypot(f,x)>1e-4){let v=Math.atan2(x,f),y=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),w=1+(Math.sin(v*2+g*13)*.08+Math.sin(v*3-g*9)*.045)*y;h.setX(u,f*w),h.setZ(u,x*w)}}c.computeVertexNormals();let d=new jt(c,t.sleeve);d.position.copy(r).addScaledVector(o,.5),d.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(d),Uo(i,e,n,.08,new an(s*.94,s*.22,6,16),t.sleeve)}function Wm(i,t,e,n){let s=Uo(i,e,n,.11,new Re,null);s.add(new jt(new an(.032,.0055,6,18),t.rubber));for(let h of[-.008,.008]){let d=new jt(new an(.0335,.0022,5,16),t.rubber);d.position.z=h,s.add(d)}let r=new Re;s.add(r);let a=new jt(new ai(.022,.023,.011,24),t.alum);a.position.y=.036,r.add(a);let o=new jt(new an(.0195,.0026,8,24),t.steel);o.rotation.x=Math.PI/2,o.position.y=.0415,r.add(o);for(let h of[-.022,.022]){let d=new jt(Bt(.004,.005,.007),t.steel);d.position.set(h,.036,.007),r.add(d)}let l=new jt(new tr(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new jt(new tr(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function Ob(i,t,[e,n],s=.32,r=-.035){let a=new Re;a.position.set(0,n,-e),a.rotation.x=-s,i.add(a),H(a,Ce(.022,.09,.07,.007),t.glove,.024,0,.004);for(let o=0;o<3;o++)Hi(a,[.026,-.008-o*.022,.03],[-.02,-.008-o*.022,.036],.0095,t.glove);Hi(a,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Hi(a,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Hi(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),H(a,Ce(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let o=0;o<3;o++)H(a,Ce(.006,.014,.012,.002),t.gloveD,.031,-.008-o*.022,-.03);ld(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Hi(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),Uo(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new an(.031,.007,6,14),t.gloveD)}function Bb(i,t,[e,n],s=.024){H(i,Ce(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Hi(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Hi(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),H(i,Ce(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),ld(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Hi(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),Uo(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new an(.029,.0065,6,14),t.gloveD),Wm(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function zb(i,t,[e,n],s=.3){let r=new Re;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),H(r,Ce(.02,.082,.064,.006),t.glove,-.024,-.006,.01),H(r,Ce(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let a=0;a<4;a++)Hi(r,[-.024,.014-a*.019,.036],[.022,.01-a*.019,.044],.0085,t.glove);for(let a=0;a<3;a++)H(r,Ce(.006,.013,.011,.002),t.gloveD,-.03,.008-a*.019,.03);Hi(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Hi(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),Uo(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new an(.029,.0065,6,14),t.gloveD),ld(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),Wm(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var cd={p9(i,t,e){let n=Ti(i,"slide",e);H(n,Hm([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),H(n,Hm([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),H(n,Ce(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let a=0;a<9;a++)H(n,Bt(.0014,.019,.0017),t.bore,r*.0124,0,-.058+a*.0042,.16);for(let a=0;a<5;a++)H(n,Bt(.0014,.016,.0017),t.bore,r*.0124,.001,.088+a*.0042,-.16);H(n,Bt(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),H(n,Bt(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),H(n,Bt(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),H(n,Bt(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}H(n,Bt(.006,.0012,.17),t.edge,0,.0208,.03),H(n,Bt(.0026,.01,.036),t.bore,.0121,.009,.022),H(n,Bt(.0095,.0014,.036),t.bore,.0044,.0207,.022),H(n,Ce(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)H(n,Bt(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);H(n,Ce(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])H(n,Bt(.0052,.0028,.008),t.steel,r,.0278,-.056),H(n,new Je(.0011,6,4),t.trit,r,.0276,-.0518);H(n,Ce(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),H(n,new Je(.0012,6,4),t.trit,0,.0274,.1128),H(i,Xt(.0066,.006),t.steel,0,.002,.123),H(i,Xt(.0045,.002),t.bore,0,.002,.128),H(i,gh([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),H(i,Bt(.0098,.0075,.034),t.brassD,0,.0132,.022),H(i,Be([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)H(i,Bt(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])H(i,Bt(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),H(i,Bt(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);H(i,Ce(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),H(i,Ce(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),H(i,Ce(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),H(i,Ce(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),Kn(i,t,-.0125,-.019,.012,.0022),Kn(i,t,.0125,-.019,.012,.0022),Kn(i,t,-.0135,-.022,-.052,.0022),Kn(i,t,.0135,-.022,-.052,.0022),H(i,new Oe(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,H(i,Be([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),H(i,Be([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])H(i,Be([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),H(i,Be([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)H(i,Bt(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);ko(i,t,t.poly,-.012,.036,-.028,-.054);let s=Ti(i,"mag",e);return H(s,Bt(.024,.006,.046),t.steel,0,-.1225,-.058,.12),H(s,Ce(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),H(s,Bt(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){H(i,Be([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.cera),H(i,Be([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),H(i,Be([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),ko(i,t,t.poly,-.028,.03,-.044,-.07),H(i,Be([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=Ti(i,"mag",e);H(n,Be([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),H(n,Bt(.028,.01,.055),t.poly,0,-.209,.079,.07),H(i,Xt(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8),H(i,Xt(.008,.06),t.steel,0,0,.29),H(i,Xt(.012,.036),t.steel,0,0,.35),H(i,Xt(.0048,.002),t.bore,0,0,.386),No(i,t,-.11,.165,.03),H(i,Bt(.018,.016,.03),t.alum,0,.047,.025);let s=H(i,new Oe(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,H(i,gh([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),H(i,Xt(.006,.012),t.alum,0,.087,.022,Math.PI/2),H(i,Xt(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=H(i,Xt(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let a=H(i,new Je(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,td(i,t,-.088,.037);for(let l of[-.0215,.0215])Kn(i,t,l,-.018,-.015),Kn(i,t,l,-.018,.045);for(let l of[.012,-.02])H(i,Xt(.005,.19),t.alum,0,l,-.31);H(i,Be([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),H(i,Xt(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),H(i,Bt(.002,.016,.036),t.bore,.0212,.008,.03);let o=Ti(i,"bolt",e);H(o,Bt(.002,.011,.03),t.steel,.0205,.008,.03),xh(i,t,.0192,.0302,-.11,.16),Hn(i,t,.0211,.019,-.118,.158),Hn(i,t,.0211,-.024,-.118,.02),nd(i,t,.0211,-.028,.026,.125),nd(i,t,.0211,-.028,.026,-.098),yr(i,t,.0205,.012,-.108),yr(i,t,.0205,-.014,.155),Fo(i,"VESPER 9MM GH-1182",.0213,-.012,.085,.05,.0062,!0),Hn(i,t,.0181,-.039,-.075,.028),Hn(i,t,.0171,-.05,.042,.094),H(i,Ce(.003,.005,.016,.0012),t.steel,-.019,-.036,-.03,.3);for(let l=0;l<3;l++)H(i,Bt(8e-4,.0016,.0016),t.edge,-.0186,-.031,-.041+l*.008);yh(i,t,[[-.042,-.05],[-.052,-.12],[-.088,-.116],[-.08,-.064]],.0155),id(i,t,.024,-.004,.19,4,.027,.016),H(i,Xt(.0123,.002),t.bore,0,0,.352);for(let l of[0,Math.PI/2])H(i,Bt(.0255,.0024,.018),t.bore,0,0,.377,0,0,l);for(let l=0;l<5;l++)H(n,Xt(.0018,.003,8),t.bore,.0135,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);for(let l=0;l<5;l++)H(n,Xt(.0018,.003,8),t.bore,-.0105,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);Vm(i,t,-.019,-.055,-.322);for(let l=0;l<8;l++)H(i,Bt(.035,.0012,.002),t.bore,0,-.06+l*.012,-.3392);return{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.092,-.142,-.37]}},halcyon(i,t,e){H(i,Be([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),H(i,Be([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),H(i,Be([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),ko(i,t,t.alum,-.025,.03,-.038,-.062);let n=Ti(i,"mag",e);H(n,Be(Gm(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)H(n,Bt(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);H(i,Xt(.015,.17),t.alum,0,.004,-.27),H(i,Be([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),H(i,Bt(.042,.118,.012),t.rubber,0,-.017,-.36),H(i,Xt(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8),id(i,t,.025,.002,.15,6,.046,.024),No(i,t,-.1,.125,.03),No(i,t,.13,.42,.024),H(i,Xt(.0085,.08),t.steel,0,0,.42),H(i,Xt(.0105,.05,12),t.steel,0,0,.5);for(let c=0;c<6;c++){let h=c/6*Math.PI*2;H(i,Bt(.0025,.0025,.026),t.bore,Math.cos(h)*.0098,Math.sin(h)*.0098,.535)}H(i,Xt(.0062,.002),t.bore,0,0,.551),td(i,t,.405,.03),H(i,Ce(.048,.007,.016,.002),t.steel,0,.027,-.098),H(i,Xt(.006,.026),t.steel,.019,.012,-.08),H(i,Bt(.002,.016,.04),t.bore,.0152,.01,.02);let s=Ti(i,"bolt",e);H(s,Bt(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])Kn(i,t,c,-.014,-.085),Kn(i,t,c,-.014,.025),Kn(i,t,c,-.026,-.025),Kn(i,t,c,-.026,.005);H(i,Ce(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),H(i,Ce(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),H(i,Be([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])H(i,Be([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);H(i,Ce(.044,.006,.048,.0025),t.alum,0,.099,.032),H(i,Xt(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),H(i,Bt(.012,.008,.018),t.alum,0,.056,-.012),H(i,Bt(.002,.005,.012),t.brass,-.0225,.068,.022);let r=H(i,new Oe(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,td(i,t,-.075,.037);let a=H(i,Bt(.033,.042,.002),t.clear,0,.074,.056);a.userData.keep=!0;let o=H(i,new an(.0045,35e-5,6,32),t.dot,0,.074,.055);o.userData.keep=!0;let l=H(i,new Je(6e-4,6,4),t.dot,0,.074,.055);l.userData.keep=!0,xh(i,t,.0136,.0302,-.098,.122),Hn(i,t,.0152,-.0062,-.09,.108,.0011),Hn(i,t,.0152,.022,-.095,.12),Hn(i,t,.0142,-.064,.04,.095),H(i,Ce(.008,.009,.022,.003),t.alum,.0172,.013,-.055),H(i,Xt(.0042,.004,12),t.edge,.0172,.013,-.07),H(i,Xt(.0012,.05,8),t.steel,.0157,-.0015,-.005);for(let c=0;c<3;c++)H(i,Bt(8e-4,.0016,.0016),t.edge,-.0152,-.013,-.066+c*.011);Fo(i,"HALCYON 5.56 GH-2290",.0143,-.048,.066,.046,.0056,!0),yr(i,t,.0225,.045,.066,.0018),yh(i,t,[[-.036,-.052],[-.047,-.118],[-.08,-.114],[-.07,-.062]],.0155,t.stipTan),H(i,Xt(.0175,.006,12),t.steel,0,.004,-.118);for(let c of[Math.PI/4,-Math.PI/4])H(i,Bt(.036,.003,.0065),t.bore,0,.004,-.115,0,0,c);return Hn(i,t,.0201,.016,-.34,-.215),Hn(i,t,.0201,-.03,-.33,-.25),H(i,Bt(.041,.004,.018),t.bore,0,-.052,-.33),Vm(i,t,-.0165,-.01,-.125),H(n,Ce(.028,.008,.066,.002),t.poly,0,-.243,.117,.04),{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.552,mountU:.502,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){H(i,Be([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),H(i,Xt(.0115,.44),t.steel,0,.012,.12),H(i,Xt(.0085,.002),t.bore,0,.012,.561),H(i,Xt(.011,.37),t.steel,0,-.016,.12),H(i,Xt(.0125,.016),t.steel,0,-.016,.49),H(i,Bt(.012,.03,.012),t.steel,0,-.002,.47),H(i,new Je(.0028,8,6),t.brass,0,.0255,.552),H(i,Bt(.034,.004,.18),t.steel,0,.0255,.2);let n=Ti(i,"pump",e);H(n,Xt(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)H(n,Xt(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);H(i,Be([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),H(i,Bt(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),ko(i,t,t.steel,-.02,.035,-.028,-.054),H(i,Bt(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let a=-.02+r*.022;H(i,Xt(.0105,.044,12),t.hull,-.031,-.012,a,Math.PI/2),H(i,Xt(.011,.011,12),t.brass,-.031,-.023,a,Math.PI/2)}H(i,Bt(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])Kn(i,t,r,-.01,-.04),Kn(i,t,r,-.01,.03);xh(i,t,.0152,.0315,-.066,.098),Hn(i,t,.0171,.02,-.08,.115),Hn(i,t,.0171,-.022,-.085,.115),nd(i,t,.0171,-.028,.03,.108),H(i,Bt(.002,.017,.05),t.bore,.0171,.006,.045),H(i,Bt(.0015,.015,.02),t.edge,.0166,.006,.03),H(i,Xt(.0035,.04,10),t.steel,.02,-.026,0,0,Math.PI/2),H(i,Xt(.0037,.003,10),t.hull,.0205,-.026,0,0,Math.PI/2),yr(i,t,.017,-.016,-.065),yr(i,t,.017,-.016,.098),Fo(i,"BREAKER 12GA GH-0731",.0172,-.014,.05,.06,.0065);for(let r of[.2,.346])H(n,Xt(.0228,.004,20),t.steel,0,-.008,r).scale.set(1,.92,1);rd(i,t,.0128,-.016,.493,3,.005,12),yr(i,t,.006,-.002,.464,.0016),yh(i,t,[[-.095,.012],[-.095,-.026],[-.15,-.045],[-.16,.006]],.0183),H(i,new an(.0055,.0012,6,16),t.steel,0,-.106,-.33,0,Math.PI/2);for(let r=0;r<8;r++)H(i,Bt(.002,.0012,.006),t.bore,0,.0275,.13+r*.024);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){H(i,Be([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),H(i,Be([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),H(i,Be([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),ko(i,t,t.alum,-.028,.032,-.043,-.068);let n=Ti(i,"mag",e);H(n,Be(Gm(.11,.046,-.07,.13,.016),.028,.003),t.steel),H(n,Bt(.032,.01,.072),t.poly,0,-.2,.094),H(i,Xt(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8),id(i,t,.028,.003,.17,6,.05,.026),No(i,t,-.115,.14,.034),No(i,t,.145,.49,.029),H(i,Xt(.0095,.12),t.steel,0,0,.5),H(i,Xt(.015,.065),t.steel,0,0,.62);for(let o=0;o<3;o++)for(let l of[-.0152,.0152])H(i,Bt(.003,.016,.009),t.bore,l,0,.634+o*.016);H(i,Xt(.0055,.002),t.bore,0,0,.686),H(i,Xt(.016,.19),t.alum,0,.004,-.31),H(i,Be([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),H(i,Bt(.047,.138,.012),t.rubber,0,-.032,-.41),H(i,Bt(.046,.006,.016),t.alum,0,.031,-.112),H(i,Bt(.002,.017,.045),t.bore,.0167,.012,.02);let s=Ti(i,"bolt",e);H(s,Bt(.002,.012,.04),t.steel,.016,.012,.02);for(let o of[-.016,.016])Kn(i,t,o,-.015,-.095),Kn(i,t,o,-.015,.03),Kn(i,t,o,-.028,-.028);for(let o of[-.03,.085])H(i,Bt(.03,.026,.016),t.alum,0,.05,o),H(i,gh([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,o);H(i,gh([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),H(i,Xt(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),H(i,Xt(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),H(i,Xt(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),H(i,Xt(.0225,.001,28),t.glass,0,.074,.209);let r=Ti(i,"lens",e),a=H(r,new tr(.0172,32),t.glass,0,.074,-.114);a.userData.keep=!0,xh(i,t,.0148,.0342,-.11,.135),Hn(i,t,.0167,-.0082,-.105,.12,.0011),Hn(i,t,.0167,.025,-.112,.135),Hn(i,t,.0157,-.066,.045,.11),H(i,Ce(.008,.009,.022,.003),t.alum,.019,.016,-.062),H(i,Xt(.0042,.004,12),t.edge,.019,.016,-.077),Fo(i,"MARROW 7.62 GH-3355",.0157,-.05,.078,.046,.0056,!0),yr(i,t,.0165,.02,.12),yh(i,t,[[-.038,-.056],[-.05,-.122],[-.086,-.118],[-.076,-.066]],.016,t.stipOdg);for(let o of[-.24,-.33])H(i,Xt(.0045,.006,12),t.edge,.0285,.047,o,0,Math.PI/2);Hn(i,t,.0226,.036,-.395,-.2),Hn(i,t,.0226,-.06,-.39,-.23),H(i,Xt(.005,.003,12),t.bore,.0242,-.08,-.38,0,Math.PI/2),rd(i,t,.0218,.074,-.108,7,.006,24);for(let o of[.1,.104,.108])H(i,Xt(.0113,.0012,20),t.bore,0,o,.035,Math.PI/2);for(let o of[.0126,.0166,.0206])H(i,Xt(.0113,.0012,20),t.bore,o,.074,.035,0,Math.PI/2);for(let o=0;o<10;o++){let l=o/10*Math.PI*2;H(i,Bt(8e-4,.004,.0012),t.edge,Math.cos(l)*.0114,.106,.035+Math.sin(l)*.0114,0,-l)}return H(i,Bt(.0012,.0016,.004),t.edge,0,.0962,-.085),Fo(i,"GH 3-12x44",.0158,.074,.03,.034,.0045,!0),{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},sd={};function Xm(i){if(sd[i])return sd[i];let t=ad(),e=new Re,n=cd[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let d of Object.keys(o.attributes))d!=="position"&&d!=="normal"&&o.deleteAttribute(d);let l=a.material.color||new Wt(.2,.2,.2),c=o.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);o.setAttribute("color",new Ne(h,3)),o.setAttribute("uv",new Ne(new Float32Array(c*2),2)),s.push(o),a.geometry.dispose()});let r=xr(s);return s.forEach(a=>a.dispose()),r.rotateY(Math.PI),sd[i]={geo:r,meta:n}}var Hb={vesper:[-.335,-.017,.034],halcyon:[-.355,-.017,.04],marrow:[-.405,-.032,.045],breaker:[-.375,-.048,.036]};function Gb(i,t,e,n,s,r){if(!s)return;let a=u=>s[u]&&Lt[s[u].key]?Lt[s[u].key].mod:null,o=a("muzzle");if(o){let u=(e.mountU??e.muzzleU)-.004,f=o.r,p=o.len;if(o.noise<1)H(i,Xt(f,p,20),t.alum,0,0,u),H(i,Xt(f*1.05,.014,20),t.steel,0,0,u),H(i,Xt(f*1.03,.008,20),t.steel,0,0,u+p-.008),rd(i,t,f*1.012,0,u+.03,Math.floor((p-.05)/.012),.012,20),H(i,Xt(f*.42,.002),t.bore,0,0,u+p);else{H(i,Xt(f,p,12),t.steel,0,0,u);for(let x=0;x<3;x++)for(let g of[-1,1])H(i,Bt(.003,f*1.1,.007),t.bore,g*f*.92,0,u+.012+x*.012);H(i,Xt(f*.55,.002),t.bore,0,0,u+p)}e.muzzleU=u+p}let l=a("grip");if(l&&e.fore&&!n.pump){let u=e.fore[0]+.065,f=e.fore[1]+.008;if(l.ads<1)H(i,Be([[u-.05,f],[u+.03,f],[u+.03,f-.014],[u-.035,f-.032]],.02,.003),t.poly);else{H(i,Be([[u-.013,f],[u+.014,f],[u+.011,f-.085],[u-.013,f-.082]],.022,.004),t.poly);for(let p=0;p<4;p++)H(i,Bt(.0226,.0012,.027),t.bore,0,f-.022-p*.015,u);H(i,Xt(.0118,.006,14),t.poly,0,f-.085,u,Math.PI/2)}}let c=a("mag");if(c&&n.mag){let u=c.magK>=2?1.5:1.3,f=e.magAt?e.magAt[1]+.01:-.118;n.mag.scale.y=u,n.mag.position.y=f*(1-u)}let h=a("stock"),d=Hb[r];if(h&&d){let[u,f,p]=d;if(h.recoil<1){H(i,Ce(p*1.06,.12,.016,.004),t.rubber,0,f,u-.006),H(i,Ce(p*.85,.012,.1,.003),t.poly,0,f+.058,u+.07);for(let x of[-1,1])H(i,Xt(.0035,.004,10),t.edge,x*p*.43+.002,f+.05,u+.07,0,Math.PI/2)}else H(i,Ce(p*.9,.1,.008,.003),t.alum,0,f,u-.002)}}function qm(i){let t=ad(),e=new Re;return cd[i](e,t,{}),od(e),e}function $m(i,t=null){let e=ad(),n=new Re,s={},r=cd[i](n,e,s);return Gb(n,e,r,s,t,i),Ob(n,e,r.grip,r.tilt,r.trigV),r.fore?Bb(Ti(n,"lh",s),e,r.fore,r.foreR):zb(Ti(n,"lh",s),e,r.grip,r.tilt),od(n),r.ads=[0,-r.sightH,r.eyeU-r.eyeDist],{group:n,meta:r,parts:s}}function vh(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var zo=new As(new Uint8Array([0,0,0,255]),1,1);zo.needsUpdate=!0;var Ye={tRefl:{value:zo},uReflMat:{value:new ee},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},Oo=new D,_h=new D,bh=new D,hd=new ee,Bo=new ri,Ym=new Le,ds=new Le,Sh=class{constructor(){this.rt=new Ke(4,4,{type:on,generateMipmaps:!0,minFilter:vi}),this.cam=new en,this.hide=[],this.scale=.5,this.on=!0,Ye.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(!this.on){Ye.uReflOn.value=0,Ye.tRefl.value=zo;return}let s=this.cam;n.updateMatrixWorld(),Oo.setFromMatrixPosition(n.matrixWorld),hd.extractRotation(n.matrixWorld),_h.set(0,0,-1).applyMatrix4(hd).add(Oo),bh.set(0,1,0).applyMatrix4(hd),s.position.set(Oo.x,-Oo.y,Oo.z),s.up.set(bh.x,-bh.y,bh.z),s.lookAt(_h.x,-_h.y,_h.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,Ye.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),Bo.set(new D(0,1,0),0).applyMatrix4(s.matrixWorldInverse),ds.set(Bo.normal.x,Bo.normal.y,Bo.normal.z,Bo.constant);let a=r.elements;Ym.set((Math.sign(ds.x)+a[8])/a[0],(Math.sign(ds.y)+a[9])/a[5],-1,(1+a[10])/a[14]);let o=ds.dot(Ym);Math.abs(o)>1e-5&&(ds.multiplyScalar(2/o),a[2]=ds.x,a[6]=ds.y,a[10]=ds.z+1-.003,a[14]=ds.w),s.projectionMatrixInverse.copy(r).invert(),Ye.uReflOn.value=0,Ye.tRefl.value=zo;for(let c of this.hide)c.visible=!1;let l=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(l);for(let c of this.hide)c.visible=!0;Ye.tRefl.value=this.rt.texture,Ye.uReflOn.value=1}dispose(){this.rt.dispose(),Ye.tRefl.value===this.rt.texture&&(Ye.tRefl.value=zo)}},Km=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function Jm(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ye,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Km),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function jm(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=Ye.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Km),e.fragmentShader=`varying vec3 vLkW;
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
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function Qm(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function tg(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let o=0;o<46;o++)for(let l=0;l<46;l++)i.at(l,o)===1&&s.fillRect(l*8-1.5,o*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let o of i.colliders||[])o.y1>.25&&s.fillRect(o.x0*r-1,o.z0*r-1,(o.x1-o.x0)*r+2,(o.z1-o.z0)*r+2);s.filter="none";let a=new Jn(n);return a.colorSpace=Ui,a.flipY=!1,a.minFilter=Mn,a.generateMipmaps=!1,Ye.tAO.value&&Ye.tAO.value.dispose(),Ye.tAO.value=a,Ye.uWorld.value=92,a}var Zm={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},Vb=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Wb=`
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
    float d=length(p/vec2(.132,.033));
    float hull=1.-smoothstep(.97,1.04,d);
    float fins=step(abs(p.x+.112),.018)*step(abs(p.y),.04);
    float cabin=step(abs(p.x-.015),.042)*step(abs(p.y+.032),.008);
    c=mix(c,vec3(.57,.48,.42)*(.91+p.y*9.+.06*cos(p.x*190.)),max(hull,max(fins,cabin))*.92);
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
  c += uHaze * 0.04 * pow(clamp(1.0 - abs(dot(rd, vN)), 0.0, 1.0), 3.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(8.0)), 1.0);
  #include <colorspace_fragment>
}`,Mh=[];function eg(i="solstice"){let t=Zm[i]||Zm.solstice,e=s=>new D(...s),n=new dn({uniforms:{uTime:{value:0},uRain:{value:t.rain},uLit:{value:t.lit},uFogK:{value:t.fog},uTop:{value:e(t.top)},uHor:{value:e(t.hor)},uHaze:{value:e(t.haze)},uBld:{value:e(t.bld)},uWin:{value:e(t.win)},uWin2:{value:e(t.win2)},uAcc:{value:e(t.acc)},uSunC:{value:e(t.sun)},uSun:{value:new D(-40,7,-25).normalize()}},vertexShader:Vb,fragmentShader:Wb});return Mh.push(n),Mh.length>3&&Mh.shift(),n}function ng(i){Ye.uTime.value+=i;for(let t of Mh)t.uniforms.uTime.value+=i;for(let t of vr)t(Ye.uTime.value)}function ig(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=Ye.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var vr=[],ud=[],la=i=>ud.push(i),sg=()=>ud.splice(0);function rg(){vr.length=0,ud.length=0}function Ho(i=4583644,t=.6,e=1,n=!1){return new dn({defines:n?{LAND:1}:{},uniforms:{uTime:Ye.uTime,uCol:{value:new Wt(i).multiplyScalar(e)},uSpin:{value:t}},vertexShader:`uniform float uTime, uSpin; varying vec3 vWP, vWN, vLP;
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
}`,transparent:!0,blending:ci,depthWrite:!1,side:wn})}function ag(){return new dn({uniforms:{uTime:Ye.uTime},vertexShader:"varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vL, vWP, vWN;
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
}`,transparent:!0,depthWrite:!1})}function og(i=.9){return new dn({uniforms:{uTime:Ye.uTime,tRefl:Ye.tRefl,uReflMat:Ye.uReflMat,uReflOn:Ye.uReflOn,uDepth:{value:i}},vertexShader:"uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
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
}`})}var Ft=Math.random,Vn=xt,Ee=i=>new pn(i),Hs=(i,t,e)=>new Fe({color:new Wt(i,t,e)});function Ze(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function Xb(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function Ei(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let a=(Ft()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function Vo(i,t,e,n,s,r){let a=Xb(e);return{map:xn(t,r,!0),normalMap:Zn(a,i,s,r),roughnessMap:n?xn(n,r):null}}function qb(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let h=-20;h<=20;h++){let d=c*128+h*32,u=-c*128+h*32;for(let f of[[d,u,128,32],[d+128,u+32-128,32,128]]){let p=(f[0]%512+512)%512,x=(f[1]%512+512)%512,g=p+","+x+","+f[2];n.has(g)||(n.add(g),s.push([p,x,f[2],f[3]]))}}let r=(c,h)=>{for(let d of s)for(let u of[0,-512])for(let f of[0,-512])h(c,d[0]+u,d[1]+f,d[2],d[3])},a=Ze(512,512,c=>{for(let h of s)h.c=`hsl(${24+Ft()*9},${38+Ft()*16}%,${25+Ft()*13}%)`;r(c,(h,d,u,f,p)=>{let x=s.find(m=>(m[0]-d)%512===0&&(m[1]-u)%512===0&&m[2]===f);h.fillStyle=x.c,h.fillRect(d,u,f,p),h.save(),h.beginPath(),h.rect(d,u,f,p),h.clip();let g=f>p;for(let m=0;m<7;m++){h.strokeStyle=`rgba(${Ft()<.5?"35,18,8":"120,72,38"},${.12+Ft()*.18})`,h.lineWidth=.6+Ft()*1.4,h.beginPath();let v=Ft()*(g?p:f),y=.02+Ft()*.05,_=1+Ft()*2,w=Ft()*6;for(let M=0;M<=(g?f:p);M+=4)g?h.lineTo(d+M,u+v+Math.sin(M*y+w)*_):h.lineTo(d+v+Math.sin(M*y+w)*_,u+M);h.stroke()}h.restore(),h.strokeStyle="rgba(18,9,4,.75)",h.lineWidth=1.5,h.strokeRect(d+.5,u+.5,f-1,p-1)}),Ei(c,512,512,10)}),o=Ze(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(h,d,u,f,p)=>{h.fillStyle=`rgb(${215+Ft()*40|0},0,0)`,h.strokeStyle="#000",h.lineWidth=2.5,h.strokeRect(d,u,f,p)})}),l=Ze(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(h,d,u,f,p)=>{h.strokeStyle="rgb(220,220,220)",h.lineWidth=2,h.strokeRect(d,u,f,p)}),Ei(c,512,512,30)});return Vo(512,a,o,l,3,1)}function dd(i="solstice"){let n=i==="matrix",s=(l,c,h)=>{let d=n?6:4;for(let u=0;u<d;u++){let f=c+Ft()*256,p=h+Ft()*256,x=Ft()*6.28,g=[];for(let v=0;v<70;v++)g.push([f,p]),x+=(Ft()-.5)*.5,f+=Math.cos(x)*6,p+=Math.sin(x)*6;let m=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[v,y]of m)l.lineWidth=v*(.5+Ft()),l.strokeStyle=y,l.beginPath(),g.forEach(_=>l.lineTo(_[0],_[1])),l.stroke()}},r=Ze(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let d=c*256,u=h*256,f=l.createLinearGradient(d,u,d+256,u+256);if(n){let p=26+Ft()*10;f.addColorStop(0,`rgb(${p},${p+5},${p+7})`),f.addColorStop(1,`rgb(${p-6},${p-1},${p+1})`)}else{let p=222+Ft()*10;f.addColorStop(0,`rgb(${p},${p-8},${p-18})`),f.addColorStop(1,`rgb(${p-12},${p-20},${p-32})`)}l.fillStyle=f,l.fillRect(d,u,256,256),l.save(),l.beginPath(),l.rect(d,u,256,256),l.clip(),l.filter="blur(3px)";for(let p=0;p<4;p++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+Ft()*35|0},${145+Ft()*30|0},${100+Ft()*25|0},0.08)`,l.beginPath(),l.ellipse(d+Ft()*256,u+Ft()*256,28+Ft()*55,16+Ft()*38,Ft()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,d,u),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ei(l,512,512,4)}),a=Ze(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),o=Ze(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let d=(n?42:32)+(Ft()*(n?16:24)|0);l.fillStyle=`rgb(${d},${d},${d})`,l.fillRect(c*256,h*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(Ft()*512,Ft()*512,30+Ft()*75,16+Ft()*40,Ft()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Ei(l,512,512,n?12:10)});return Vo(512,r,a,o,n?2.6:2,1)}function $b(){let t=Ze(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,a,o)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,a),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,o*.55,o*.18,o*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,a,o*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,a,o*.14,0,7),n.fill()};s(128,128,44);for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s(r,a,30);n.fillStyle="#ababab";for(let[r,a]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,a,6,0,7),n.fill();Ei(n,256,256,34)}),e=Qn(256,{blur:0});return{map:xn(t,2,!0),normalMap:Zn(e,256,2.2,2),roughnessMap:null}}function Yb(){let e=Ze(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32){let l=228+Ft()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(o+1.5,a+1.5,29,29)}Ei(r,256,256,6)}),n=Ze(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)}),s=Ze(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)});return Vo(256,e,n,s,2,1)}var wh={};function hg(i="solstice"){if(wh[i])return wh[i];let t=i==="matrix",e=$b(),n=qb(),s=dd(i),r=Yb();return wh[i]=[Ee({...e,roughness:.97,normalScale:new Vn(.7,.7)}),Ee({...n,roughness:1,normalScale:new Vn(.6,.6),envMapIntensity:1.15}),Ee({...s,roughness:1,normalScale:new Vn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Ee({...r,color:t?new Wt(2239534):new Wt(16777215),roughness:t?.5:1,normalScale:new Vn(.6,.6),envMapIntensity:t?1.4:.8})],wh[i]}var Th={};function ug(i="solstice"){if(Th[i])return Th[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,a=Math.round(e-1*n),o=a+12,l=e-22,c=(p,x,g)=>{p.save(),p.translate(x,g),p.scale(1,s),p.beginPath();for(let m of[1,-1])p.moveTo(0,-46),p.bezierCurveTo(m*34,-34,m*38,2,m*10,12),p.bezierCurveTo(m*34,20,m*22,44,0,50);p.fill(),p.beginPath(),p.arc(0,-56,6,0,7),p.fill(),p.lineWidth=3;for(let m of[1,-1])p.beginPath(),p.arc(m*30,-6,10,.5,5.6),p.stroke(),p.beginPath(),p.moveTo(m*8,54),p.quadraticCurveTo(m*30,64,m*44,52),p.stroke();p.restore()},h=(p,x,g,m,v,y,_,w)=>{if(p.fillStyle=x,p.fillRect(0,0,e,a),w){p.save(),p.beginPath(),p.rect(0,r,e,a-r),p.clip();for(let M=0;M<8;M++)for(let b=-1;b<5;b++)w(p,b*128+M%2*64+64,r+30+M*128*s);p.restore()}p.fillStyle=g,p.fillRect(0,0,e,r),p.fillStyle=m,p.fillRect(0,a,e,o-a),p.fillStyle=v,p.fillRect(0,o,e,l-o);for(let M of[18,e/2+10])p.fillStyle=y,p.fillRect(M,o+14,e/2-28,l-o-28);p.fillStyle=_,p.fillRect(0,l,e,e-l)},d=Ze(e,e,p=>{if(t){h(p,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),p.save(),p.beginPath(),p.rect(0,r,e,a-r),p.clip();for(let m=0;m<14;m++){let v=Ft()*e,y=r+Ft()*(a-r),_=Math.PI*.48+(Ft()-.5)*.6;p.strokeStyle=m%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",p.lineWidth=1.2+Ft()*2.8,p.beginPath();for(let w=0;w<45;w++)p.lineTo(v,y),_+=(Ft()-.5)*.4,v+=Math.cos(_)*6,y+=Math.sin(_)*6;p.stroke()}p.restore(),p.fillStyle="rgba(6,10,11,0.55)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,a-r);p.fillStyle="rgba(130,114,78,0.28)",p.fillRect(0,r,e,2),p.fillRect(0,a+2,e,2)}else{h(p,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(m,v,y)=>{m.fillStyle="rgba(155,115,62,.14)",m.strokeStyle="rgba(155,115,62,.14)",c(m,v,y)}),p.fillStyle="rgba(110,82,52,.14)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,a-r);p.fillStyle="#c89e52",p.fillRect(0,r,e,3),p.fillStyle="#2c180c",p.fillRect(0,a-3,e,3),p.fillRect(0,o-2,e,3),p.fillStyle="rgba(255,220,160,.28)",p.fillRect(0,a+2,e,2)}let x=p.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),p.fillStyle=x,p.fillRect(0,0,e,72);let g=p.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),p.fillStyle=g,p.fillRect(0,e-56,e,56),Ei(p,e,e,6)}),u=Ze(e,e,p=>h(p,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,m)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,m)})),f=Ze(e,e,p=>h(p,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Th[i]=Ee({...Vo(e,d,u,f,5,1),roughness:1,normalScale:new Vn(.8,.8),envMapIntensity:t?1.25:.9}),Th[i]}var Eh={};function dg(i="solstice"){if(Eh[i])return Eh[i];let t=i==="matrix",e=256,n=26,s=Ze(e,e,a=>{a.fillStyle=t?"#131a1c":"#efe5d2",a.fillRect(0,0,e,e);let o=a.createLinearGradient(0,n,0,e-n);t?(o.addColorStop(0,"#0c1113"),o.addColorStop(.2,"#182124"),o.addColorStop(1,"#131a1c")):(o.addColorStop(0,"#bfa98c"),o.addColorStop(.16,"#f2e8d4"),o.addColorStop(1,"#e6dac4")),a.fillStyle=o,a.fillRect(n,n,e-2*n,e-2*n),a.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",a.lineWidth=2.5,a.strokeRect(n,n,e-2*n,e-2*n),a.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),Ei(a,e,e,5)}),r=Ze(e,e,a=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),a.fillStyle="#555",a.fillRect(n,n,e-2*n,e-2*n),a.fillStyle="#888",a.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return Eh[i]=Ee({...Vo(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Vn(.7,.7)}),Eh[i]}var Ah=null;function fd(){if(Ah)return Ah;let i=(p,x)=>Ze(256,256,(g,m,v)=>{g.fillStyle=p,g.fillRect(0,0,m,v);for(let y=0;y<80;y++){let _=Ft()*v,w=2+Ft()*6,M=.01+Ft()*.03,b=Ft()*6;g.strokeStyle=`rgba(${Ft()<.6?x:"160,110,70"},${.12+Ft()*.25})`,g.lineWidth=.6+Ft()*2,g.beginPath();for(let S=0;S<=m;S+=4)g.lineTo(S,_+Math.sin(S*M+b)*w);g.stroke()}Ei(g,m,v,8)}),t=Qn(128,{blur:1}),e=Qn(128,{blur:0}),n=Zn(t,128,1.5,3),s=Zn(e,128,2.5,12),r=Bs(t,128,.5,.25,3),a=p=>(p.userData.box=!0,p),o=a(Ee({map:xn(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Vn(.2,.2),envMapIntensity:1.1})),l=a(Ee({map:xn(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Vn(.2,.2)})),c=p=>a(Ee({color:p,roughness:.95,normalMap:s,normalScale:new Vn(.5,.5)})),h=dd(),d=dd("matrix"),u=xn(Ze(512,512,(p,x,g)=>{p.fillStyle="#0b1012",p.fillRect(0,0,x,g);for(let m=0;m<16;m++){let v=m*32+2;p.fillStyle=m%3===0?"#141c1f":"#101618",p.fillRect(8,v,x-16,28),p.strokeStyle="#222e32",p.lineWidth=1,p.strokeRect(8,v,x-16,28),p.fillStyle="#070a0b";for(let y=22;y<x-110;y+=14)p.fillRect(y,v+7,8,14);for(let y=0;y<4;y++){let _=x-92+y*18,w=Ft();p.fillStyle=w<.55?"#4ce8d8":w<.8?"#58e078":"#e8a848",p.fillRect(_,v+11,5,5)}}}),1,!0),f=xn(Ze(256,192,(p,x,g)=>{p.fillStyle="#081416",p.fillRect(0,0,x,g),p.strokeStyle="#2b7a74",p.lineWidth=2,p.strokeRect(6,6,x-12,g-12),p.fillStyle="#4ce0cf",p.fillRect(14,14,x-28,18),p.fillStyle="#081416",p.font="bold 11px monospace",p.fillText("MATRIX // NODE_60F",20,27),p.fillStyle="rgba(76,224,207,0.75)";for(let m=0;m<6;m++)p.fillRect(16,44+m*16,80+m*53%110,6);p.strokeStyle="#6cf5e6",p.lineWidth=2,p.beginPath();for(let m=16;m<x-16;m+=6)p.lineTo(m,158+Math.sin(m*.08)*12);p.stroke()}),1,!0);return Ah={onyx:a(Ee({roughness:.27,map:xn(Ze(512,512,p=>{p.fillStyle="#191719",p.fillRect(0,0,512,512);for(let x=0;x<44;x++){p.strokeStyle=x%5?"#413734":"#bb9157",p.lineWidth=x%5?2:.9;let g=Ft()*900-180;p.beginPath();for(let m=0;m<=512;m+=8)p.lineTo(m,g),g+=Ft()*14-10;p.stroke()}Ei(p,512,512,9)}),1,!0)})),wood:o,oak:l,dark:a(Ee({map:o.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Vn(.2,.2)})),leather:a(Ee({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Vn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:a(Ee({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Vn(.3,.3)})),darkMarble:a(Ee({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,roughness:1,normalScale:new Vn(.4,.4),envMapIntensity:1.3})),darkMetal:Ee({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Vn(.18,.18)}),rackFace:Ee({map:u,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Ee({map:f,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Ee({color:13936212,metalness:.95,roughness:.24}),steel:Ee({color:9409947,metalness:.85,roughness:.35}),black:Ee({color:1908257,metalness:.6,roughness:.45}),ceramic:Ee({color:1710620,roughness:.25}),white:Ee({color:16052714,roughness:.3}),plant:Ee({color:2905128,roughness:.7}),green:Ee({color:4147770,roughness:.7}),red:Ee({color:9053216,roughness:.5}),amber:Ee({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Ee({color:1853988,roughness:.08,emissive:666128}),bottleC:Ee({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:Qm(Ee({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:Hs(2.2,1.45,.8),bulb:Hs(3.6,2.6,1.6),led:Hs(2.1,1.4,.85),cyanLed:Hs(.45,2.05,1.95),whiteLed:Hs(1.85,2.15,2.2),back:Hs(1.1,.62,.32),candle:Hs(3,1.6,.6),screen:Hs(.4,1.4,2.6)},Ah}var sn=(i,t,e,n=.04)=>new Os(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),tt=(i,t,e)=>new un(i,t,e),ne=(i,t,e=16,n=i,s=!1)=>new ai(n,i,t,e,1,s),Go=(i,t=20)=>new sr(i.map(e=>new Vn(e[0],e[1])),t);function N(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,d=1){let u=new jt(t,e);return u.position.set(n,s,r),u.rotation.set(a,o,l),u.scale.set(c,h,d),i.add(u),u}function ti(i,t,e,n){let s=new Re;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function Zb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s));n[s*2]=r>=a&&r>=o?t.getZ(s):t.getX(s),n[s*2+1]=a>r&&a>o?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Ne(n,2))}function pd(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[],r=[],a=new Set;i.traverse(o=>{o.userData.dyn&&(r.push(o),o.traverse(l=>a.add(l)))}),i.traverse(o=>{if(!o.isMesh||a.has(o))return;let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();l.applyMatrix4(o.matrixWorld);for(let c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);(o.material.userData.box||!l.attributes.uv)&&Zb(l),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(l),s.push(o.geometry)});for(let[o,l]of n){let c=xr(l);l.forEach(d=>d.dispose());let h=new jt(c,o);h.receiveShadow=!0,h.castShadow=e,t.add(h)}s.forEach(o=>o.dispose());for(let o of r)o.matrixWorld.decompose(o.position,o.quaternion,o.scale),t.add(o)}function lg(i,t,e,n,s){let r=ti(i,e,n,s);N(r,sn(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[a,o]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])N(r,ne(.018,.44,8),t.wood,a,.22,o);N(r,sn(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),N(r,tt(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),N(r,tt(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var Kb=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],Rh=null;function cg(){if(Rh)return Rh;let i=Ho(4583644,.35,.7);return i.wireframe=!0,Rh={wire:i,globe:Ho(4583644,.35,.4,!0),ring:Ho(8059135,-.25,1),cone:Ho(4583644,0,.18),liquid:ag()},Rh}var Ih={column(i,t){Ih.pillar(i,t,"solstice"),N(i,tt(1.14,5.6,1.14),t.onyx,0,6.2);for(let e of[4.1,7.88,8.05,8.28,8.6]){let n=1.2+Math.max(0,e-7.9);N(i,tt(n,.12,n),t.brass,0,e)}for(let e=0;e<4;e++){let n=ti(i,0,0,e*Math.PI/2);for(let s of[-1,1]){for(let r of[.46,.53])N(n,tt(.027,4.7,.04),t.brass,r*s,5.61,.58);for(let r of[4.7,4.84,7.2,7.34])N(n,tt(.74,.055,.04),t.brass,s*.24,r,.58,0,0,s*.86)}}},velvet(i,t){for(let e of[-.61,0,.61]){N(i,tt(.55,.12,.49),t.fabric,e,.47),N(i,tt(.52,.56,.09),t.fabric,e,.77,.23,-.09),N(i,ne(.26,.09,12),t.fabric,e,1.04,.255,Math.PI/2,0,0,1,1,.48);for(let n of[-1,1])for(let s of[-1,1])N(i,tt(.042,.44,.042),t.wood,e+n*.212,.22,s*.2);N(i,tt(.53,.02,.51),t.brass,e,.405)}},rostrum(i,t){N(i,tt(1.95,.16,1.8),t.wood,0,.08);for(let[e,n,s]of[[.88,.21,.1],[.56,.68,.86],[.92,1.14,.085]])N(i,tt(e,s,e*.66),t.brass,0,n);N(i,tt(.48,.78,.39),t.onyx,0,.68);for(let e=-5;e<=5;e++)N(i,tt(.012,.33,.02),t.brass,.18*Math.sin(e*.26),.64+.18*Math.cos(e*.26),.21,0,0,-e*.26)},antique(i,t){N(i,tt(1.25,.78,.72),t.onyx,0,.39),N(i,tt(.32,.09,.024),t.brass,0,.63,.37),N(i,tt(1.2,.95,.68),t.glass,0,1.28);for(let e of[.8,1.76])N(i,tt(1.27,.045,.73),t.brass,0,e);N(i,tt(.95,.025,.45),t.shade,0,1.72);for(let e of[-.6,.6])for(let n of[-.34,.34])N(i,tt(.018,.96,.018),t.brass,e,1.28,n);N(i,Go([[.12,0],[.09,.06],[.16,.22],[.14,.32],[.052,.41],[.08,.53]],16),t.white,-.32,.82);for(let e of[.89,1])N(i,tt(.32,.09,.22),e<1?t.red:t.brass,.25,e,.1);N(i,ne(.047,.69,10),t.cream,.14,.88,-.17,0,0,Math.PI/2)},barrier(i,t){for(let e of[-.59,.59])for(let n of[-1,1])N(i,tt(.09,1.07,.08),t.oak,e,.5,n*.16,n*-.34);N(i,tt(1.88,.24,.1),t.oak,0,.87);for(let e of[-1,1])for(let n=-4;n<=4;n++)N(i,tt(.093,.235,.011),n%2?t.cream:t.dark,n*.2,.87,e*.054,0,0,-.37);N(i,tt(1.42,.09,.06),t.wood,0,.39)},strongbox(i,t){N(i,tt(1.34,1.64,.85),t.dark,0,.82,-.4),N(i,tt(1.22,1.52,.09),t.brass,0,.82,.055),N(i,tt(1.13,1.43,.06),t.onyx,0,.82,.12),N(i,new an(.24,.025,6,20),t.brass,0,.82,.24);for(let e=0;e<3;e++)N(i,tt(.5,.025,.03),t.brass,0,.82,.24,0,0,e*Math.PI/3);N(i,ne(.025,.3),t.brass,.36,1.79,-.4),N(i,ne(.2,.2,8,.12),t.shade,.36,1.96,-.4)},bed:(i,t)=>{N(i,sn(1.85,.3,2,.03),t.wood,0,.15,.02),N(i,sn(1.74,.24,1.9,.07),t.cloth,0,.42,.02),N(i,sn(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])N(i,sn(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);N(i,sn(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)N(i,new Je(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{N(i,sn(1.9,.3,.86,.05),t.leather,0,.25,0),N(i,sn(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])N(i,sn(.18,.56,.86,.07),t.leather,e*.86,.38,0),N(i,sn(.8,.14,.64,.06),t.leather,e*.41,.46,.06),N(i,sn(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])N(i,ne(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{N(i,ne(.3,.03,24),t.black,0,.015,0),N(i,ne(.06,.72,12),t.black,0,.37,0),N(i,ne(.55,.04,32),t.oak,0,.74,0),N(i,ne(.585,.02,32),t.cloth,0,.77,0),N(i,ne(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])N(i,ne(.11,.012,20),t.white,e,.787,0),N(i,ne(.025,.1,10,.03),t.glass,e*.6,.83,.25);N(i,ne(.035,.07,10),t.candle,0,.82,0),N(i,Go([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),lg(i,t,-.74,0,Math.PI/2),lg(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{N(i,ne(.2,.02,20),t.brass,0,.01,0),N(i,ne(.025,.68,10),t.brass,0,.35,0),N(i,new an(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),N(i,sn(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{N(i,Go([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),N(i,ne(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;N(i,new Je(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+Ft()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){N(i,sn(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),N(i,tt(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),N(i,sn(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])N(i,tt(.045,3.4-.44,.045),t.black,n,3.4/2,s),N(i,tt(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}N(i,tt(1.14,3.4,1.14),t.onyx,0,3.4/2);for(let n of[.06,.17,.27,1.38,3.12,3.23,3.34]){let s=1.21+Math.max(0,.29-Math.min(n,3.4-n));N(i,tt(s,.085,s),t.brass,0,n)}for(let n=0;n<4;n++){let s=ti(i,0,0,n*Math.PI/2);for(let r of[-1,1]){N(s,tt(.027,3,.03),t.brass,r*.51,1.7,.58);for(let a of[.75,.84,2.52,2.61])N(s,tt(.69,.045,.04),t.brass,r*.245,a,.58,0,0,-r*.77)}}},shelf:(i,t)=>{for(let s of[-1,1])N(i,tt(.06,2.3,.46),t.wood,s*.9,1.15,-.74);N(i,tt(1.76,2.3,.03),t.back,0,1.15,-.96),N(i,tt(1.84,.5,.46),t.wood,0,.25,-.74),N(i,tt(1.9,.08,.5),t.wood,0,2.34,-.74);let e=Go(Kb,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){N(i,tt(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+Ft()*.08)if(Ft()<.8){let a=.8+Ft()*.45;N(i,e,n[Ft()*3|0],r,s+.013,-.74+(Ft()-.5)*.12,0,0,0,a,a,a)}}N(i,tt(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{N(i,tt(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])N(i,tt(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)N(i,tt(.3,.012,.012),t.black,e,1.78+n*.05,-.345);N(i,tt(.02,.14,.03),t.black,e+.18,1.1,-.34)}N(i,tt(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{N(i,tt(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])N(i,sn(.54,.62,.04,.015),t.wood,e,.52,-.06);N(i,sn(2,.06,.86,.02),t.marble,0,1.01,-.4),N(i,tt(1.9,.015,.02),t.led,0,.975,.01),N(i,ne(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])N(i,tt(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])N(i,Go([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{N(i,sn(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){N(i,tt(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)N(i,tt(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}N(i,ne(.08,.02,14),t.brass,.55,.785,-.62),N(i,ne(.01,.36,6),t.brass,.55,.96,-.62),N(i,ne(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),N(i,tt(.34,.015,.24),t.black,-.15,.785,-.36),N(i,tt(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){N(i,tt(.9,.92,.9),t.darkMarble,0,.46,0),N(i,tt(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])N(i,tt(.025,.88,.025),t.darkMetal,n,1.38,s);N(i,tt(.84,.88,.84),t.glass,0,1.38,0),N(i,tt(.9,.06,.9),t.darkMetal,0,1.82,0),N(i,tt(.72,.02,.72),t.whiteLed,0,1.78,0),N(i,new Qr(.14,.04,80,10),t.steel,0,1.26,0,.4,Ft()*3,0),N(i,new rr(.09),t.cyanLed,0,1.26,0);return}N(i,tt(.9,1.1,.9),t.marble,0,.55,0),N(i,tt(.96,.03,.96),t.brass,0,1.115,0),N(i,new Qr(.15,.045,80,10),t.brass,0,1.42,0,.4,Ft()*3,0)},bench:(i,t)=>{N(i,sn(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])N(i,tt(.08,.3,.56),t.darkMetal,e,.15,0);N(i,tt(1.6,.03,.06),t.steel,0,.28,0)},holo:(i,t)=>{let e=cg();N(i,ne(.34,.1,8),t.darkMetal,0,.05,0),N(i,ne(.2,.82,8,.17),t.darkMetal,0,.5,0);for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8;N(i,tt(.03,.7,.04),t.steel,Math.cos(r)*.19,.5,Math.sin(r)*.19,0,-r)}N(i,ne(.27,.1,8),t.darkMetal,0,.96,0),N(i,new an(.235,.012,6,40),t.cyanLed,0,1.012,0,Math.PI/2),N(i,new an(.205,.008,6,40),t.cyanLed,0,.3,0,Math.PI/2),N(i,ne(.08,.04,16),t.whiteLed,0,1.03,0);let n=new Re;n.userData.dyn=!0,i.add(n),N(n,ne(.06,.42,28,.42,!0),e.cone,0,1.24,0),N(n,new Je(.44,28,18),e.wire,0,1.82,0),N(n,new Je(.42,32,20),e.globe,0,1.82,0);for(let[s,r,a]of[[1.35,.2,.62],[1.1,-.5,.68],[1.7,.7,.58]])N(n,new an(a,.005,4,72),e.ring,0,1.82,0,s,0,r)},coolpod:(i,t)=>{let e=cg(),n=-.45,s=2.35;N(i,ne(.64,.24,8),t.darkMetal,0,.12,n,0,Math.PI/8),N(i,ne(.64,.26,8),t.darkMetal,0,s+.13,n,0,Math.PI/8);for(let a of[.27,s-.02])N(i,ne(.62,.05,8),t.steel,0,a,n,0,Math.PI/8);N(i,tt(.62,s-.3,.5),t.darkMetal,0,s/2+.12,n),N(i,tt(.56,s-.45,.012),t.rackFace,0,s/2+.12,n+.252);for(let a=0;a<9;a++)N(i,tt(.5,.012,.012),t.cyanLed,0,.45+a*.2,n+.26);let r=new Re;r.userData.dyn=!0,i.add(r),N(r,ne(.55,s-.3,8,.55,!0),e.liquid,0,s/2+.12,n,0,Math.PI/8),N(i,ne(.6,s-.28,8,.6,!0),t.glass,0,s/2+.12,n,0,Math.PI/8);for(let a=0;a<8;a++){let o=a/8*Math.PI*2;N(i,tt(.035,s-.28,.035),t.darkMetal,Math.cos(o)*.6,s/2+.12,n+Math.sin(o)*.6,0,-o)}for(let a of[-.25,.25])N(i,ne(.05,3.4-s-.26,12),t.steel,a,(3.4+s+.26)/2,n-.2);N(i,tt(.2,.05,.02),t.screen,.3,.14,n+.6)},robotarm:(i,t)=>{N(i,sn(1.7,.08,.8,.015),t.darkMetal,0,.88,-.55);for(let c of[-1,1])N(i,tt(.08,.84,.7),t.darkMetal,c*.78,.42,-.55);N(i,tt(1.6,.02,.02),t.cyanLed,0,.85,-.16),N(i,sn(.3,.12,.22,.02),t.steel,-.35,.98,-.5),N(i,tt(.2,.02,.14),t.screen,-.35,1.045,-.5),N(i,ne(.16,.08,20),t.darkMetal,.42,.96,-.6);let e=new Re;e.position.set(.42,1,-.6),e.scale.setScalar(1.45),e.userData.dyn=!0,i.add(e),N(e,ne(.11,.16,18),t.steel,0,.08,0);let n=new Re;n.position.y=.18,e.add(n),N(n,new Je(.075,14,10),t.darkMetal,0,0,0),N(n,sn(.09,.5,.09,.02),t.steel,0,.25,0),N(n,tt(.012,.4,.012),t.cyanLed,.047,.25,0);let s=new Re;s.position.y=.5,n.add(s),N(s,new Je(.06,12,8),t.darkMetal,0,0,0),N(s,sn(.07,.42,.07,.015),t.steel,0,.21,0);let r=new Re;r.position.y=.42,s.add(r),N(r,ne(.045,.08,14),t.darkMetal,0,.02,0),N(r,new an(.046,.008,6,18),t.cyanLed,0,.05,0,Math.PI/2);for(let c of[-1,1])N(r,tt(.015,.09,.03),t.steel,c*.025,.1,0);let a=[],o=new Fe({color:new Wt(3.2,2.2,1.1),fog:!1});for(let c=0;c<7;c++){let h=N(r,tt(.004,.004,.05),o,0,.16,0);a.push(h)}let l=Ft()*6;vr.push(c=>{let h=Math.sin(c*3.1+l)>.2;for(let d=0;d<a.length;d++){let u=a[d],f=(c*7+d*.37)%1;if(u.visible=h,h){let p=d*2.4+Math.floor(c*7+d*.37)*1.7;u.position.set(Math.cos(p)*f*.14,.16+f*.08-f*f*.2,Math.sin(p)*f*.14),u.rotation.set(p,p*1.3,0),u.scale.setScalar(1-f)}}e.rotation.y=-.5+Math.sin(c*.45+l)*.9,n.rotation.x=.55+Math.sin(c*.6+l)*.3,s.rotation.x=1.45+Math.sin(c*.8+l*1.3)*.35,r.rotation.y=c*1.2})},serverbank:(i,t)=>{N(i,tt(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),N(i,tt(1.12,2.08,.03),t.rackFace,0,1.16,-.095),N(i,tt(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])N(i,tt(.025,.45,.03),t.black,e,1.16,-.055)}};function Jb(i,t,e){let n=ti(i,e.cx*2,e.cy*2,0),s=e.w*2/2,r=e.h*2/2,a=e.ceiling,o=e.type==="dome",l=o?t.darkMetal:t.brass,c=o?t.black:t.wood,h=o?t.cyanLed:t.led,d=a-3.4;N(n,tt(s*2,d,.14),c,0,a-d/2,r-.07);for(let u of[-1,1]){N(n,tt(.15,d,r*2),c,u*(s-.075),a-d/2);for(let f=-r+1;f<r;f+=2)N(n,tt(.12,d-.36,1.86),o?t.darkMetal:t.onyx,u*(s-.18),a-d/2,f),N(n,tt(.13,d-.55,.036),l,u*(s-.25),a-d/2,f+.86);for(let f of[3.47,3.68,a-.78])N(n,tt(.62,.16,r*2),l,u*(s-.31),f),N(n,tt(.05,.035,r*2),h,u*(s-.63),f)}N(n,tt(2*s,.62,.34),c,0,a-.3,-r+.17);for(let u=-s;u<=s;u+=2)N(n,tt(.11,a,.16),l,u,a/2,-r+.1);for(let u=0;u<3;u++)for(let f of[-1,1]){let p=.52+u*.38,x=a-.72+u*.24;N(n,tt(.42,.27,2*(r-p)),c,f*(s-p),x),N(n,tt(2*(s-p),.27,.42),c,0,x,f*(r-p)),N(n,tt(.07,.08,2*(r-p)),h,f*(s-p),x-.15),N(n,tt(2*(s-p),.08,.07),h,0,x-.15,f*(r-p))}if(!o){for(let u of[-1,1]){for(let f=0;f<10;f++)N(n,ne(.26,a-.5,8,.35),t.fabric,u*(s-.36-f*.29),a/2,-r+.55+Math.sin(f)*.12);for(let f=0;f<5;f++){let p=u*(4.4-f*.37);N(n,tt(.08,1.12,.09),l,p,a-1.1-f*.25,-r+.26),N(n,tt(.82,.08,.09),l,p,a-1.62-f*.25,-r+.26)}}N(n,tt(5.6,.24,1.6),t.onyx,0,.12,-r+1),N(n,tt(5.6,.04,1.62),l,0,.23,-r+1);for(let u of[-8,0,8]){N(n,ne(.055,3,8),l,0,a-1.5,u);for(let f=0;f<5;f++){let p=1.48-f*.28,x=a-2.5-f*.35;N(n,ne(p,.36,8),t.shade,0,x,u),N(n,ne(p+.04,.07,8),l,0,x+.17,u);for(let g=0;g<8;g++)N(n,tt(.065,.4,.065),l,p*Math.sin(g*Math.PI/4),x,u+p*Math.cos(g*Math.PI/4))}}}}function fg(i,t,e,n){let s=fd(),r=new Re,a=t.theme==="matrix",o=a?s.darkMetal:s.led,l=Ee({color:a?1449761:15260872,roughness:.85,emissive:a?198664:1840142}),c=[],h=.32,d=.55,u=3.4-h;for(let y of t.rooms){let _=y.x*2,w=(y.x+y.w)*2,M=y.y*2,b=(y.y+y.h)*2,S=(_+w)/2,R=(M+b)/2,A=w-_,L=b-M;if(!(A<5||L<5)){if(y.ceiling){Jb(r,s,y);continue}if(!a)for(let k of[.65,.78])for(let F of[-1,1]){let I=k===.65?s.brass:s.led,V=u+(k-.55)*1.25;N(r,tt(A-2*k,.065,.09),I,S,V,R+F*(L/2-k)),N(r,tt(.09,.065,L-2*k),I,S+F*(A/2-k),V,R)}for(let[k,F,I,V]of[[S,M+d/2,A,d],[S,b-d/2,A,d],[_+d/2,R,d,L-2*d],[w-d/2,R,d,L-2*d]])N(r,tt(I,h,V),l,k,3.4-h/2,F);for(let[k,F,I,V]of[[S,M+d,A-2*d,.03],[S,b-d,A-2*d,.03],[_+d,R,.03,L-2*d],[w-d,R,.03,L-2*d]])N(r,tt(I,.03,V),o,k,u+.02,F);if(A>=10)for(let k=_+6;k<w-4;k+=6){N(r,tt(.36,h,L-2*d),l,k,3.4-h/2,R);for(let F of[-.19,.19])N(r,tt(.025,.025,L-2*d),o,k+F,u+.02,R)}if(L>=10)for(let k=M+6;k<b-4;k+=6){N(r,tt(A-2*d,h,.36),l,S,3.4-h/2,k);for(let F of[-.19,.19])N(r,tt(A-2*d,.025,.025),o,S,u+.02,k+F)}for(let k=_+1.2;k<w-.6;k+=2.4)c.push([k,u,M+d/2],[k,u,b-d/2]);if(!a&&(y.type==="bar"||y.type==="lobby"||y.type==="suite"||y.type==="gallery")){let k=Math.max(1,Math.floor(A/5));for(let F=0;F<k;F++){let I=_+A*(F+.5)/k,V=2.35;N(r,ne(.006,3.4-V,4),s.black,I,(3.4+V)/2,R);for(let[X,q]of[[.35,0],[.255,-.12],[.15,-.24]]){N(r,ne(X,.12,8),s.shade,I,V+q,R),N(r,ne(X+.012,.035,8),s.brass,I,V+q+.055,R);for(let ht=0;ht<8;ht++)N(r,tt(.018,.13,.018),s.brass,I+X*Math.sin(ht*Math.PI/4),V+q,R+X*Math.cos(ht*Math.PI/4))}}}else for(let k=_+2;k<w-1;k+=3)for(let F=M+2;F<b-1;F+=3)c.push([k,3.4,F])}}for(let y=0;y<46;y+=2)for(let _=0;_<46;_+=2)t.at(_,y)===0&&!t.rooms.some(w=>_>=w.x&&y>=w.y&&_<w.x+w.w&&y<w.y+w.h)&&c.push([(_+.5)*2,3.4,(y+.5)*2]);let f=ne(.075,.02,14),p=new Un(f,a?s.whiteLed:s.bulb,c.length),x=new ee;c.forEach((y,_)=>{x.makeTranslation(y[0],y[1]-.008,y[2]),p.setMatrixAt(_,x)}),i.add(p);let g=xn(Ze(128,96,(y,_,w)=>{let M=y.createLinearGradient(0,0,_,w);a?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),y.fillStyle=M,y.fillRect(0,0,_,w),y.fillStyle=a?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",y.beginPath(),y.arc(_*.65,w*.42,22,0,7),y.fill(),y.fillStyle="rgba(12,14,16,0.65)",y.fillRect(0,w*.66,_,w*.34)}),1,!0),m=Ee({map:g,roughness:.45}),v=[];for(let[y,_]of e)for(let[w,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(y+w,_+M))continue;let b=y-w,S=_-M,R=!0;for(;b>=0&&S>=0&&b<46&&S<46;){if(t.at(b,S)!==1){R=!1;break}b-=w,S-=M}let A=(y+.5+w*.5)*2,L=(_+.5+M*.5)*2,k=Math.atan2(w,M);if(a&&(y*3+_*5)%3===0){let F=ti(r,A,L,k),I=2/2-.02;N(F,tt(.14,3.4-.1,R?.1:.05),s.darkMetal,I,3.4/2,R?.04:.02),N(F,tt(.028,3.4-.5,.03),s.cyanLed,I,3.4/2,R?.1:.05)}if(!a){let F=ti(r,A,L,k);if(R)for(let I of[-1,1])for(let V=0;V<3;V++){let X=.96-V*.15,q=2.55+V*.15;N(F,tt(.025,.18,.035),s.brass,I*X,q,.048),N(F,tt(.18,.025,.035),s.brass,I*(X-.075),q+.075,.048)}else{let I=t.rooms.find(X=>y+w>=X.x&&y+w<X.x+X.w&&_+M>=X.y&&_+M<X.y+X.h),V=["vault","office","suite"].includes(I?.type);N(F,tt(1.99,2.02,.012),V?s.onyx:s.wood,0,2.04,.007);for(let X of[-1,1])N(F,tt(.015,1.82,.012),s.brass,X*.86,2.04,.017),N(F,tt(1.74,.015,.012),s.brass,0,2.04+X*.9,.017);if((y+_)%3===0)for(let X=-5;X<=5;X++){let q=X*.24;N(F,tt(.014,.57,.012),s.brass,.37*Math.sin(q),1.18+.37*Math.cos(q),.018,0,0,-q)}}}if(!R){{let F=ti(r,A,L,k);if(a){for(let[I,V]of[[.26,.028],[.36,.02]])N(F,ne(V,2,8),s.darkMetal,0,I,.05,0,0,Math.PI/2);N(F,tt(.05,.2,.09),s.black,-2/2+.3,.31,.045),N(F,tt(2,.012,.012),s.cyanLed,0,.06,.012)}else N(F,tt(2,.15,.026),s.wood,0,.075,.013),N(F,tt(2,.012,.032),s.brass,0,.152,.016),N(F,tt(2,.045,.03),s.wood,0,.99,.015),N(F,tt(2,.008,.034),s.brass,0,1.016,.017)}if((y*7+_*3)%4===0){let F=ti(r,A,L,k);a?(N(F,tt(.08,.65,.03),s.darkMetal,0,1.85,.015),N(F,tt(.022,.54,.02),s.cyanLed,0,1.85,.03)):(N(F,tt(.1,.22,.03),s.brass,0,1.85,.015),N(F,ne(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),N(F,ne(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let I=new Ve;I.position.set(A+w*.025,1.88,L+M*.025),I.rotation.y=k,I.updateMatrix(),v.push(I.matrix)}else if((y*5+_*11)%6===0&&t.at(y+w,_+M)===0){let F=ti(r,A,L,k);N(F,tt(1.15,.85,.04),a?s.ceramic:s.wood,0,1.88,.02),N(F,tt(1.06,.76,.045),a?s.steel:s.brass,0,1.88,.022),N(F,tt(1,.7,.05),m,0,1.88,.025)}else if((y*3+_*7)%5===0){let F=ti(r,A,L,k);if(a)N(F,tt(1.14,.7,.05),s.darkMetal,0,1.75,.025),N(F,tt(1.04,.6,.052),jb(),0,1.75,.027),N(F,tt(.9,.014,.02),s.cyanLed,0,1.38,.05);else{N(F,tt(.36,3.4-.5,.07),s.wood,0,(3.4-.5)/2,.035);for(let I of[-.09,0,.09])N(F,tt(.025,3.4-1.3,.074),s.dark,I,(3.4-.5)/2+.1,.036);N(F,tt(.44,.1,.1),s.brass,0,3.4-.5,.05),N(F,tt(.4,.05,.09),s.brass,0,3.4-.43,.045),N(F,tt(.42,.2,.09),s.wood,0,.1,.045),N(F,tt(.43,.015,.095),s.brass,0,.205,.047)}}}}if(v.length){let y=xn(Ze(64,128,(w,M,b)=>{let S=w.createRadialGradient(M/2,b/2,2,M/2,b/2,b*.5);a?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),w.fillStyle=S,w.fillRect(0,0,M,b)}),1,!0),_=new Un(new Oe(1.1,2.1),new Fe({map:y,transparent:!0,opacity:a?.22:.36,blending:ci,depthWrite:!1,fog:!1}),v.length);v.forEach((w,M)=>_.setMatrixAt(M,w)),i.add(_)}a?eM(i,r,t,s):Qb(i,t,s,r),a&&tM(i,t,s),pd(r,i)}var Ch=null,Ph=null;function jb(){if(Ch)return vr.includes(Ph)||vr.push(Ph),Ch;let i=xn(Ze(256,256,(t,e,n)=>{t.fillStyle="#061214",t.fillRect(0,0,e,n),t.font="bold 10px monospace";for(let s=8;s<n;s+=12){let r=Ft();t.fillStyle=r<.15?"rgba(232,168,72,0.85)":r<.6?"rgba(76,232,216,0.75)":"rgba(76,232,216,0.35)";let a="";for(let o=0;o<30;o++)a+=Ft()<.2?" ":"0123456789ABCDEF"[Ft()*16|0];t.fillText(a,8,s)}t.strokeStyle="rgba(108,245,230,0.9)",t.lineWidth=2,t.beginPath();for(let s=140;s<e-8;s+=4)t.lineTo(s,200+Math.sin(s*.11)*14+(Ft()-.5)*8);t.stroke()}),1,!0);return Ch=Ee({map:i,emissiveMap:i,emissive:8059114,emissiveIntensity:.9,roughness:.2,metalness:.2}),Ph=t=>{i.offset.y=t*.035%1},vr.push(Ph),Ch}function Qb(i,t,e,n){for(let u of t.extracts)if(u.active){let f=[46-u.y,u.x,u.y,46-u.x],p=ti(n,u.x*2,u.y*2,-f.indexOf(Math.min(...f))*Math.PI/2);for(let m of[-1,1]){let v=m*1.72;for(let[y,_,w,M]of[[.45,.32,.16,e.onyx],[.34,.1,.36,e.brass],[.18,.85,.82,e.darkMetal],[.16,.35,1.42,e.candle],[.23,.06,1.62,e.brass]])N(p,ne(y/2,_,8),M,v,w,1.72);for(let y of[.22,.88])N(p,tt(.8,.035,.04),e.brass,m*1.3,y,1.72);for(let y=0;y<4;y++)N(p,tt(.026,.69,.035),e.brass,m*(.99+.19*y),.55,1.72,0,0,(y%2?1:-1)*.28)}let x=ti(p,-1.69,1.7,0);for(let[m,v,y]of[[.52,.42,.21],[.34,1.64,1.22],[.72,.14,2.1],[.21,.84,2.58]]){N(x,tt(m,v,m),e.darkMetal,0,y),N(x,tt(m+.04,.05,m+.04),e.brass,0,y+v/2);for(let _ of[-1,1])for(let w=0;w<4;w++)N(x,ne(.022,.035,6),e.brass,_*m*.37,y+v*(w-1.5)/4,-m/2,Math.PI/2)}for(let m=0;m<9;m++)N(p,tt(.17,.05,.4),e.steel,-1.39+m*.16,2.13+m*.057,1.66);let g=ti(p,.57,1.54,0);N(g,new Je(1,24,12),e.steel,0,2.88,0,0,0,0,1.31,.39,.39);for(let m=-3;m<=3;m++)N(g,new an(.39*Math.sqrt(1-(m*.28)**2),.01,4,20),e.darkMetal,m*.367,2.88,0,0,Math.PI/2);N(g,tt(.49,.16,.22),e.brass,0,2.47),N(g,tt(.34,.52,.06),e.steel,1.1,2.93,0,0,0,-.35)}let s=(u,f)=>t.rooms.find(p=>u>=p.x&&f>=p.y&&u<p.x+p.w&&f<p.y+p.h),r=xn(Ze(512,512,(u,f,p)=>{u.fillStyle="#5a1418",u.fillRect(0,0,f,p);let x=(g,m,v)=>{u.strokeStyle=v,u.lineWidth=m,u.strokeRect(g,g,f-2*g,p-2*g)};x(10,10,"#9a7440"),x(24,6,"#2a0b0c"),x(42,22,"#6a2219"),x(58,3,"#b8915a"),u.fillStyle="rgba(190,150,90,0.7)";for(let g=0;g<16;g++){let m=(g+.5)/16*(f-88)+44;for(let[v,y]of[[m,44],[m,p-44],[44,m],[f-44,m]])u.beginPath(),u.moveTo(v,y-7),u.lineTo(v+7,y),u.lineTo(v,y+7),u.lineTo(v-7,y),u.fill()}u.save(),u.translate(f/2,p/2);for(let g=0;g<3;g++){u.strokeStyle=g===1?"#2a0b0c":"#c9a05a",u.lineWidth=6-g*1.5,u.beginPath();for(let m=0;m<=64;m++){let v=m/64*Math.PI*2,y=(110-g*28)*(1+.12*Math.cos(v*8));u.lineTo(Math.cos(v)*y,Math.sin(v)*y*.7)}u.stroke()}u.fillStyle="#d9b46a",u.beginPath(),u.arc(0,0,16,0,7),u.fill(),u.restore(),u.fillStyle="rgba(217,180,106,0.35)";for(let g=0;g<60;g++){let m=90+Ft()*(f-180),v=90+Ft()*(p-180);Math.hypot(m-f/2,(v-p/2)/.7)<130||(u.beginPath(),u.arc(m,v,3,0,7),u.fill())}Ei(u,f,p,18)}),1,!0),a=xn(Ze(128,256,(u,f,p)=>{u.fillStyle="#4a1216",u.fillRect(0,0,f,p),u.fillStyle="#93703f",u.fillRect(6,0,6,p),u.fillRect(f-12,0,6,p),u.fillStyle="#2a0b0c",u.fillRect(18,0,4,p),u.fillRect(f-22,0,4,p),u.strokeStyle="rgba(160,122,70,0.7)",u.lineWidth=2;for(let x=32;x<p;x+=64)u.beginPath(),u.moveTo(f/2,x-13),u.lineTo(f/2+11,x),u.lineTo(f/2,x+13),u.lineTo(f/2-11,x),u.closePath(),u.stroke();u.fillStyle="rgba(160,122,70,0.6)";for(let x=32;x<p;x+=64)u.beginPath(),u.arc(f/2,x,3,0,7),u.fill(),u.fillRect(30,x-1,12,2),u.fillRect(f-42,x-1,12,2);Ei(u,f,p,16)}),1,!0),o=u=>{let f=Ee({map:u,roughness:.96,normalMap:e.fabric.normalMap,normalScale:new Vn(.5,.5)});return f.polygonOffset=!0,f.polygonOffsetFactor=-2,f},l=o(r),c=o(a);for(let u of t.rooms){if(!["lobby","gallery","bar","vault"].includes(u.type)||u.w<3||u.h<3)continue;if(u.type==="lobby"){let y=c.clone();y.map=a.clone(),y.map.repeat.y=Math.max(1,Math.round(u.h/2)),y.map.needsUpdate=!0;let _=new jt(new Oe(2.5,u.h*2-1),y);_.rotation.x=-Math.PI/2,_.position.set(Math.floor(u.cx)*2+1,.007,u.cy*2),i.add(_),la(_);continue}let f=u.w*2,p=u.h*2,x=Math.max(1,Math.round(f/11)),g=Math.max(1,Math.round(p/11)),m=Math.min(f/x-2.4,7.5),v=Math.min(p/g-2.4,6);if(!(m<2||v<2))for(let y=0;y<x;y++)for(let _=0;_<g;_++){let w=new jt(new Oe(m,v),l);w.rotation.x=-Math.PI/2,w.position.set(u.x*2+f*(y+.5)/x,.006,u.y*2+p*(_+.5)/g),i.add(w),la(w)}}let h=[],d=new Ve;for(let u=1;u<45;u++)for(let f=1;f<45;f++){if(t.at(f,u)===1||s(f,u))continue;let p=(m,v)=>t.at(m,v)===1,x=p(f-1,u)&&p(f+2,u)&&!p(f+1,u),g=p(f,u-1)&&p(f,u+2)&&!p(f,u+1);x!==g&&(d.position.set((f+(x?1:.5))*2,.005,(u+(g?1:.5))*2),d.rotation.set(-Math.PI/2,0,g?Math.PI/2:0),d.updateMatrix(),h.push(d.matrix.clone()))}if(h.length){let u=new Un(new Oe(1.84,2),c,h.length);h.forEach((f,p)=>u.setMatrixAt(p,f)),i.add(u),la(u)}}function tM(i,t,e){let n=xn(Ze(128,64,(o,l,c)=>{o.fillStyle="#0d1214",o.fillRect(0,0,l,c);for(let h=8;h<l-8;h+=8){let d=o.createLinearGradient(0,8,0,c-8);d.addColorStop(0,"#0a3a38"),d.addColorStop(.5,"#38d8c8"),d.addColorStop(1,"#0a3a38"),o.fillStyle=d,o.fillRect(h,8,4,c-16)}o.strokeStyle="#2a3236",o.lineWidth=3,o.strokeRect(2,2,l-4,c-4)}),1,!0),s=Ee({map:n,emissiveMap:n,emissive:10485744,emissiveIntensity:.6,roughness:.4,metalness:.6});s.polygonOffset=!0,s.polygonOffsetFactor=-2;let r=[],a=new Ve;for(let o of t.rooms)for(let l=o.y+1;l<o.y+o.h-1;l++)for(let c=o.x+1;c<o.x+o.w-1;c++)t.at(c,l)!==0||(c*13+l*7)%9!==0||(a.position.set((c+.5)*2,.005,(l+.5)*2),a.rotation.set(-Math.PI/2,0,(c+l)%2?Math.PI/2:0),a.updateMatrix(),r.push(a.matrix.clone()));if(r.length){let o=new Un(new Oe(1.2,.6),s,r.length);r.forEach((l,c)=>o.setMatrixAt(c,l)),i.add(o),la(o)}}function eM(i,t,e,n){let s=(l,c)=>e.rooms.find(h=>l>=h.x&&c>=h.y&&l<h.x+h.w&&c<h.y+h.h),r=Ee({color:790032,roughness:.7}),a=(l,c,h,d,u)=>{let f=ti(t,l,c,d==="x"?0:Math.PI/2);N(f,tt(h,.012,.34),n.darkMetal,0,u,0);for(let p of[-.17,.17])N(f,tt(h,.07,.012),n.darkMetal,0,u+.035,p);for(let p=-h/2+.06;p<h/2;p+=.12)N(f,tt(.012,.014,.34),n.black,p,u+.008,0);for(let p of[-h/2+.2,h/2-.2])for(let x of[-.16,.16])N(f,ne(.007,3.4-u,5),n.steel,p,(3.4+u)/2,x);for(let[p,x]of[[-.09,.032],[0,.026],[.08,.036]])N(f,ne(x,h,8),r,0,u+.012+x,p,0,0,Math.PI/2)};for(let l=0;l<46;l++)for(let c=0;c<46;c++){if(e.at(c,l)===1||s(c,l))continue;let h=e.at(c-1,l)!==1||e.at(c+1,l)!==1,d=(c+.5)*2,u=(l+.5)*2;h?a(d,u+.55,2,"x",3.4-.2):a(d+.55,u,2,"z",3.4-.2)}let o=(l,c,h,d,u,f)=>{let p=[];for(let x=0;x<=12;x++){let g=x/12;p.push(new D(l+(h-l)*g,u-Math.sin(g*Math.PI)*f,c+(d-c)*g))}N(t,new so(new Kr(p),16,.022,6),r)};for(let l of e.rooms){if(l.w<4||l.h<4)continue;let c=l.w>=l.h,h=l.x*2,d=l.y*2,u=l.w*2,f=l.h*2,p=3.4-.34,x=(c?u:f)-1.6,g=Math.max(1,Math.floor((c?f:u)/4));for(let m=0;m<g;m++){let v=(c?f:u)*(m+.5)/g,y=c?h+u/2:h+v,_=c?d+v:d+f/2;if(a(y,_,x,c?"x":"z",p),Ft()<.7){let w=(Ft()-.5)*x*.6,M=1.4+Ft()*1.2;c?o(y+w,_+.12,y+w+M,_+.12,p,.35+Ft()*.5):o(y+.12,_+w,y+.12,_+w+M,p,.35+Ft()*.5)}}}for(let l of e.rooms){if(l.type!=="dome"&&l.type!=="lab"&&l.type!=="server")continue;let c=null;for(let x=0;x<40&&!c;x++){let g=l.x+1+Math.floor(Ft()*Math.max(1,l.w-4)),m=l.y+1+Math.floor(Ft()*Math.max(1,l.h-3)),v=g+3<=l.x+l.w-1&&m+2<=l.y+l.h-1;for(let y=m-1;v&&y<m+3;y++)for(let _=g-1;_<g+4;_++)e.at(_,y)!==0&&(v=!1);v&&(c={x:g,y:m})}if(!c)continue;let h=c.x*2+.15,d=c.y*2+.15,u=6-.3,f=4-.3,p=new jt(new Oe(u,f),og());p.rotation.x=-Math.PI/2,p.position.set(h+u/2,.004,d+f/2),p.material.polygonOffset=!0,p.material.polygonOffsetFactor=-2,i.add(p),la(p);for(let[x,g,m,v]of[[h+u/2,d,u+.12,.08],[h+u/2,d+f,u+.12,.08],[h,d+f/2,.08,f],[h+u,d+f/2,.08,f]])N(t,tt(m,.022,v),n.darkMetal,x,.011,g),N(t,tt(m>v?m:.012,.006,m>v?.012:v),n.cyanLed,x+(m>v?0:x<h+u/2?.03:-.03),.024,g+(m>v?g<d+f/2?.03:-.03:0));if(l.type!=="dome")break}}var nM=-.62,Lh={};function ca(i,t="solstice"){if(Lh[t])return Lh[t];let e=t==="matrix",n=new xi,s=(l,c=1)=>new Fe({color:new Wt(l).multiplyScalar(c),side:Sn}),r=new jt(new un(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let a=(l,c,h,d,u,f,p,x=0,g=0)=>{let m=new jt(new Oe(l,c),new Fe({color:new Wt(h).multiplyScalar(d),side:wn}));m.position.set(u,f,p),m.rotation.set(g,x,0),n.add(m)};if(e){for(let l of[-6,-2,2,6])a(3.4,4.4,6191744,1.2,l,3.2,-9.9);a(18,.25,10273992,1.6,0,1.2,-9.85),a(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])a(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])a(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);a(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{a(18,4,16761976,4.2,0,3,-9.9),a(18,1.2,16770744,6,0,1.2,-9.85),a(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])a(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);a(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let o=new sa(i);return Lh[t]=o.fromScene(n,.03).texture,o.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),Lh[t]}var Dh=null;function iM(){if(Dh)return Dh;let i=128,t=Qn(i,{blur:2}),e=Qn(i,{blur:0});return Dh={nFine:Zn(t,i,1.2,2),rHard:Bs(t,i,.38,.3,2),nFib:Zn(e,i,2.5,3),rWall:Bs(t,i,.82,.2,2)},Dh}function pg(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Jn(s);return r.wrapS=r.wrapT=Es,r.repeat.set(n,n),r.colorSpace=tn,r.anisotropy=4,r}function Nh(i,t){rg();let e=i.theme||"solstice",n=e==="matrix",s=new xi;s.background=new Wt(n?857367:2628114),s.fog=n?new za(3953238,.03):new Xr(3810584,18,74);let r=92;s.environment=ca(t,e),s.environmentIntensity=n?1.1:.9;let a=new ls(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(a);let o=new yi(n?11718354:16756312,n?1.55:1.75);o.position.set(r/2-58,12,r/2-34),o.target.position.set(r/2,0,r/2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(o,o.target),s.add(new co(n?2900036:4862500,n?.65:.16));let l=iM(),c=[],h=new Sh,d={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:a,hemiBase:a.intensity,refl:h};i.colliders=[],i.barriers=[],i.colGrid=Array.from({length:2116},()=>null);let u=[],f=(O,K,ft,at,yt,bt)=>{let Q={x0:O,z0:K,x1:ft,z1:at,y1:yt,tall:bt};i.colliders.push(Q);let dt=Math.max(0,Math.floor(O/2)),gt=Math.min(45,Math.floor(ft/2)),Ut=Math.max(0,Math.floor(K/2)),Rt=Math.min(45,Math.floor(at/2));for(let Vt=Ut;Vt<=Rt;Vt++)for(let de=dt;de<=gt;de++){let me=Vt*46+de;i.colGrid[me]||(i.colGrid[me]=[]),i.colGrid[me].push(Q)}let ae=new ee;ae.compose(new D((O+ft)*.5,.006,(K+at)*.5),new Rn().setFromEuler(new kn(-Math.PI/2,0,0)),new D(Math.max(.4,(ft-O)*1.28),Math.max(.4,(at-K)*1.28),1)),u.push(ae)},p=new Oe(2,2);p.rotateX(-Math.PI/2);let x=new ee,g=new Wt,m=new Wt(1,1,1),v=hg(e);for(let O=0;O<4;O++){let K=Q=>i.floorHard?i.floorHard[Q]:0,ft=0;for(let Q=0;Q<2116;Q++)i.g[Q]!==1&&K(Q)===O&&ft++;if(!ft)continue;let at=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];Jm(v[O],at[O][0],at[O][1],n&&O===2?1:0);let yt=new Un(p,v[O],ft);h.hide.push(yt),yt.receiveShadow=!0;let bt=0;for(let Q=0;Q<46;Q++)for(let dt=0;dt<46;dt++){let gt=Q*46+dt;i.g[gt]===1||K(gt)!==O||(x.makeTranslation((dt+.5)*2,0,(Q+.5)*2),yt.setMatrixAt(bt,x),g.setHex(i.floorCol[gt]),O===0?g.multiplyScalar(1.15):O===1||n&&O===2?g.copy(m):n&&O===3?g.setHex(14213346):g.lerp(m,.3).multiplyScalar(.85),g.multiplyScalar(.95+(dt*7+Q*13)%5*.012),yt.setColorAt(bt,g),bt++)}s.add(yt)}let y=i.rooms.find(O=>O.ceiling),_=y.x*2,w=_+y.w*2,M=y.y*2,b=M+y.h*2;function S(O,K,ft,at,yt=3.4){let bt=new Oe(ft,at),Q=bt.attributes.uv;for(let gt=0;gt<Q.count;gt++)Q.setXY(gt,(O+Q.getX(gt)*ft)/r,(K+Q.getY(gt)*at)/r);let dt=new jt(bt,dg(e));dt.rotation.x=Math.PI/2,dt.position.set(O+ft/2,yt,K+at/2),dt.receiveShadow=dt.castShadow=!0,s.add(dt)}S(0,0,r,M),S(0,b,r,r-b),S(0,M,_,b-M),S(w,M,r-w,b-M),S(_,M,w-_,b-M,y.ceiling);let R=(O,K)=>i.at(O,K)!==1,A=[];for(let O=0;O<46;O++)for(let K=0;K<46;K++)i.at(K,O)===1&&(R(K+1,O)||R(K-1,O)||R(K,O+1)||R(K,O-1))&&A.push([K,O]);let L=(O,K,ft,at)=>{let yt=O,bt=K;for(;yt>=0&&bt>=0&&yt<46&&bt<46;){if(i.at(yt,bt)!==1)return!1;yt+=ft,bt+=at}return!0},k=eg(e),F=new Oe(2,3.4-.75),I=[],V=[],X=[],q=new Set;for(let[O,K]of A)for(let[ft,at,yt]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!R(O+ft,K+at)||!L(O-ft,K-at,-ft,-at))continue;q.add(K*46+O);let bt=new Ve;if(bt.position.set((O+.5+ft*.502)*2,.4+(3.4-.75)/2,(K+.5+at*.502)*2),bt.rotation.y=yt,K===y.y-1&&at===1&&O>=y.x&&O<y.x+y.w){let dt=y.ceiling-1;bt.scale.y=dt/(3.4-.75),bt.position.y=.4+dt/2}bt.updateMatrix(),I.push(bt.matrix);let Q=new Ve;if(Q.position.set((O+.5+ft*.505-at*.5)*2,(3.4-.35)/2+.2,(K+.5+at*.505+ft*.5)*2),Q.updateMatrix(),X.push(Q.matrix),(O*3+K)%5===0&&c.push({x:(O+.5+ft*1.2)*2,y:2.2,z:(K+.5+at*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(O+K)%2===0){let dt=new Ve;if(dt.position.set((O+.5+ft*1.45)*2,1.55,(K+.5+at*1.45)*2),dt.rotation.set(0,yt,0),dt.rotateX(-.62),dt.updateMatrix(),V.push(dt.matrix),n){let gt=new Ve;gt.position.set((O+.5+ft*1.2)*2,1.6,(K+.5+at*1.2)*2),gt.rotation.set(0,yt+Math.PI/2,0),gt.rotateZ(nM),gt.updateMatrix(),V.push(gt.matrix)}}}let ht=A.filter(([O,K])=>!q.has(K*46+O)),Z=A.filter(([O,K])=>q.has(K*46+O)),st=new un(2,3.4,2);st.translate(0,3.4/2,0);let C=jm(ug(e),n);if(ht.length){let O=new Un(st,C,ht.length);O.castShadow=!0,O.receiveShadow=!0,ht.forEach(([K,ft],at)=>{x.makeTranslation((K+.5)*2,0,(ft+.5)*2),O.setMatrixAt(at,x)}),s.add(O)}if(Z.length){let O=new Un(st,C,Z.length);O.castShadow=!1,O.receiveShadow=!0,Z.forEach(([K,ft],at)=>{x.makeTranslation((K+.5)*2,0,(ft+.5)*2),O.setMatrixAt(at,x)}),s.add(O)}if(X.length){let O=new Un(new un(.14,3.4-.35,.14),new pn({color:1446416,roughness:.4,metalness:.65}),X.length);O.castShadow=!0,O.receiveShadow=!0,X.forEach((K,ft)=>O.setMatrixAt(ft,K)),s.add(O)}if(I.length){let O=new Un(F,k,I.length);I.forEach((K,ft)=>O.setMatrixAt(ft,K)),s.add(O)}if(V.length){let O=pg(64,128,(ft,at,yt)=>{let bt=ft.createLinearGradient(0,0,0,yt);n?(bt.addColorStop(0,"rgba(175,212,216,0)"),bt.addColorStop(.22,"rgba(175,212,216,0.82)"),bt.addColorStop(.7,"rgba(120,168,174,0.32)"),bt.addColorStop(1,"rgba(80,125,130,0)")):(bt.addColorStop(0,"rgba(255,214,138,0)"),bt.addColorStop(.22,"rgba(255,214,138,0.85)"),bt.addColorStop(.7,"rgba(255,196,112,0.35)"),bt.addColorStop(1,"rgba(255,180,96,0)")),ft.fillStyle=bt,ft.fillRect(0,0,at,yt),ft.globalCompositeOperation="destination-in";let Q=ft.createLinearGradient(0,0,at,0);Q.addColorStop(0,"rgba(0,0,0,0)"),Q.addColorStop(.3,"rgba(0,0,0,1)"),Q.addColorStop(.7,"rgba(0,0,0,1)"),Q.addColorStop(1,"rgba(0,0,0,0)"),ft.fillStyle=Q,ft.fillRect(0,0,at,yt),ft.globalCompositeOperation="source-over"}),K=new Un(new Oe(1.75,3.8),ig(new Fe({map:O,transparent:!0,opacity:n?.16:.12,blending:ci,depthWrite:!1,side:wn,fog:!1})),V.length);V.forEach((ft,at)=>K.setMatrixAt(at,ft)),s.add(K)}for(let O of i.rooms){let K=Math.max(1,Math.floor(O.w*O.h/30));for(let ft=0;ft<K;ft++){let at=(O.x+O.w*(ft+.5)/K)*2,yt=(O.y+O.h/2)*2;c.push({x:at,y:3,z:yt,c:n?12769500:16763024,i:n?2.1:["suite","vault","office"].includes(O.type)?1.65:3.2,d:n?17:14,k:n?1.4:1.15})}}fg(s,i,A,R);for(let O of sg())h.hide.push(O);let W=fd(),nt=(O,K=.8,ft=0)=>new pn({color:O,roughness:K,metalness:ft}),B=(O,K,ft,at,yt=0,bt=0,Q=0)=>{let dt=new jt(new un(O,K,ft),at);return dt.position.set(yt,bt+K/2,Q),dt},ut=new Re;for(let O of i.props){let K=new Re;(Ih[O.kind]||Ih.table)(K,W,e);let ft=(O.x+.5)*2,at=(O.y+.5)*2;K.position.set(ft,0,at),K.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][O.face]??0,K.updateMatrixWorld(!0);let yt=new Fn().setFromObject(K);if(O.kind==="planter")f(ft-.36,at-.36,ft+.36,at+.36,yt.max.y,!!O.tall);else{let bt=yt.max.x-yt.min.x>.4?.02:0,Q=yt.max.z-yt.min.z>.4?.02:0;f(yt.min.x+bt,yt.min.z+Q,yt.max.x-bt,yt.max.z-Q,yt.max.y,!!O.tall)}O.kind==="barrier"&&i.barriers.push(i.colliders.at(-1)),ut.add(K)}pd(ut,s,!0);let pt={drawer:()=>[B(1.3,.9,.7,W.wood,0,0,-.55),B(1.1,.04,.02,W.brass,0,.6,-.19)],suitcase:()=>[B(.9,.35,.6,W.red,0,0,-.3),B(.3,.06,.06,W.dark,0,.35,-.3)],minibar:()=>[B(.8,1,.7,W.dark,0,0,-.55),B(.7,.85,.02,nt(4872796),0,.08,-.19)],medbox:()=>[B(.9,.6,.5,W.cream,0,.6,-.7),B(.3,.1,.02,W.red,0,.85,-.44)],weaponcase:()=>[B(1.5,.45,.7,nt(4147770),0,0,-.45),B(1.5,.04,.72,W.steel,0,.45,-.45)],pc:()=>[B(.5,.9,.9,W.dark,0,0,-.45),B(.04,.5,.6,nt(2797823),.26,.2,-.45)],safe:()=>[B(1,1.1,.9,nt(3815996),0,0,-.45),B(.18,.18,.04,W.brass,.15,.6,0)],gallery:()=>[B(1,.9,1,W.marble,0,0,-.3),B(.9,.8,.9,W.glass,0,.9,-.3)],serverrack:()=>[B(1.25,2.25,.72,W.darkMetal,0,0,-.46),B(1.08,2.02,.03,W.rackFace,0,.11,-.095),B(1.12,2.08,.025,W.glass,0,.1,-.075),B(.025,.42,.03,W.black,-.5,.95,-.055),B(.025,.42,.03,W.black,.5,.95,-.055)],cybercase:()=>[B(.96,.88,.96,W.darkMarble,0,0,-.32),B(.86,.9,.86,W.glass,0,.88,-.32),B(.9,.06,.9,W.darkMetal,0,1.78,-.32),B(.78,.02,.78,W.whiteLed,0,1.75,-.32),B(.32,.24,.32,W.steel,0,1.18,-.32),B(.14,.14,.14,W.cyanLed,0,1.23,-.32)],terminal:()=>[B(.68,1.05,.56,W.darkMetal,0,0,-.42),B(.56,.4,.03,W.termScreen,0,1.05,-.3)]},mt=new rr(.16);for(let O of i.containers){let K=new Re;(pt[O.kind]||pt.drawer)().forEach(bt=>K.add(bt)),K.position.set((O.x+.5)*2,0,(O.y+.5)*2),K.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][O.face]??0,K.traverse(bt=>{bt.isMesh&&(bt.castShadow=!0,bt.receiveShadow=!0)}),s.add(K),K.updateMatrixWorld(!0);let ft=new Fn().setFromObject(K),at=O.kind==="serverrack"||O.kind==="cybercase";at&&(i.g[O.y*46+O.x]=2),f(ft.min.x,ft.min.z,ft.max.x,ft.max.z,ft.max.y,at);let yt=new jt(mt,new Fe({color:n?6092768:16757596,fog:!1}));yt.position.set((O.x+.5)*2,at?2.45:1.9,(O.y+.5)*2),s.add(yt),O.mesh=K,O.marker=yt}if(u.length){let O=pg(64,64,(ft,at,yt)=>{let bt=ft.createRadialGradient(at/2,yt/2,at*.12,at/2,yt/2,at*.5);bt.addColorStop(0,"rgba(14,8,4,0.52)"),bt.addColorStop(.55,"rgba(14,8,4,0.24)"),bt.addColorStop(1,"rgba(14,8,4,0)"),ft.fillStyle=bt,ft.fillRect(0,0,at,yt)}),K=new Un(new Oe(1,1),new Fe({map:O,transparent:!0,depthWrite:!1}),u.length);u.forEach((ft,at)=>K.setMatrixAt(at,ft)),s.add(K)}for(let O of i.extracts){if(!O.active)continue;let K=O.x*2,ft=O.y*2,at=new jt(new io(2.3,2.6,48),new Fe({color:n?12255231:16761447,transparent:!0,opacity:.8,side:wn,fog:!1}));at.rotation.x=-Math.PI/2,at.position.set(K,.03,ft),s.add(at),c.push({x:K,y:1.55,z:ft,c:n?12779519:16756305,i:5,d:7,k:1.5}),O.ring=at}return tg(i),t.shadowMap.needsUpdate=!0,d}function kh(i,t,e){let n=[];for(let a=0;a<e;a++){let o=new or(16763024,0,10,1.2);i.add(o),n.push(o)}let s=t.map(()=>0),r=t.map((a,o)=>o);return{pool:n,update(a,o){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-a,t[c].z-o);r.sort((c,h)=>s[c]-s[h]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,h)=>{let d=t[r[h]];if(!d){c.intensity=0;return}c.position.set(d.x,d.y,d.z),c.color.setHex(d.c),c.distance=d.d,c.decay=d.k,c.intensity=d.i*Math.min(1,(l-s[r[h]])/3)})},dispose(){n.forEach(a=>i.remove(a))}}}var Oh={},Uh=new Uint8Array(256);for(let i=0;i<256;i++)Uh[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function gg(i){if(Oh.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new xi;e.environment=ca(i),e.environmentIntensity=1.3,e.add(new ls(16771276,2501174,1));let n=new yi(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new yi(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),a=i.getClearColor(new Wt),o=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let h=Lt[c],d=h.w*112,u=h.h*112,f=qm(c);f.rotation.set(.08,Math.PI/2-.14,-.04),f.updateMatrixWorld(!0);let p=new Fn().setFromObject(f),x=p.getCenter(new D),g=p.getSize(new D);f.position.sub(x),e.add(f);let m=d/u,v=Math.max(g.y*.5,g.x*.5/m)*1.14,y=v*m,_=new ki(-y,y,v,-v,.05,10);_.position.set(0,0,3),_.lookAt(0,0,0);let w=new Ke(d,u,{format:jn,type:on,depthBuffer:!0});i.setRenderTarget(w),i.clear(!0,!0,!0),i.render(e,_);let M=new Uint8Array(d*u*4);i.readRenderTargetPixels(w,0,0,d,u,M);let b=document.createElement("canvas");b.width=d,b.height=u;let S=b.getContext("2d"),R=S.createImageData(d,u),A=R.data;for(let L=0;L<u;L++){let k=u-1-L;for(let F=0;F<d;F++){let I=(k*d+F)*4,V=(L*d+F)*4;A[V]=Uh[M[I]],A[V+1]=Uh[M[I+1]],A[V+2]=Uh[M[I+2]],A[V+3]=M[I+3]}}S.putImageData(R,0,0),Oh[c]=b.toDataURL("image/png"),e.remove(f),vh(f),w.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(a,o),i.shadowMap.enabled=l}}var ue=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,te=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([a,o])=>`<stop offset="${a}" stop-color="${o}"/>`).join("")}</linearGradient>`,Fh=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,a])=>`<stop offset="${r}" stop-color="${a}"/>`).join("")}</radialGradient>`,_r={a9:ue("0 0 64 64",te("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+te("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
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
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:ue("0 0 64 64",te("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+Fh("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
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
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:ue("0 0 64 64",Fh("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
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
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:ue("0 0 64 64",te("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+Fh("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:ue("0 0 64 64",Fh("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)},md=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M10 40 Q10 12 32 11 Q54 12 54 40 L54 46 L44 46 L42 40 L22 40 L20 46 L10 46 Z" fill="url(#${i})" stroke="${n}" stroke-width="1.5"/>
   <path d="M14 30 Q32 22 50 30" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>${s}`);Object.assign(_r,{helm1:md("h1","#4a5366","#262b36","#6f7a92",'<rect x="16" y="40" width="32" height="12" rx="2" fill="rgba(160,200,255,0.25)" stroke="#8ea2c4" stroke-width="1"/>'),helm2:md("h2","#5c6448","#30361f","#7e8a62",'<rect x="27" y="11" width="10" height="7" rx="1" fill="#1d2115" stroke="#5c6745"/><rect x="7" y="30" width="5" height="12" rx="1" fill="#1d2115"/><rect x="52" y="30" width="5" height="12" rx="1" fill="#1d2115"/>'),helm3:md("h3","#3c3f48","#18191e","#707482",`<rect x="14" y="36" width="36" height="16" rx="3" fill="#24262d" stroke="#5c606e" stroke-width="1.2"/>${[19,25,31,37,43].map(i=>`<rect x="${i}" y="40" width="3" height="8" fill="#0e0f12"/>`).join("")}`),vest4:ue("0 0 64 64",te("v4","0","0","0","1",[["0%","#2f3a33"],["100%","#141a16"]])+te("v4p","0","0","1","1",[["0%","#5d6b60"],["100%","#222a24"]]),`<path d="M11 6 L23 6 L25 13 L39 13 L41 6 L53 6 L57 22 L59 34 L56 58 L8 58 L5 34 L7 22 Z" fill="url(#v4)" stroke="#71806f" stroke-width="1.5"/>
     <path d="M5 14 L17 14 L17 30 L3 30 Z M47 14 L59 14 L61 30 L47 30 Z" fill="#1c231e" stroke="#56645a" stroke-width="1"/>
     <rect x="15" y="17" width="34" height="36" rx="3" fill="url(#v4p)" stroke="#8a9a8a" stroke-width="1.3"/>
     <rect x="18" y="45" width="28" height="10" rx="1" fill="#2a332c" stroke="#56645a" stroke-width="0.8"/>
     <rect x="19" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/><rect x="33" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/>`)});var gd=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M18 6 L24 6 L26 18 L38 18 L40 6 L46 6 L48 20 L48 28 L16 28 L16 20 Z" fill="none" stroke="${t}" stroke-width="3"/>
   <rect x="8" y="26" width="48" height="${s*13+6}" rx="3" fill="url(#${i})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
   ${Array.from({length:s},(r,a)=>Array.from({length:n},(o,l)=>{let c=44/n;return`<rect x="${10+l*c}" y="${29+a*13}" width="${c-2}" height="11" rx="1.5" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><rect x="${11+l*c}" y="${30+a*13}" width="${c-4}" height="3" fill="rgba(255,255,255,0.12)"/>`}).join("")).join("")}`);Object.assign(_r,{rig1:gd("r1","#6d6350","#3e3729",3,1),rig2:gd("r2","#56604a","#2e3426",4,2),rig3:gd("r3","#4a4e57","#24262c",5,2)});var xg=i=>te(i,"0","0","0","1",[["0%","#6a707a"],["45%","#2c3036"],["100%","#15171a"]]),mg=(i,t,e,n)=>ue("0 0 64 64",xg(i),`<g transform="rotate(-30 32 32)"><rect x="${t}" y="${32-n}" width="${e-t}" height="${n*2}" rx="3" fill="url(#${i})" stroke="#7a808c" stroke-width="1"/>${Array.from({length:Math.floor((e-t-12)/3)},(s,r)=>`<line x1="${t+6+r*3}" y1="${32-n+1}" x2="${t+6+r*3}" y2="${32+n-1}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>`).join("")}<rect x="${t-3}" y="${32-n*.45}" width="3" height="${n*.9}" fill="#3a3e45"/></g>`);Object.assign(_r,{sup9:mg("s9",10,54,7),supR:mg("sR",6,58,9),comp:ue("0 0 64 64",xg("cp"),`<g transform="rotate(-30 32 32)"><rect x="16" y="24" width="32" height="16" rx="2" fill="url(#cp)" stroke="#7a808c"/>${[22,30,38].map(i=>`<rect x="${i}" y="27" width="4" height="10" rx="1" fill="#0b0c0e"/>`).join("")}<rect x="12" y="28" width="4" height="8" fill="#3a3e45"/></g>`),vgrip:ue("0 0 64 64",te("vg","0","0","1","0",[["0%","#1a1c20"],["50%","#3c4048"],["100%","#16171a"]]),`<rect x="14" y="10" width="36" height="8" rx="1.5" fill="#2b2e34" stroke="#5c616c"/><rect x="24" y="16" width="16" height="40" rx="4" fill="url(#vg)" stroke="#5c616c"/>${[24,30,36,42,48].map(i=>`<line x1="25" y1="${i}" x2="39" y2="${i}" stroke="#0d0e10" stroke-width="1.5"/>`).join("")}`),agrip:ue("0 0 64 64",te("ag","0","0","1","1",[["0%","#3c4048"],["100%","#16171a"]]),'<path d="M8 22 L56 22 L56 28 L50 30 L18 44 L12 40 Z" fill="url(#ag)" stroke="#5c616c" stroke-width="1.2"/><rect x="8" y="18" width="48" height="6" rx="1" fill="#2b2e34"/>'),stockT:ue("0 0 64 64",te("st","0","0","0","1",[["0%","#40444c"],["100%","#18191d"]]),'<path d="M4 26 L40 22 L58 20 L60 46 L48 46 L42 36 L4 34 Z" fill="url(#st)" stroke="#646a76" stroke-width="1.2"/><rect x="56" y="18" width="5" height="30" rx="1.5" fill="#0e0f11"/><rect x="26" y="18" width="16" height="5" rx="1" fill="#2a2d33"/>'),stockL:ue("0 0 64 64",te("sl","0","0","0","1",[["0%","#5b616b"],["100%","#25282d"]]),'<path d="M4 28 L56 22 L58 44 L50 44 L50 32 L4 34 Z" fill="none" stroke="url(#sl)" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="20" width="5" height="26" rx="1.5" fill="#121315"/>')});var xd=(i,t,e,n,s)=>ue("0 0 64 64",te(i,"0","0","1","0",[["0%","#16171a"],["50%","#3a3d44"],["100%","#121315"]]),s?`<rect x="22" y="6" width="14" height="16" rx="1" fill="url(#${i})" stroke="#5c616c"/><circle cx="29" cy="38" r="20" fill="url(#${i})" stroke="#5c616c" stroke-width="1.3"/><circle cx="29" cy="38" r="7" fill="#24262b" stroke="#707582"/><text x="29" y="41" font-size="7" fill="#e0a030" text-anchor="middle" font-family="sans-serif" font-weight="700">60</text>`:`<path d="M${32-e/2} 6 L${32+e/2} 6 L${32+e/2+n} ${6+t} L${32-e/2+n} ${6+t} Z" fill="url(#${i})" stroke="#5c616c" stroke-width="1.2"/>${Array.from({length:5},(r,a)=>`<circle cx="${32+n*(.2+a*.15)}" cy="${14+a*(t-14)/5}" r="1.4" fill="#0b0c0e"/>`).join("")}<rect x="${32-e/2+n-1}" y="${4+t}" width="${e+2}" height="5" rx="1" fill="#25272c"/>`);Object.assign(_r,{mag9x:xd("m9",50,10,0,!1),drum556:xd("md",54,16,6,!1),mag762x:xd("m7",48,14,8,!1)});var sM={a9ap:["a9","#3a8a4a","AP"],a556ap:["a556","#2f6fbf","AP"],a762ap:["a762","#b02a24","AP"],a12slug:["a12","#e0a030","SLUG"]};for(let[i,[t,e,n]]of Object.entries(sM))_r[i]=_r[t].replace("</svg>",`<rect x="4" y="2" width="56" height="5" rx="1" fill="${e}"/><rect x="${n.length>2?30:40}" y="50" width="${n.length>2?32:22}" height="12" rx="2" fill="${e}"/><text x="${n.length>2?46:51}" y="59.5" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="800">${n}</text></svg>`);function yg(i){return Oh[i]?`<img src="${Oh[i]}" alt="" draggable="false">`:_r[i]||""}var Xo=new Map,Bh=()=>{},vd=()=>[],ha=()=>{},_d=null;function _g(i){i.refresh&&(Bh=i.refresh),i.menu&&(vd=i.menu),i.toast&&(ha=i.toast),i.install&&(_d=i.install)}var yd={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},vg=i=>Object.values(i.mods||{}).reduce((t,e)=>t+(e&&Lt[e.key]?Si(e):0),0);function Md(){Xo.clear()}var fn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function da(i,t){let e=_e(i),n=hs[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${Yi(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Fs(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${Us(i).mag}`:e.type==="armor"?r=`${e.armor.cls}\u7EA7 ${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}`:(e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let a=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${a}>${yg(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function br(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",Xo.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=da(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||Sg(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function bg(i,t,e,n,s,r){i.innerHTML="";let a=document.createElement("div");a.className="slot-box",a.dataset.drop="1";let o=e();if(a.innerHTML=`<span class="sl-k">${t}</span>`,o){let l=da(o);l.classList.add("in-slot"),l.style.width="",l.style.height="",Sg(l,o,{kind:"slot",get:e,set:n,owner:r}),a.appendChild(l)}Xo.set(a,{kind:"slot",get:e,set:n,accept:s,owner:r,el:a}),i.appendChild(a)}function Mg(i,t){Xo.set(i,{kind:"eater",fn:t,el:i})}var le=null;function Sg(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),Gs();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/Yi(t);le={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),Gs(),lM(n.clientX,n.clientY,vd(t,e))}),i.addEventListener("pointerenter",n=>cM(t,i)),i.addEventListener("pointerleave",Gs),i.addEventListener("dblclick",()=>{Gs();let n=vd(t,e);n[0]&&(n[0].fn(),Bh())})}addEventListener("pointermove",i=>{if(le&&!(!le.moved&&Math.hypot(i.clientX-le.sx,i.clientY-le.sy)<5)){if(!le.moved){le.moved=!0,le.ghost=da(le.item),le.ghost.classList.add("drag-ghost"),document.body.appendChild(le.ghost),le.el.classList.add("dragging");let t=le.el.getBoundingClientRect();le.cellPx=t.width/Yi(le.item)}le.ghost.style.left=i.clientX-le.ox+"px",le.ghost.style.top=i.clientY-le.oy+"px",rM(i)}});addEventListener("keydown",i=>{if(le&&le.moved&&i.code==="KeyR"){let t=_e(le.item);if(t.w===t.h)return;le.item.rot=!le.item.rot;let e=da(le.item);e.classList.add("drag-ghost"),e.style.left=le.ghost.style.left,e.style.top=le.ghost.style.top,le.ghost.replaceWith(e),le.ghost=e,[le.ox,le.oy]=[le.oy,le.ox]}});function wg(i,t=le){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?Xo.get(e):null}function bd(i,t,e=le){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var pi=null;function rM(i){pi&&(pi.remove(),pi=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=wg(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(le.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=bd(t,i),s=!t.readonly&&Po(t.grid,Yi(le.item),Fs(le.item),e,n,le.item)&&Tg(le.item,t);pi=document.createElement("div"),pi.className="drop-hl "+(s?"ok":"no"),pi.style.left=`calc(${e} * var(--cell))`,pi.style.top=`calc(${n} * var(--cell))`,pi.style.width=`calc(${Yi(le.item)} * var(--cell))`,pi.style.height=`calc(${Fs(le.item)} * var(--cell))`,t.el.appendChild(pi)}function Tg(i,t){let e=_e(i);return!((e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length||i.grid===t.grid)}addEventListener("pointerup",i=>{if(!le)return;let t=le;if(le=null,pi&&(pi.remove(),pi=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=wg(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&aM(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),Bh()});function Wo(i,t){if(t.kind==="grid"){let n=Cm(t.grid,i);return di(t.grid,i),()=>Io(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function aM(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Wo(i,t),!0):!1;if(_e(i).type==="mod"&&_d){let l=null;if(e.kind==="slot")l=e.get();else{let[c,h]=bd(e,n,s),d=e.grid.items.find(u=>c>=u.x&&h>=u.y&&c<u.x+Yi(u.item)&&h<u.y+Fs(u.item));d&&(l=d.item)}if(l&&_e(l).type==="weapon")return _d(i,l,()=>Wo(i,t))}if(e.kind==="slot"){if(!e.accept(i))return ha("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Wo(i,t);if(l){if(l.grid&&l.grid.items.length)return c(),ha("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305/\u80F8\u6302"),!1;if(t.kind==="grid"){let h={x:0,y:0},d=oM(t.grid,l);if(!d)return c(),ha("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=d.rot,Io(t.grid,l,d.x,d.y)}else if(t.accept?t.accept(l):_e(l).slot===_e(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!Tg(i,e))return ha("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1;if(e.grid.only&&!e.grid.only.includes(_e(i).type))return ha("\u80F8\u6302\u53EA\u80FD\u653E\u5F39\u836F\u548C\u836F\u54C1"),!1;let[r,a]=bd(e,n,s),o=_e(i);if(o.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&a>=l.y&&r<l.x+Yi(l.item)&&a<l.y+Fs(l.item)){let c=o.stack-l.item.qty;if(c<=0)return!1;let h=Math.min(c,i.qty);return l.item.qty+=h,i.qty-=h,i.qty<=0&&Wo(i,t),!0}}return Po(e.grid,Yi(i),Fs(i),r,a,i)?(Wo(i,t),Io(e.grid,i,r,a),!0):!1}function oM(i,t){for(let e of[!1,!0]){let n=_e(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Po(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}var Ai=null;function lM(i,t,e){if(ua(),!e.length)return;Ai=document.createElement("div"),Ai.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{ua(),s.fn(),Bh()},Ai.appendChild(r)}document.body.appendChild(Ai);let n=Ai.getBoundingClientRect();Ai.style.left=Math.min(i,innerWidth-n.width-8)+"px",Ai.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function ua(){Ai&&(Ai.remove(),Ai=null)}addEventListener("pointerdown",i=>{Ai&&!Ai.contains(i.target)&&ua()},!0);var Zi=null;function cM(i,t){if(le)return;Gs();let e=_e(i),n=hs[e.rarity],s="";if(e.type==="weapon"){let l=Us(i),c=zn[e.weapon],h=Lt[i.ammo],d=Math.round((l.recoil/c.recoil-1)*100),u=Math.round((l.adsTime/c.adsTime-1)*100);s=`<div class="tl">\u4F24\u5BB3 <b>${Math.round(l.dmg)}${l.pellets>1?"\xD7"+l.pellets:""}</b> \xB7 \u7A7F\u900F <b>${l.pen}</b> \u7EA7</div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 ${h?h.name:""}</div>`,(d||u)&&(s+=`<div class="tl">\u540E\u5750 <b>${d>0?"+":""}${d}%</b> \xB7 \u5F00\u955C <b>${u>0?"+":""}${u}%</b></div>`);let f=Object.keys(yd).filter(p=>Object.values(Lt).some(x=>x.type==="mod"&&x.mod.kind===p&&x.mod.fits.includes(i.key)));f.length&&(s+=`<div class="tmods">${f.map(p=>{let x=i.mods&&i.mods[p];return`<span class="${x?"on":""}"><i>${yd[p]}</i>${x?Lt[x.key].short:"\u7A7A"}</span>`}).join("")}</div>`)}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 ${e.slot==="helmet"?"\u53EA\u9632\u5934\u90E8":"\u53EA\u9632\u8EAB\u4F53"}</div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}</b>${i.max&&i.max<e.armor.dur?` <i>\uFF08\u51FA\u5382 ${e.armor.dur}\uFF09</i>`:""}</div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="rig"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b> \xB7 \u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</div>`),e.type==="mod"&&(s=`<div class="tl">${yd[e.mod.kind]} \xB7 <b>${dh(e.mod)}</b></div><div class="tl">\u9002\u7528 ${e.mod.fits.map(l=>Lt[l].short).join(" / ")}</div><div class="tl">\u5728\u4ED3\u5E93\u91CC\u62D6\u5230\u67AA\u4E0A\u5B89\u88C5</div>`),e.type==="ammo"&&(s=`<div class="tl">\u7A7F\u900F\u7B49\u7EA7 <b>${e.pen}</b>${e.slug?" \xB7 \u72EC\u5934\u5F39":""}${e.dmgK?` \xB7 \u4F24\u5BB3 ${Math.round(e.dmgK*100)}%`:""}</div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Zi=document.createElement("div"),Zi.className="tip",Zi.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${fn(Si(i))}</b>${vg(i)?` <i>\u542B\u914D\u4EF6 ${fn(vg(i))}</i>`:""}</div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Zi);let r=t.getBoundingClientRect(),a=Zi.getBoundingClientRect(),o=r.right+8;o+a.width>innerWidth-8&&(o=r.left-a.width-8),Zi.style.left=Math.max(8,o)+"px",Zi.style.top=Math.max(8,Math.min(r.top,innerHeight-a.height-8))+"px"}function Gs(){Zi&&(Zi.remove(),Zi=null)}var Sd=(i,t=document)=>t.querySelector(i),hM={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},zh=class{constructor(t){this.root=t,t.innerHTML=`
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
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=Sd("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=Sd("#h-mm canvas",t),this.big=Sd("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let a=t.at(r,s);if(a===0)n.fillStyle="rgba(200,180,150,.42)";else if(a===3)n.fillStyle="rgba(200,180,150,.26)";else if(a===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,a,o)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,h=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=h);let d=r.getContext("2d");d.clearRect(0,0,c,h),d.save();let u=o?c/96:Math.min(c,h)/184;o?(d.translate(c/2,h/2),d.rotate(e.yaw),d.scale(u,u),d.translate(-e.x/2*4,-e.z/2*4)):(d.translate((c-184*u)/2,(h-184*u)/2),d.scale(u,u)),d.drawImage(this.base,0,0);for(let p of t.containers)p.opened||(d.fillStyle="#ffb35c",d.fillRect(p.x*4+1,p.y*4+1,2,2));for(let p of n.extracts)d.beginPath(),d.arc(p.x*4,p.y*4,o?5:6,0,7),d.strokeStyle=p.active?"#7fe08f":"rgba(255,90,60,.7)",d.lineWidth=2,d.stroke(),o||(d.fillStyle=p.active?"#7fe08f":"rgba(255,120,90,.8)",d.font="bold 8px sans-serif",d.textAlign="center",d.fillText(p.name+(p.active?"":"\uFF08\u5173\u95ED\uFF09"),p.x*4,p.y*4-9));for(let p of t.enemies)!p.dead&&p.spotted>0&&(d.fillStyle=`rgba(255,67,38,${Math.min(1,p.spotted)})`,d.beginPath(),d.arc(p.x/2*4,p.z/2*4,2.2,0,7),d.fill());d.restore(),d.save(),o?d.translate(c/2,h/2):(d.translate((c-184*u)/2+e.x/2*4*u,(h-184*u)/2+e.z/2*4*u),d.rotate(-e.yaw));let f=o?7*l:8*l;d.fillStyle="#fff",d.strokeStyle="#000",d.lineWidth=1.5,d.beginPath(),d.moveTo(0,-f),d.lineTo(f*.7,f*.8),d.lineTo(0,f*.35),d.lineTo(-f*.7,f*.8),d.closePath(),d.fill(),d.stroke(),d.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let a=t.zoneName();s["h-zone"].textContent=a;let o=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(o+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor,h=t.lo.helmet,d=c?Math.ceil(c.dur):"",u=h?Math.ceil(h.dur):"";d+"|"+u!==this.arKey&&(this.arKey=d+"|"+u,s["h-armor"].innerHTML=(h?`<span class="${h.dur<=0?"brk":""}">\u76D4${Lt[h.key].armor.cls} ${Math.ceil(h.dur)}</span>`:"")+(c?`<span class="${c.dur<=0?"brk":""}">\u7532${Lt[c.key].armor.cls} ${Math.ceil(c.dur)}</span>`:"")),s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let f=t.curWeapon(),p=f?f.item.key:"";p!==this.silKey&&(this.silKey=p,this.sil.setAttribute("d",hM[f?Lt[p].weapon:""]||"")),f?(s["h-wname"].textContent=t.itemName(f.item)+" \xB7 "+(f.W.ammoName||""),s["h-mag"].textContent=f.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=f.item.mag===0?"empty":f.item.mag<=f.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let x=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,x)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=fn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let g=this.dmgInds.length-1;g>=0;g--){let m=this.dmgInds[g];if(m.t+=e,m.t>=m.dur){m.el.remove(),this.dmgInds.splice(g,1);continue}let v=-Math.atan2(m.x-n.x,m.z-n.z)+n.yaw+Math.PI,y=m.t/m.dur,_=y<.35?1:Math.pow(1-(y-.35)/.65,1.4),w=m.t<.12?1.12-m.t/.12*.12:1;m.el.style.transform=`rotate(${v}rad) scale(${w})`,m.el.style.opacity=_.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var fa={high:{name:"\u9AD8",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1.2,refl:.45,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.35,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.85,maxDpr:1,refl:0,ssao:!1}},wd=["low","mid","high"],qo=i=>fa[i.quality]||fa.mid;var Pe=(i,t=document)=>t.querySelector(i),uM=[["primary","\u4E3B\u6B66\u5668"],["primary2","\u526F\u6B66\u5668"],["sidearm","\u624B\u67AA"],["helmet","\u5934\u76D4"],["armor","\u62A4\u7532"],["rig","\u80F8\u6302"],["backpack","\u80CC\u5305"]],$o=i=>i.type==="backpack"||i.type==="rig",dM={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},Hh=class{constructor(t){this.app=t,this.root=Pe("#ui"),this.mode=null,this.tab="stash",_g({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e),install:(e,n,s)=>this.installMod(e,n,s)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,Gs(),ua(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),Md(),Gs(),ua()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){Md();let t=r=>r.className+"#"+[...this.root.getElementsByClassName(r.className)].indexOf(r),e=new Map,n=this.mode+"/"+this.tab,s=r=>typeof r.className=="string"&&r.className;if(n===this.lastView)for(let r of this.root.querySelectorAll("*"))r.scrollTop>0&&s(r)&&e.set(t(r),r.scrollTop);if(this.lastView=n,this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult(),e.size)for(let r of this.root.querySelectorAll("*")){let a=s(r)&&e.get(t(r));a&&(r.scrollTop=a)}}gearPanel(t,e){t.className+=" gp",t.innerHTML=`<div class="gp-a"><div class="gp-slots"></div><div class="gp-sec gp-secure"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div></div>
      <div class="gp-b"><div class="gp-sec"><div class="sech">\u80F8\u6302 <i>\u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</i></div><div class="g-rig"></div></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div></div>`;let n=Pe(".gp-slots",t);for(let[a,o]of uM){let l=document.createElement("div");l.className="gp-slot s-"+a,n.appendChild(l),bg(l,o,()=>this.lo[a],c=>{this.lo[a]=c,e==="raid"&&(a==="primary"||a==="primary2"||a==="sidearm")&&this.app.raid?.onGearChanged()},c=>Um(a,c),e)}let s=Tn(this.lo.rig);s?br(Pe(".g-rig",t),s,{owner:e}):Pe(".g-rig",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80F8\u6302</div>',br(Pe(".g-pockets",t),this.lo.pockets,{owner:e});let r=Tn(this.lo.backpack);r?(br(Pe(".g-bag",t),r,{owner:e}),Pe(".bagv",t).textContent=fn(us(r))):Pe(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',br(Pe(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${fn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Pe(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(o=>_e(o.item).type==="loot"),r=s.reduce((o,l)=>o+Math.round(Si(l.item)*Ao),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${fn(us(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${fn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Pe("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Pe(".gear-host",n),"hideout"),br(Pe(".stash-host",n),t.stash,{owner:"stash"});let a=Pe(".mid",n);this.tab==="trader"?this.drawTrader(a):this.drawSummary(a)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",fn(n.best)]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join("")}</div>
      <div class="colh" style="margin-top:2.4rem">\u51FA\u53D1\u68C0\u67E5</div>
      <div class="checks">${r.length?r.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="how"><div class="colh">\u73A9\u6CD5</div>
        <p>\u8FDB\u5165\u9152\u5E97\u9876\u5C42\uFF0C<b>\u641C\u522E</b>\u5BB9\u5668\u548C\u5C38\u4F53\u91CC\u7684\u503C\u94B1\u7269\u54C1\uFF0C\u7136\u540E\u8D76\u5230\u672C\u5C40\u5F00\u653E\u7684<b>\u64A4\u79BB\u70B9</b>\u7AD9\u6EE1 8 \u79D2\u64A4\u79BB\u3002</p>
        <p>\u6210\u529F\u64A4\u79BB\uFF0C\u8EAB\u4E0A\u6240\u6709\u4E1C\u897F\u90FD\u4F1A\u5E26\u56DE\u4ED3\u5E93\uFF1B<b>\u9635\u4EA1</b>\u6216\u8D85\u65F6\u5219\u4E22\u5931\u5168\u90E8\u88C5\u5907\uFF0C\u53EA\u6709<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u80FD\u4FDD\u4F4F\u3002</p>
        <p class="keys"><kbd>WASD</kbd> \u79FB\u52A8 <kbd>Shift</kbd> \u51B2\u523A <kbd>C</kbd> \u8E72\u4E0B <kbd>\u53F3\u952E</kbd> \u7784\u51C6 <kbd>R</kbd> \u6362\u5F39 <kbd>T</kbd> \u6362\u5F39\u79CD <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> \u5207\u67AA <kbd>F</kbd> \u641C\u7D22 <kbd>Tab</kbd> \u80CC\u5305 <kbd>4</kbd> \u6CBB\u7597 <kbd>M</kbd> \u5730\u56FE</p>
        <p>\u914D\u4EF6\u62D6\u5230\u67AA\u4E0A\u5373\u53EF\u5B89\u88C5\uFF0C\u53F3\u952E\u67AA\u53EF\u4EE5\u62C6\u4E0B\u3002\u62A4\u7532\u6309<b>\u9632\u62A4\u7B49\u7EA7</b>\u6321\u5B50\u5F39\uFF0C\u7A7F\u900F\u7B49\u7EA7\u4E0D\u591F\u7684\u5B50\u5F39\u53EA\u9020\u6210\u949D\u4F24\uFF1B\u635F\u574F\u7684\u62A4\u7532\u53F3\u952E\u7EF4\u4FEE\u3002</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">\u76EE\u6807\u533A\u57DF</div>
      <div class="map-pick">${Object.values(ks).map(a=>`<button class="mp-btn ${this.app.selectedMap===a.id?"on":""}" data-map="${a.id}"><b>${a.name}</b><span>${a.tag} \xB7 ${a.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.primary2||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Pe("#go",t).onclick=()=>this.tryDeploy(),Pe("#kit",t)&&(Pe("#kit",t).onclick=()=>{Fm(this.p),zi(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.primary2&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","primary2","sidearm"])if(t[s]){let r=Us(t[s]);Pm(Bi(t),r.caliber)+t[s].mag<r.mag&&e.push(`${Lt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.helmet||e.push("\u6CA1\u6709\u5934\u76D4\uFF0C\u7206\u5934\u6CA1\u6709\u9632\u62A4"),t.rig||e.push("\u6CA1\u6709\u80F8\u6302\uFF0C\u5F39\u836F\u836F\u54C1\u53EA\u80FD\u653E\u53E3\u888B\u548C\u80CC\u5305"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F");for(let s of["helmet","armor"])t[s]&&t[s].dur<(t[s].max||Lt[t[s].key].armor.dur)*.5&&e.push(`${Lt[t[s].key].short} \u8010\u4E45\u4E0D\u8DB3\u4E00\u534A\uFF0C\u5EFA\u8BAE\u7EF4\u4FEE`);return Bi(t).some(s=>s.items.some(r=>Lt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.primary2&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Pe(".shop",t);for(let s of Sm){let r=Lt[s],a=this.p.money>=r.price,o=document.createElement("div");o.className="sh-row"+(a?"":" poor");let l=da($e(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",o.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${hs[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1 \xB7 \u7A7F\u900F ${r.pen} \u7EA7`:r.type==="weapon"?`${zn[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${zn[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u8010\u4E45 ${r.armor.dur}`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="rig"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]} \xB7 \u5F39\u836F\u836F\u54C1`:r.type==="mod"?`${dM[r.mod.kind]} \xB7 ${dh(r.mod)}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${fn(r.price)}</button>`,Pe(".sh-ic",o).appendChild(l),Pe("button",o).onclick=()=>this.buy(s),e.appendChild(o)}let n=Pe(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){fM(t,e=>this.sell(e))}buy(t){let e=Lt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=$e(t);if(!pe(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,zi(this.p),this.refresh()}sell(t){let e=Math.round(Si(t)*Ao);return $o(_e(t))&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1):(this.p.money+=e,zi(this.p),this.toast(`\u5356\u51FA ${_e(t).name}  +${fn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])_e(n.item).type==="loot"&&(e+=Math.round(Si(n.item)*Ao),di(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,zi(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${fn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=ks[this.app.selectedMap]||ks.solstice,r=aa.map(a=>e[a]).filter(Boolean).reduce((a,o)=>a+Si(o),0)+Bi(e).reduce((a,o)=>a+us(o),0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(ks).map(a=>`<button class="dp-card ${a.id===s.id?"on":""}" data-map="${a.id}"><span class="kicker">${a.tag} \xB7 ${a.diff}</span><b>${a.name}</b><p>${a.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${a.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${fn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Pe("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${fn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Pe(".gear-host",this.root),"raid"),t&&br(Pe(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Pe(".lp-bar i",this.root),n=Pe(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=_e(t),s=[],r=this.mode==="loot"?this.app.raid:null,a=this.lo,o=e.kind==="grid"?e.grid:null,l=()=>{o?di(o,t):e.set(null)},c=()=>{o?pe(o,t):e.set(t)},h=u=>{l();for(let f of u)if(f&&pe(f,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},d=Bi(a);if(!r&&n.type==="mod"){let u=[...["primary","primary2","sidearm"].map(f=>a[f]),...this.p.stash.items.map(f=>f.item)].filter(f=>f&&_e(f).type==="weapon"&&n.mod.fits.includes(f.key));for(let f of u.slice(0,4))s.push({label:`\u5B89\u88C5\u5230 ${_e(f).short}${f.mods&&f.mods[n.mod.kind]?"\uFF08\u66FF\u6362\uFF09":""}`,fn:()=>this.installMod(t,f,l)})}if(n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,o)}),!r&&n.type==="weapon"&&t.mods)for(let[u,f]of Object.entries(t.mods))f&&s.push({label:`\u62C6\u4E0B${_e(f).short}`,fn:()=>this.detachMod(t,u)});if(!r&&n.type==="armor"){let u=Rm(t);u&&s.push({label:`\u7EF4\u4FEE <i>${fn(u.cost)}</i>`,fn:()=>this.repair(t,u)})}return r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>h(d)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>h([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==a.secure&&a.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>h([a.secure])}),n.type==="med"&&e.owner==="raid"&&o&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,o),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if($o(n)){this.toast("\u80CC\u5305\u548C\u80F8\u6302\u4E0D\u80FD\u5378\u4E0B\u5230\u8EAB\u4E0A");return}h([a.pockets,Tn(a.backpack)].filter(Boolean)),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if($o(n)&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if($o(n)&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag(n.slot);return}h([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>h(d)}),s.push({label:`\u51FA\u552E <i>${fn(Si(t)*Ao)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=_e(t),s=n.slot;s==="primary"&&this.lo.primary&&!this.lo.primary2&&(s="primary2");let r=this.lo[s];if(di(e,t),r){if($o(n)&&r.grid&&r.grid.items.length){let a=Tn(t),o=[];for(let l of[...r.grid.items])di(r.grid,l.item),pe(a,l.item)||o.push(l.item);for(let l of o)pe(e,l)||pe(r.grid,l)}if(!pe(e,r)){pe(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[s]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(t="backpack"){let e=this.lo[t];if(e){for(let n of[...e.grid.items])pe(this.p.stash,n.item)&&di(e.grid,n.item);if(e.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u91CC\u9762\u7684\u4E1C\u897F");return}pe(this.p.stash,e)?this.lo[t]=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}installMod(t,e,n){if(this.mode!=="hideout")return this.toast("\u53EA\u80FD\u5728\u5C40\u5916\u6539\u88C5"),!1;let s=_e(t).mod;if(!s.fits.includes(e.key))return this.toast(`${_e(t).short} \u88C5\u4E0D\u4E0A ${_e(e).short}`),!1;e.mods||(e.mods={});let r=e.mods[s.kind];return n(),e.mods[s.kind]=t,t.rot=!1,r&&!pe(this.p.stash,r)?(e.mods[s.kind]=r,pe(this.p.stash,t),this.toast("\u4ED3\u5E93\u6EE1\u4E86\uFF0C\u6362\u4E0B\u7684\u914D\u4EF6\u653E\u4E0D\u4E0B"),!1):(this.clampMag(e),zi(this.p),this.toast(`${_e(e).short} \u5DF2\u5B89\u88C5 ${_e(t).name}`),this.refresh(),!0)}detachMod(t,e){let n=t.mods[e];if(n){if(!pe(this.p.stash,n)){this.toast("\u4ED3\u5E93\u6EE1\u4E86");return}delete t.mods[e],this.clampMag(t),zi(this.p),this.refresh()}}clampMag(t){let e=Us(t).mag;if(t.mag<=e)return;let n=$e(t.ammo);n.qty=t.mag-e,t.mag=e,pe(this.p.stash,n)}repair(t,e){if(this.p.money<e.cost){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}this.p.money-=e.cost,t.max=e.newMax,t.dur=e.newMax,zi(this.p),this.toast(`\u5DF2\u7EF4\u4FEE\uFF0C\u8010\u4E45\u4E0A\u9650 ${e.newMax}`),this.refresh()}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(fa[t.quality]||fa.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Pe("#sens",this.root),n=Pe("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Pe("#resume",this.root).onclick=()=>this.app.resume();let s=Pe("#t-q",this.root);s.onclick=()=>{let a=wd.indexOf(t.quality||"mid");t.quality=wd[(a+1)%3],s.textContent=fa[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[a,o,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Pe("#"+a,this.root);c.onclick=()=>{let h=!(t[o]??l);t[o]=h,c.classList.toggle("on",h),c.textContent=h?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Pe("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?fn(t.value):fn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${fn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${hs[Lt[r].rarity].color}">${Lt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Pe("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function fM(i,t){Mg(i,t)}var fs=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},Td=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ki=(i,t,e)=>Td((i-t)/(e-t)),Mr=(i,t)=>Math.max(-t,Math.min(t,i)),Gh=class{constructor(t){this.renderer=t,this.scene=new xi,this.scene.environment=ca(t),this.scene.environmentIntensity=1.05,this.hemi=new ls(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new yi(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new yi(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new en(52,innerWidth/innerHeight,.01,10),this.root=new Re,this.scene.add(this.root),this.sp={px:new fs(260,30),py:new fs(260,30),pz:new fs(420,40),rx:new fs(300,24),ry:new fs(220,24),rz:new fs(200,20),spr:new fs(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=ca(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t,e=null){if(this.gun&&(this.root.remove(this.gun.group),vh(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?zn[t]:null,!t)return;let n=$m(t,e);this.gun=n,this.meta=n.meta,this.root.add(n.group),this.rest={};for(let[r,a]of Object.entries(n.parts))this.rest[r]=a.position.clone();let s=-n.meta.muzzleU-.03;this.flash=new jt(new Je(.035,8,6),new Fe({color:16765834})),this.flash.position.set(0,0,s),this.flash.visible=!1,this.light=new yi(16756832,0),this.light.position.set(0,.02,s),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&n.parts.lens&&(this.lens=n.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new Ke(512,512),this.scopeCam=new en(20,1,.05,140),this.lensMat=new Fe({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let o=1;o<=4;o++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*o*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*o*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Jn(t);n.colorSpace=tn;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),a=r.createRadialGradient(128,128,70,128,128,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.72,"rgba(0,0,0,.25)"),a.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=a,r.fillRect(0,0,256,256),this.retScene=new xi,this.retCam=new ki(-1,1,1,-1,0,2),this.ret=new jt(new Oe(2,2),new Fe({map:n,transparent:!0,toneMapped:!1})),this.vig=new jt(new Oe(2.6,2.6),new Fe({map:new Jn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=1.5)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,a=this.gun.parts;this.t+=t;let o=Td(e.adsK);this.e=o;let l=1-o,c=1-o*.75;s.ry.step(t,Mr(e.mdx*.0011,.09)*c),s.rx.step(t,Mr(e.mdy*8e-4,.07)*c),s.rz.step(t,(Mr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,Mr(-e.mdx*12e-5,.012)*c),s.py.step(t,Mr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let h=s.spr.step(t,e.sprinting?1:0),d=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-o*.8),u=Math.cos(e.bob)*d*.7,f=-Math.abs(Math.sin(e.bob))*d,p=Math.sin(this.t*1.6)*.0012*(1-o*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-Td(this.drawT),g=e.reloadP,m=g==null?0:Ki(g,.04,.16)-Ki(g,.84,.97),v=e.healing?1:0,y=!n.fore,_=n.hip,w=n.ads,M=this.root;M.position.set(_[0]*l+w[0]*o+u+s.px.x-.045*h-.02*m,_[1]*l+w[1]*o+f+p+s.py.x-.012*h-.2*x+.012*m-.25*v,_[2]*l+w[2]*o+s.pz.x-.015*h+.02*m),M.rotation.set(s.rx.x-(y?.18:.08)*h-.7*x+(y?.3:.1)*m,s.ry.x+(y?.28:.62)*h+(y?.22:.045)*l,s.rz.x+(y?.18:.32)*h+(y?.25:.42)*m+(y?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let b=Math.sin(Math.PI*this.cycT);if(a.slide&&(a.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:b*.028)),a.bolt&&(a.bolt.position.z=this.rest.bolt.z+b*.03),a.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let R=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(R=Math.max(R,Ki(g,.8,.86)-Ki(g,.88,.95))),a.pump.position.z=this.rest.pump.z+R*.075,a.lh&&(a.lh.position.z=this.rest.lh.z+R*.075)}if(a.mag||a.lh&&n.magAt){let R=0,A=0;if(g!=null&&(R=Ki(g,.08,.22)-Ki(g,.74,.9),A=Ki(g,.22,.36)-Ki(g,.5,.68)),a.mag&&(a.mag.position.y=this.rest.mag.y-.24*A,a.mag.visible=!(g!=null&&g>.36&&g<.44),a.mag.rotation.x=-.25*A),a.lh&&n.magAt&&!a.pump){let L=n.magAt[0]-n.fore[0],k=n.magAt[1]-n.fore[1];a.lh.position.set(this.rest.lh.x,this.rest.lh.y+k*R-.24*A,this.rest.lh.z-L*R)}else if(a.lh&&y&&g!=null)a.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*A,this.rest.lh.z+.03*A);else if(a.lh&&a.pump&&g!=null){let L=n.magAt[0]-n.fore[0],k=n.magAt[1]-n.fore[1],F=Math.max(0,Math.sin(g*Math.PI*10))*Ki(g,.2,.25)*(1-Ki(g,.7,.74));a.lh.position.set(this.rest.lh.x,this.rest.lh.y+k*R-.03*F,this.rest.lh.z-L*R-.02*F)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*o;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let a=this.e>.35;if(a){let o=this.scopeCam;o.fov=s/this.W.scope,o.updateProjectionMatrix(),o.position.copy(n.position),o.quaternion.copy(n.quaternion).multiply(new Rn().setFromEuler(new kn(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(Mr(l,.6),Mr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,o),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=a?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Vh(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Jn(e);return n.colorSpace=tn,n}var Wh=null;function Eg(){return Wh||(Wh={soft:Vh(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Vh(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,a=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let o=i.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,240,200,1)"),o.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(a,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Vh(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Vh(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},Wh)}var pM=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,mM="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",Yo=class{constructor(t,e,n){this.max=e,this.i=0;let s=new Xe;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Ne(this.pos,3)),s.setAttribute("tint",new Ne(this.col,3)),s.setAttribute("alpha",new Ne(this.al,1)),s.setAttribute("size",new Ne(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new dn({vertexShader:pM,fragmentShader:mM,uniforms:{map:{value:Eg().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?ci:Ds}),this.pts=new Xa(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:a=[1,1,1],a:o=1,grav:l=0,drag:c=0}={}){let h=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],h*3),this.vel.set([e.x,e.y,e.z],h*3),this.col.set(a,h*3),this.life[h]=n,this.age[h]=0,this.s0[h]=s,this.s1[h]=r,this.a0[h]=o,this.grav[h]=l,this.drag[h]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),a=s*3,o=Math.max(0,1-this.drag[s]*t);this.vel[a]*=o,this.vel[a+1]=this.vel[a+1]*o-this.grav[s]*t,this.vel[a+2]*=o,this.pos[a]+=this.vel[a]*t,this.pos[a+1]+=this.vel[a+1]*t,this.pos[a+2]+=this.vel[a+2]*t,this.pos[a+1]<.01&&(this.pos[a+1]=.01,this.vel[a+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},Xh=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new Oe(1,1),this.mat=new Fe({map:Eg().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new jt(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},Ed={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},qh=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new pn({color:13145662,metalness:1,roughness:.3}),this.hull=new pn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,a]]of Object.entries(Ed)){let o=new ai(r,r,a,8);o.rotateZ(Math.PI/2),this.geo[s]=o}}spawn(t,e,n){let s=new jt(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new D((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:Ed[t]?Ed[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,a=s.z+e.v.z*t;fi(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,fi(this.map.at(Math.floor(s.x/2),Math.floor(a/2)))&&s.y<1.2?e.v.z*=-.4:s.z=a,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function Zo(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let a=Math.floor((t.x-s)/2),o=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),h=[],d=new Set;for(let u=l;u<=c;u++)for(let f=a;f<=o;f++){let p=i.at(f,u);if(p===1||!i.colGrid&&fi(p)){let x=f*2,g=u*2;h.push([x,g,x+2,g+2])}if(i.colGrid&&f>=0&&u>=0&&f<46&&u<46){let x=i.colGrid[u*46+f];if(x)for(let g of x)d.has(g)||(d.add(g),h.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[u,f,p,x]of h)(t.x>=u&&t.x<=p||t.z>=f&&t.z<=x)&&Ag(t,s,u,f,p,x);for(let[u,f,p,x]of h)t.x>=u&&t.x<=p||t.z>=f&&t.z<=x||Ag(t,s,u,f,p,x)}}function Ag(i,t,e,n,s,r){let a=Math.max(e,Math.min(i.x,s)),o=Math.max(n,Math.min(i.z,r)),l=i.x-a,c=i.z-o,h=l*l+c*c;if(!(h>=t*t))if(h>1e-8){let d=Math.sqrt(h),u=(t-d)/d;i.x+=l*u,i.z+=c*u}else{let d=i.x-e,u=s-i.x,f=i.z-n,p=r-i.z,x=Math.min(d,u,f,p);x===d?i.x=e-t:x===u?i.x=s+t:x===f?i.z=n-t:i.z=r+t}}function $h(i,t,e,n,s,r,a,o,l,c,h,d){let u=-1/0,f=1/0;for(let[p,x,g,m]of[[i,n,a,c],[t,s,o,h],[e,r,l,d]]){if(Math.abs(x)<1e-9){if(p<g||p>m)return-1;continue}let v=(g-p)/x,y=(m-p)/x;if(v>y&&([v,y]=[y,v]),u=Math.max(u,v),f=Math.min(f,y),u>f)return-1}return f<0?-1:Math.max(0,u)}var we=D,Ig=new we,gM=new we,Lg=new we,xM=new we,Rg=new Rn,Rd=new ee,Cg={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},yM=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],vM=.29,_M=.26,bM=.44,MM=.43,Yh=null;function SM(){if(Yh)return Yh;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,a=10+Math.random()*24;for(let o=0;o<9;o++){let l=o/9*6.283,c=a*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=Qn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,a=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+a))}});return Yh={camo:xn(i,3,!0),weave:Zn(Qn(128,{blur:0}),128,2.2,14),molle:Zn(e,128,2.4,10)},Yh}function Pg(i,t,e,n,s,r){let a=xM.subVectors(t,i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,a.length()));a.normalize();let l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),h=Lg.copy(s).addScaledVector(a,-s.dot(a)).normalize();return r.copy(i).addScaledVector(a,l).addScaledVector(h,c)}function ps(i,t,e){let n=Ig.copy(t).normalize(),s=gM.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=Lg.crossVectors(s,n);Rd.makeBasis(s,n,r),Rg.setFromRotationMatrix(Rd),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(Rg),i.updateMatrixWorld(!0)}var Zh=(i,t=new we)=>i.getWorldPosition(t),Kh=class{constructor(t,e,n="solstice"){let s=Cg[t]||Cg.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,a=SM();this.root=new Re,this.b={};let o=[];for(let[f,p,x]of yM){let g=new $r;g.name=f,g.position.set(...x),this.b[f]=g,o.push(g),(p?this.b[p]:this.root).add(g)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(f,p,x,g=.02)=>new Os(f,p,x,2,Math.min(g,f/2.01,p/2.01,x/2.01)),h=(f,p)=>new Qs(f,p,3,10),d=(f,p,x,g,m=0,v=0,y=0,_=0,w=0,M=0,b=1,S=1,R=1,A=0)=>{let L=p.index?p.toNonIndexed():p;p!==L&&p.dispose(),L.applyMatrix4(Rd.compose(new we(m,v,y),new Rn().setFromEuler(new kn(_,w,M)),new we(b,S,R)));let k=o.indexOf(this.b[f]),F=o.indexOf(this.b[f].parent),I=L.attributes.position.count,V=new Uint16Array(I*4),X=new Float32Array(I*4),q=new Float32Array(I*3),ht=new Wt(g);x==="emissive"&&ht.multiplyScalar(2.4);for(let Z=0;Z<I;Z++){let st=L.attributes.position.getY(Z),C=A&&st>-A?.5*(1+st/A)*.5:0;V[Z*4]=k,V[Z*4+1]=F<0?k:F,X[Z*4]=1-C,X[Z*4+1]=C,q.set([ht.r,ht.g,ht.b],Z*3)}L.applyMatrix4(this.b[f].matrixWorld),L.setAttribute("skinIndex",new Ne(V,4)),L.setAttribute("skinWeight",new Ne(X,4)),L.setAttribute("color",new Ne(q,3)),L.attributes.uv||L.setAttribute("uv",new Ne(new Float32Array(I*2),2));for(let Z of Object.keys(L.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(Z)||L.deleteAttribute(Z);l[x==="camo"&&!r.camo?"cloth":x].push(L)};d("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),d("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let f of[-.16,.16])d("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,f,0,.02);for(let f of[1,-1]){let p=f>0?"hipL":"hipR",x=f>0?"knL":"knR",g=f>0?"ftL":"ftR";d(p,h(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),d(p,c(.055,.14,.125,.018),"cloth",r.gear,f*.078,-.22,0),f<0&&d(p,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),d(x,h(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),d(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),d(g,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),d(g,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),d(g,h(.068,.1),"cloth",2235416,0,.05,0)}if(d("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),d("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let f=r.lightVest?.34:.36,p=r.lightVest?.31:.34;d("chest",c(f,p,.072,.025),"vest",r.gear,0,.045,.128),d("chest",c(f,p,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])d("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),d("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)d("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);d("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}d("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),d("chest",Ad(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),d("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),d("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&d("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||d("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),d("neck",h(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)d("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{d("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let f of[1,-1])d("head",new Je(.028,8,6),"cloth",r.skin,f*.1,.1,0,0,0,0,.45,1,.8);d("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),d("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(d("head",new Je(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){d("head",new Je(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),d("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let f of[1,-1])d("head",Ad(.044,.036),"hard",1447706,f*.112,.09,0,0,0,Math.PI/2),d("head",c(.018,.022,.175,.006),"hard",1250327,f*.124,.15,-.005),d("head",c(.014,.016,.046,.004),"emissive",r.iff,f*.132,.155,-.04);d("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),d("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let f of[1,-1])d("head",c(.032,.014,.014,.004),"emissive",r.iff,f*.036,.118,.122)}else d("head",Ad(.115,.07,18),"cloth",r.gear,0,.19,0),d("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),d("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let f of[1,-1]){let p=f>0?"shL":"shR",x=f>0?"elL":"elR",g=f>0?"haL":"haR";d(p,h(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),d(p,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),d(x,h(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),d(x,h(.048,.04),"cloth",1710618,0,-.23,0),d(g,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let u=Xm(e);this.meta=u.meta;{let f=u.geo.clone(),p=f.attributes.position.count,x=o.indexOf(this.b.gun);f.applyMatrix4(this.b.gun.matrixWorld);let g=new Uint16Array(p*4),m=new Float32Array(p*4);for(let v=0;v<p;v++)g[v*4]=x,m[v*4]=1;f.setAttribute("skinIndex",new Ne(g,4)),f.setAttribute("skinWeight",new Ne(m,4)),l.hard.push(f)}this.skel=new Wa(o),this.mats={camo:new pn({map:a.camo,vertexColors:!0,roughness:.9,normalMap:a.weave,normalScale:new xt(.6,.6)}),cloth:new pn({vertexColors:!0,roughness:.85,normalMap:a.weave,normalScale:new xt(.5,.5)}),vest:new pn({vertexColors:!0,roughness:.78,normalMap:a.molle,normalScale:new xt(1.1,1.1)}),hard:new pn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new Fe({vertexColors:!0,toneMapped:!1})};for(let f of["camo","cloth","vest","hard","emissive"]){if(!l[f].length)continue;let p=xr(l[f]);if(l[f].forEach(g=>g.dispose()),f==="camo"||f==="vest"){let g=p.attributes.position,m=p.attributes.normal,v=p.attributes.uv;for(let y=0;y<g.count;y++){let _=Math.abs(m.getX(y))>Math.abs(m.getZ(y));v.setXY(y,_?g.getZ(y):g.getX(y),g.getY(y))}}let x=new Va(p,this.mats[f]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new jt(new Je(.07,6,4),new Fe({color:new Wt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,b]of[["px","pv"],["rx","rv"],["hx","hv"]])r[b]+=(-r[M]*220-r[b]*18)*t,r[M]+=r[b]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let a=Math.hypot(e.vx,e.vz),o=new we(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,h=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*h)*.03*Math.min(1,a/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,a*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let d=this.aimK,u=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),f=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*d-.12*(1-d),f-.02-.32*(1-d),.48*d+.22*(1-d)),n.gun.rotation.set(-e.pitch*d+1*(1-d)+.4*u+r.px*.5,.05*d,0);else{let M=-e.pitch*d+.6*(1-d)+.25*u+r.px*.4;n.gun.rotation.set(M,.06*d+.55*(1-d),-.5*u);let b=new we(-.15,f+.01,.1),S=new we(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(b).add(S).add(new we(.05*(1-d),-.08*(1-d),-.05*(1-d)))}s.updateMatrixWorld(!0);let p=this.meta,x=new we(0,1,0),g=n.gun.localToWorld(new we(0,p.grip[1]+.03,p.grip[0]-.05)),m=this.pistol?n.gun.localToWorld(new we(.03,p.grip[1]-.01,p.grip[0]-.02)):n.gun.localToWorld(new we(0,p.fore[1]-.05,p.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,b=n.gun.localToWorld(new we(0,(p.magAt||p.fore)[1]-.06,(p.magAt||p.fore)[0])),S=s.localToWorld(new we(0,f-.25,.25)),R=Math.min(1,M/.25),A=Math.min(1,Math.max(0,(M-.3)/.2)),L=Math.min(1,Math.max(0,(M-.55)/.2)),k=Math.min(1,Math.max(0,(M-.82)/.15));m=m.clone().lerp(b,R).lerp(S,A).lerp(b,L).lerp(m,k)}for(let[M,b,S,R,A]of[["shR","elR","haR",g,-1],["shL","elL","haL",m,1]]){let L=Zh(n[M]),k=new we(A*.7,-1,-.3).applyQuaternion(s.quaternion),F=Pg(L,R,vM,_M,k,new we);ps(n[M],L.clone().sub(F),k),ps(n[b],F.clone().sub(R),k),ps(n[S],x.clone().lerp(F.clone().sub(R).normalize(),.7),o)}let v=M=>s.localToWorld(new we(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:v(M),from:new we,to:new we,s:0,step:!1})));let y=new we(e.vx,0,e.vz),_=a>.2?.2+a*.06:.09,w=Math.max(.17,.34-a*.045);for(let M of this.feet){let b=this.feet[M.side>0?1:0],S=v(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/w),M.to.copy(S).addScaledVector(y,w*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+a*.025),M.s>=1&&(M.step=!1,M.s=0)):!b.step&&M.p.distanceTo(S)>_&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(y,w*.6),M.to.y=.08)}for(let[M,b,S,R]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let A=Zh(n[M]),L=o.clone().addScaledVector(new we(Math.cos(e.yaw),0,-Math.sin(e.yaw)),R.side*.15),k=Pg(A,R.p,bM,MM,L,new we);ps(n[M],A.clone().sub(k),o),ps(n[b],k.clone().sub(R.p),o),ps(n[S],x,o)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let a=r.map(d=>Zh(s[d]));a[2].y+=.16,a[5].add(new we(0,-.08,0)),a[8].add(new we(0,-.08,0));let o=a.map((d,u)=>new we(t,0,e).multiplyScalar(u<9?2.6:.8).add(new we((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=a.map((d,u)=>d.clone().addScaledVector(o[u],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:a,prev:l,c:c.map(([d,u])=>[d,u,a[d].distanceTo(a[u])]),t:0,map:n};let h=Zh(s.gun);this.gunDrop={y:h.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,a=e.map;for(let g=0;g<s;g++){e.p.forEach((m,v)=>{let y=e.prev[v],_=(m.x-y.x)*.99,w=(m.y-y.y)*.99,M=(m.z-y.z)*.99;y.copy(m),m.x+=_,m.y+=w-9.8*r*r,m.z+=M;let b=v===2?.12:.07;if(m.y<b){m.y=b;let S=.6;m.x=y.x+(m.x-y.x)*S,m.z=y.z+(m.z-y.z)*S}fi(a.at(Math.floor(m.x/2),Math.floor(y.z/2)))&&m.y<1.2&&(m.x=y.x),fi(a.at(Math.floor(m.x/2),Math.floor(m.z/2)))&&m.y<1.2&&(m.z=y.z)});for(let m=0;m<4;m++)for(let[v,y,_]of e.c){let w=e.p[v],M=e.p[y],b=Ig.subVectors(M,w),S=b.length()||1e-4,R=(S-_)/S*.5;w.addScaledVector(b,R),M.addScaledVector(b,-R)}}let o=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new we().subVectors(o[3],o[6]),h=new we().subVectors(o[1],o[0]),d=new we().crossVectors(c,h).normalize();n.pelvis.position.copy(l.worldToLocal(o[0].clone()));let u=new we().subVectors(o[9],o[12]),f=new we().crossVectors(u,h).normalize();ps(n.pelvis,h,f),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),ps(n.neck,new we().subVectors(o[2],o[1]),d),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,m,v]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])ps(n[g],new we().subVectors(o[m],o[v]),d);let p=this.gunDrop,x=Math.min(1,t*6);p.y>.04&&(p.v+=9.8*t,p.y=Math.max(.04,p.y-p.v*t),n.gun.position.y=p.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},Ad=(i,t,e=10)=>new ai(i,i,t,e);var Dg=.36,wM=0,Jh=class{constructor(t,e,n,s,r="solstice"){this.id=++wM,this.raid=t,this.type=e,this.T=Mm[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=zn[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?$e(this.T.armor):null,this.helmet=this.T.helmet&&Math.random()<(this.T.helmetChance??1)?$e(this.T.helmet):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new Kh(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=oa(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,a=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:a},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s,r=1){if(this.dead)return{killed:!1,dmg:0};let a=fh(e?this.helmet:this.armor,t*(e?2.2:1),r);this.hp-=a,this.hitFlash=.12;let o=this.x-n,l=this.z-s,c=Math.hypot(o,l)||1,h=Math.cos(this.yaw),d=Math.sin(this.yaw);return this.hitDir=[o/c,l/c],this.m.hit((o*h-l*d)/c,(o*d+l*h)/c,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:a}):{killed:!1,dmg:a}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=Oi(6,5),e=$e(this.T.weapon);e.mag=this.mag,pe(t,e),this.armor&&pe(t,this.armor),this.helmet&&pe(t,this.helmet);for(let n of Dm(this.T.loot,1+Math.floor(Math.random()*3)))pe(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!Lo(this.raid.map,this.x,this.z,t.x,t.z))return 0;let o=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(o*=.6),t.sprinting&&(o*=1.3),o}goTo(t,e){let n=Om(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,a=s-this.z,o=Math.hypot(r,a);if(o<.35)return this.path.shift(),!this.path.length;let l=Math.min(o,e*t),c=this.x,h=this.z;if(Zo(this.raid.map,this,r/o*l,a/o*l,Dg),this.turnTo(Math.atan2(r,a),t*6),this.walk+=Math.hypot(this.x-c,this.z-h)*3.2,Math.hypot(this.x-c,this.z-h)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let u=e.map.rooms,f=u.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),p=this.homeRoom&&(Math.random()<.75||!f.length)?this.homeRoom:f.length?f[Math.floor(Math.random()*f.length)]:u[0];p&&this.goTo((p.x+1+Math.random()*Math.max(1,p.w-2))*2,(p.y+1+Math.random()*Math.max(1,p.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let u=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,u&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let u=n.x-this.x,f=n.z-this.z,p=Math.hypot(u,f);this.turnTo(Math.atan2(u,f),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,m=0;if(p>x?(g+=u/p,m+=f/p):p<4&&(g-=u/p,m-=f/p),g+=-f/p*this.strafe*.8,m+=u/p*this.strafe*.8,g||m){let v=this.x,y=this.z;Zo(e.map,this,g*1.9*t,m*1.9*t,Dg),this.walk+=Math.hypot(this.x-v,this.z-y)*3.2,r=!0}this.shoot(t,p);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,To.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let a=t>0?(this.x-this.px)/t:0,o=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),h=-Math.cos(n.yaw),d=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*h>-2.5);if(this.m.root.visible=d,d){let u=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:a,vz:o,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:u,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=bm,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let a=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?a*1.15:a+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let o=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*o*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let h=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,h,e)}};var je=null,Vs=null,ms=null,jh=null,Qh=null,Sr=null,Fg=.6;function Ug(i){Sr=i}function TM(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++)o=o*.6+(Math.random()*2-1)*.4,a[l]=o*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));a[c]+=(Math.random()-.5)*.9}}return s}function Cn(){if(je)return je;try{je=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=je.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,ms=je.createBiquadFilter(),ms.type="lowpass",ms.frequency.value=2e4,ms.Q.value=.5,Vs=je.createGain(),Vs.gain.value=Fg,Vs.connect(ms),ms.connect(i),i.connect(je.destination);let t=je.createConvolver();t.buffer=TM(je,1.7,3.2),jh=je.createGain(),jh.gain.value=.32,jh.connect(t),t.connect(Vs),Qh=je.createBuffer(1,je.sampleRate*1.2,je.sampleRate);let e=Qh.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return je}function Cd(){let i=Cn();i&&i.state==="suspended"&&i.resume()}function Og(){return Cn()}function Bg(){return Cn(),Qh}function Pd(i){Fg=i,Vs&&(Vs.gain.value=i)}function ei(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=je.createGain();r.gain.value=t;let a=je.createBiquadFilter();a.type="lowpass",a.frequency.value=n,r.connect(a);let o=je.createStereoPanner?je.createStereoPanner():null;if(o?(o.pan.value=Math.max(-1,Math.min(1,e)),a.connect(o),o.connect(Vs)):a.connect(Vs),s>0){let l=je.createGain();l.gain.value=s,a.connect(l),l.connect(jh)}return r}function ze(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:a=.8,gain:o=1,att:l=.001,rate:c=1}={}){let h=je.createBufferSource();h.buffer=Qh,h.playbackRate.value=c;let d=je.createBiquadFilter();d.type=n,d.frequency.setValueAtTime(s,t),r&&d.frequency.exponentialRampToValueAtTime(r,t+e),d.Q.value=a;let u=je.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(o,t+l),u.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(d),d.connect(u),u.connect(i),h.start(t,Math.random()*.8,e+.05)}function Wn(i,t,e,n,s,r,a="sine",o=.002){let l=je.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=je.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var t0=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},Ng={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function Id(i,t=0,e=0){let n=Cn();if(!n)return;e<18&&Sr&&Sr(e<3?.42:.65,.06,.35);let s=Ng[i]||Ng.pistol,r=n.currentTime+e/343,a=Math.min(1,e/50),o=.94+Math.random()*.12,l=ei(r,t0(e,t,{send:s.tail*(.5+a*.9)}));ze(l,r,.014,{type:"highpass",f:s.cf*o,q:.5,gain:s.crack*(1-a*.7)}),ze(l,r,s.bd,{f:s.bf*o,f2:s.bf*.45,q:.7,gain:s.bg}),Wn(l,r,s.td,s.tf*1.7*o,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&ze(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-a)})}var kg={magOut:i=>{ze(i.out,i.t,.05,{f:1900,q:3,gain:.35}),ze(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{ze(i.out,i.t,.03,{f:2800,q:5,gain:.35}),ze(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),Wn(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{Wn(i.out,i.t,.07,220,90,.35),ze(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{ze(i.out,i.t,.035,{f:3300,q:8,gain:.5}),Wn(i.out,i.t,.12,1850,1700,.06),ze(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{ze(i.out,i.t,.05,{f:1400,q:3,gain:.35}),Wn(i.out,i.t,.05,520,300,.2)},pumpBack:i=>ze(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{ze(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),ze(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>ze(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{ze(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),ze(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function pa(i){let t=Cn();!t||!kg[i]||kg[i]({out:ei(t.currentTime,{send:.08}),t:t.currentTime})}function zg(i,t=0,e=0){let n=Cn();if(!n||t>22)return;let s=n.currentTime,r=ei(s,t0(t,e,{send:.15}));if(i==="12g"){Wn(r,s,.06,420,260,.2),ze(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let a=.9+Math.random()*.25;for(let[o,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])Wn(r,s,c,o*a,0,l)}function Ld(i,t=0,e=0){let n=Cn();if(!n)return;let s=n.currentTime,r=ei(s,t0(t,e,{send:.2}));i==="flesh"?(ze(r,s,.09,{type:"lowpass",f:700,gain:.5}),Wn(r,s,.08,140,70,.35)):(ze(r,s,.07,{type:"lowpass",f:1600,gain:.35}),ze(r,s,.02,{f:2900,q:2,gain:.25}))}function Hg(i=0){let t=Cn();if(!t)return;let e=t.currentTime,n=ei(e,{pan:i,send:.1});ze(n,e,.012,{type:"highpass",f:3500,gain:.45}),ze(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function Gg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ei(e,{});Wn(n,e,.08,880,0,.12,"triangle"),Wn(n,e+.06,.14,1320,0,.12,"triangle"),i&&Wn(n,e,.25,2400,2300,.07)}function Vg(i=1){let t=Cn();if(!t)return;let e=t.currentTime;Sr&&Sr(.32,.12,.6),Wn(ei(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),ms.frequency.cancelScheduledValues(e),ms.frequency.setValueAtTime(700,e),ms.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function Dd(){let i=Cn();i&&ze(ei(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function Wg(){pa("cloth")}function Xg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ei(e,{});ze(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&Wn(n,e,.12,2600,0,.06)}function qg(){let i=Cn();if(!i)return;Sr&&Sr(.32,.12,.6);let t=i.currentTime,e=ei(t,{});ze(e,t,.18,{type:"lowpass",f:500,gain:.7}),Wn(e,t,.14,95,45,.6)}function Nd(i=0,t=0){let e=Cn();if(!e)return;let n=e.currentTime;ze(ei(n,t0(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function $g(){let i=Cn();i&&ze(ei(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function Yg(i){let t=Cn();if(!t)return;let e=t.currentTime;Wn(ei(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function kd(i=880,t=.08){let e=Cn();if(!e)return;let n=e.currentTime;Wn(ei(n,{}),n,t,i,0,.12,"square",.002)}var a0={};b1(a0,{duck:()=>l1,getNowPlaying:()=>FM,nextTrack:()=>kM,onUnlock:()=>Xd,renderOffline:()=>OM,setMuffled:()=>xs,setRaidTime:()=>Vd,setState:()=>ya,setTheme:()=>Wd,setVolume:()=>r0,start:()=>Jo,stop:()=>UM});var xa=i=>440*Math.pow(2,(i-69)/12),ga={hideout:{chords:.8,pad:.72,bass:.5,drums:.3,perc:.65,stab:.25,lead:.35},calm:{chords:.78,pad:.75,bass:.48,drums:.22,perc:.6,stab:.15,lead:0},alert:{chords:.72,pad:.8,bass:.78,drums:.62,perc:.78,stab:.55,lead:.35},combat:{chords:.7,pad:.88,bass:.98,drums:1,perc:.75,stab:.85,lead:.92},extract:{chords:.78,pad:.95,bass:1,drums:1,perc:.88,stab:.95,lead:1}};function i1(i){return i<4?"intro":i<8?"groove":i<14?"climax":"breathe"}var EM=[{name:"Pacific Slow Lane",bpm:94,swing:.019,chords:[[53,56,60,63,67],[53,56,62,67,70],[51,55,58,62,67],[48,52,55,58,63],[49,53,56,60,63],[48,51,55,58,62],[46,49,53,56,60],[48,52,55,58,63]],bass:[[29,0,0,41,0,0,29,0,0,0,36,0,29,0,34,0],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,36,39],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[25,0,0,37,0,0,25,0,0,0,32,0,25,0,29,32],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,39,43],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,31,29],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31]],lead:[[65,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[67,0,0,0,65,0,63,0,65,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,72,75,0,0,72,70,0,68,0],[67,0,0,0,63,0,65,0,0,0,0,0,0,0,0,0],[68,0,0,0,72,0,73,0,72,0,0,68,65,0,63,0],[67,0,0,70,72,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[63,0,0,67,70,0,0,72,70,0,67,0,65,0,0,0]]},{name:"Sunset Strip 1986",bpm:98,swing:.015,chords:[[48,51,55,58,62],[56,60,63,67,70],[51,55,58,62,67],[58,62,65,68,72],[53,56,60,63,67],[55,58,62,65,69],[56,60,63,67,70],[55,59,62,65,70]],bass:[[36,0,36,0,48,0,36,0,39,0,43,0,36,0,43,46],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,43],[27,0,27,0,39,0,27,0,31,0,34,0,27,0,34,39],[34,0,34,0,46,0,34,0,38,0,41,0,34,0,38,41],[29,0,29,0,41,0,29,0,32,0,36,0,29,0,36,39],[31,0,31,0,43,0,31,0,34,0,38,0,31,0,38,41],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,44],[31,0,31,0,43,0,31,0,35,0,38,0,31,0,34,35]],lead:[[67,0,0,70,72,0,0,74,72,0,70,0,67,0,63,0],[68,0,0,72,75,0,0,72,70,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,75,0,74,0,70,0,67,0],[65,0,0,70,72,0,70,0,67,0,0,0,0,0,0,0],[68,0,0,72,75,0,0,72,68,0,67,0,63,0,65,0],[67,0,0,70,74,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,72,0,75,0,79,0,75,0,72,0],[67,0,0,71,74,0,0,77,74,0,71,0,67,0,0,0]]},{name:"Rooftop Velvet Jazz",bpm:90,swing:.02,chords:[[55,58,62,65,69],[48,52,55,58,62],[53,57,60,64,67],[50,53,57,60,64],[51,55,58,62,67],[50,54,57,60,65],[55,58,62,65,69],[57,61,64,67,72]],bass:[[31,0,0,43,0,0,31,0,0,0,38,0,31,0,36,0],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[29,0,0,41,0,0,29,0,0,0,36,0,29,0,33,36],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,33],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,30],[31,0,0,43,0,0,31,0,0,0,38,0,31,0,34,38],[33,0,0,45,0,0,33,0,0,0,40,0,33,0,36,38]],lead:[[67,0,0,0,70,0,72,0,74,0,0,72,70,0,67,0],[69,0,0,0,67,0,65,0,67,0,0,0,0,0,0,0],[0,0,0,0,69,0,72,0,74,0,77,0,74,0,72,0],[69,0,0,0,65,0,67,0,69,0,0,0,0,0,0,0],[70,0,0,0,74,0,75,0,74,0,0,70,67,0,65,0],[69,0,0,72,74,0,0,72,69,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,72,0,74,0,70,0,67,0],[64,0,0,67,69,0,0,72,69,0,67,0,64,0,0,0]]}],AM=[{name:"Obsidian Vault",bpm:112,swing:0,chords:[[50,53,57,60,64],[46,53,57,60,65],[43,50,53,58,62],[45,52,55,61,64],[50,53,57,60,67],[48,55,58,62,65],[46,53,57,60,65],[45,52,57,61,64]],bass:[[38,38,38,38,38,38,50,38,38,38,38,38,45,38,48,38],[34,34,34,34,34,34,46,34,34,34,34,34,41,34,46,34],[31,31,31,31,31,31,43,31,31,31,31,31,38,31,41,31],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,45],[38,38,38,38,38,38,50,38,38,38,45,38,50,38,48,38],[36,36,36,36,36,36,48,36,36,36,43,36,48,36,46,36],[34,34,34,34,34,34,46,34,34,34,41,34,46,34,45,34],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,49,45]],arp:[[62,65,69,72,74,72,69,65,62,65,69,76,74,72,69,65],[58,62,65,69,74,69,65,62,58,62,65,72,70,69,65,62],[55,58,62,67,70,67,62,58,55,58,62,69,67,65,62,58],[57,61,64,67,73,69,67,64,57,61,64,71,69,67,64,61],[62,65,69,74,77,74,69,65,62,65,69,79,77,74,69,65],[60,63,67,70,74,70,67,63,60,63,67,75,74,70,67,63],[58,62,65,69,74,69,65,62,58,62,65,74,72,69,65,62],[57,61,64,69,73,69,64,61,57,61,64,76,73,69,64,61]]},{name:"Neural Cascade",bpm:116,swing:0,chords:[[45,48,52,55,59],[41,48,52,55,60],[43,47,50,55,59],[40,44,47,50,55],[45,48,52,55,62],[43,47,50,55,59],[41,48,52,55,60],[40,44,47,52,56]],bass:[[33,33,33,33,33,33,45,33,33,33,40,33,45,33,43,33],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,40,29],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,41,31],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,40],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,33],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,45,31],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,43,29],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,47]],arp:[[57,60,64,67,71,67,64,60,57,60,64,72,71,67,64,60],[53,57,60,64,69,64,60,57,53,57,60,67,65,64,60,57],[55,59,62,67,71,67,62,59,55,59,62,69,67,62,59,55],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56],[57,60,64,69,74,69,64,60,57,60,64,76,74,69,64,60],[55,59,62,67,71,67,62,59,55,59,62,74,71,67,62,59],[53,57,60,64,69,64,60,57,53,57,60,72,69,64,60,57],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56]]}],n0=i=>i==="matrix"?AM:EM,Ws=(i,t)=>{let e=n0(i);return e[t%e.length]};function RM(i,t=1.1){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),a=0;for(let o=0;o<e;o++)a=a*.65+(Math.random()*2-1)*.35,r[o]=a*Math.pow(1-o/e,3)*.55}return n}function s1(i){let t=i.createBuffer(1,i.sampleRate*1.2,i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}function CM(){let t=new Float32Array(256),e=Math.tanh(1.45);for(let n=0;n<256;n++){let s=n*2/255-1;t[n]=Math.tanh(s*1.45)/e}return t}function r1(i,t,e,n=.6){let s=i.createDynamicsCompressor();s.threshold.value=-15,s.knee.value=12,s.ratio.value=4,s.attack.value=.004,s.release.value=.22;let r=i.createWaveShaper();r.curve=CM(),r.oversample="none";let a=i.createBiquadFilter();a.type="peaking",a.frequency.value=2200,a.Q.value=.9,a.gain.value=-4;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=18e3,o.Q.value=.6;let l=i.createGain();l.gain.value=1;let c=i.createGain();c.gain.value=.27*n,c.connect(r),r.connect(l),l.connect(a),a.connect(o),o.connect(s),s.connect(i.destination);let h=i.createConvolver();h.buffer=RM(i,1.1);let d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=4e3;let u=i.createGain();u.gain.value=1,u.connect(h),h.connect(d),d.connect(l);let f=i.createDelay(1.5),p=i.createDelay(1.5),x=.75*60/e;f.delayTime.value=x,p.delayTime.value=x*.666;let g=i.createGain(),m=i.createGain();g.gain.value=.3,m.gain.value=.26;let v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=2e3;let y=i.createBiquadFilter();y.type="highpass",y.frequency.value=35;let _=i.createGain();_.gain.value=.24;let w=i.createGain();w.gain.value=1,w.connect(f),w.connect(p),f.connect(g),g.connect(v),v.connect(y),y.connect(p),p.connect(m),m.connect(f),f.connect(_),p.connect(_),_.connect(l);let M=()=>{let W=i.createGain();return W.gain.value=0,W.connect(c),W},b=M(),S=M(),R=M(),A=M(),L=M(),k=M(),F=M(),I=i.createBiquadFilter();I.type="lowpass",I.frequency.value=2300,I.Q.value=.5;let V=i.createGain();V.gain.value=1;let X=i.createGain();X.gain.value=.36,V.connect(I),I.connect(b),I.connect(X),X.connect(u);let q=i.createGain();q.gain.value=.48,S.connect(q),q.connect(u);let ht=i.createGain();ht.gain.value=.16,A.connect(ht),ht.connect(u);let Z=i.createGain();Z.gain.value=.22,k.connect(Z),Z.connect(u);let st=i.createGain();st.gain.value=.34,F.connect(st),st.connect(u);let C=i.createGain();return C.gain.value=.32,F.connect(C),C.connect(w),{ctx:i,noiseBuf:t,master:c,duckGain:l,muffle:o,reverbSend:u,delaySend:w,delayL:f,delayR:p,chordsIn:V,layers:{chords:b,pad:S,bass:R,drums:A,perc:L,stab:k,lead:F},prevLeadFreq:0}}function Xn(i,...t){i.onended=()=>{for(let e of t)try{e.disconnect()}catch{}}}function Ud(i,t,e,n){let s=i.ctx,r=i.chordsIn;e.forEach((a,o)=>{let l=t+o*.016,c=xa(a),h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(c,l);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(c*3,l);let u=s.createGain();u.gain.setValueAtTime(c*1.35,l),u.gain.exponentialRampToValueAtTime(c*.04,l+.14),d.connect(u),u.connect(h.frequency);let f=s.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.105/Math.sqrt(e.length),l+.014),f.gain.exponentialRampToValueAtTime(.032/Math.sqrt(e.length),l+n*.45),f.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(f),f.connect(r),Xn(h,h,d,u,f),h.start(l),d.start(l),h.stop(l+n+.04),d.stop(l+n+.04)})}function Zg(i,t,e,n,s=1){let r=i.ctx,a=r.createBiquadFilter();a.type="lowpass",a.Q.value=.7,a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(980*s,t+n*.35),a.frequency.exponentialRampToValueAtTime(520,t+n),a.connect(i.layers.pad);let o=e.slice(0,4);o.forEach((l,c)=>{let h=xa(l),d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(h,t),d.detune.value=c%2===0?-7:7;let u=r.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h*.5,t);let f=r.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.038,t+Math.min(.45,n*.25)),f.gain.exponentialRampToValueAtTime(.026,t+n*.75),f.gain.exponentialRampToValueAtTime(1e-4,t+n);let p=r.createGain();p.gain.value=.45,d.connect(f),u.connect(p),p.connect(f),f.connect(a),c===o.length-1?Xn(d,d,u,p,f,a):Xn(d,d,u,p,f),d.start(t),u.start(t),d.stop(t+n+.06),u.stop(t+n+.06)})}function PM(i,t,e){let n=i.ctx,s=n.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(1650,t),s.frequency.exponentialRampToValueAtTime(520,t+.085);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.09,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.11),s.connect(r),r.connect(i.layers.stab);let a=e.slice(1,4);a.forEach((o,l)=>{let c=n.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(xa(o+12),t),c.connect(s),l===a.length-1?Xn(c,c,s,r):Xn(c,c),c.start(t),c.stop(t+.13)})}function Od(i,t,e,n,s=!1){let r=i.ctx,a=xa(e),o=r.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(a,t);let l=r.createOscillator();l.type="sine",l.frequency.setValueAtTime(a,t);let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=s?1.2:2.5,c.frequency.setValueAtTime(130,t),c.frequency.exponentialRampToValueAtTime(s?380:880,t+.025),c.frequency.exponentialRampToValueAtTime(190,t+Math.min(n,.28));let h=r.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s?.22:.28,t+.01),h.gain.exponentialRampToValueAtTime(.16,t+n*.5),h.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(c),c.connect(h),l.connect(h),h.connect(i.layers.bass),Xn(o,o,l,c,h),o.start(t),l.start(t),o.stop(t+n+.03),l.stop(t+n+.03)}function IM(i,t,e,n){let s=i.ctx,r=xa(e),a=i.prevLeadFreq||r;i.prevLeadFreq=r;let o=s.createOscillator();o.type="triangle";let l=s.createOscillator();l.type="sine",o.frequency.setValueAtTime(a,t),o.frequency.exponentialRampToValueAtTime(r,t+.075),l.frequency.setValueAtTime(a,t),l.frequency.exponentialRampToValueAtTime(r,t+.075);let c=s.createOscillator();c.frequency.value=5.2;let h=s.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(2.6,t+.16),c.connect(h),h.connect(o.frequency),h.connect(l.frequency);let d=s.createGain();d.gain.value=.65;let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=1950;let f=s.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.15,t+.035),f.gain.exponentialRampToValueAtTime(.1,t+n*.65),f.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(u),l.connect(d),d.connect(u),u.connect(f),f.connect(i.layers.lead),Xn(o,o,l,c,h,d,u,f),o.start(t),l.start(t),c.start(t),o.stop(t+n+.05),l.stop(t+n+.05),c.stop(t+n+.05)}function Bd(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(125,t),s.frequency.exponentialRampToValueAtTime(44,t+.07);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.45*e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.28),s.connect(r),r.connect(i.layers.drums),Xn(s,s,r),s.start(t),s.stop(t+.3)}function Kg(i,t,e=1){let n=i.ctx,s=i.layers.drums,r=n.createOscillator();r.type="triangle",r.frequency.setValueAtTime(195,t),r.frequency.exponentialRampToValueAtTime(110,t+.07);let a=n.createGain();a.gain.setValueAtTime(.18*e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(a),a.connect(s),Xn(r,r,a),r.start(t),r.stop(t+.13);let o=n.createBufferSource();o.buffer=i.noiseBuf;let l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1850,l.Q.value=.85;let c=n.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.24*e,t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+.14),o.connect(l),l.connect(c),c.connect(s),Xn(o,o,l,c),o.start(t,Math.random()*.4,.16)}function Jg(i,t,e=!1,n=1){let s=i.ctx,r=s.createBufferSource();r.buffer=i.noiseBuf;let a=s.createBiquadFilter();a.type="highpass",a.frequency.value=7800;let o=e?.18:.042,l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime((e?.075:.058)*n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+o),r.connect(a),a.connect(l),l.connect(i.layers.perc),Xn(r,r,a,l),r.start(t,Math.random()*.5,o+.02)}function jg(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(840,t),s.frequency.exponentialRampToValueAtTime(410,t+.025);let r=n.createGain();r.gain.setValueAtTime(.1*e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.045);let a=n.createGain();a.gain.value=.22,s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),Xn(s,s,r,a),s.start(t),s.stop(t+.06)}function Qg(i,t,e,n=.85){let s=i.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*1.35,t),r.frequency.exponentialRampToValueAtTime(e,t+.12);let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.28*n,t+.005),a.gain.exponentialRampToValueAtTime(1e-4,t+.2),r.connect(a),a.connect(i.layers.drums),Xn(r,r,a),r.start(t),r.stop(t+.22)}function t1(i,t){let e=i.ctx,n=e.createBufferSource();n.buffer=i.noiseBuf;let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=5200;let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.11,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.95);let a=e.createGain();a.gain.value=.45,n.connect(s),s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),Xn(n,n,s,r,a),n.start(t,Math.random()*.2,1)}function e1(i,t,e){let n=i.ctx,s=n.createBufferSource();s.buffer=i.noiseBuf;let r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(350,t),r.frequency.exponentialRampToValueAtTime(3600,t+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.08,t+e*.9),a.gain.exponentialRampToValueAtTime(1e-4,t+e+.04),s.connect(r),r.connect(a),a.connect(i.layers.perc),Xn(s,s,r,a),s.start(t,Math.random()*.2,e+.08)}function LM(i,t,e,n){let s=i.ctx,r=xa(e),a=s.createOscillator();a.type="triangle",a.frequency.setValueAtTime(r,t);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(850,t+n);let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.1,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o),o.connect(l),l.connect(i.layers.lead),Xn(a,a,o,l),a.start(t),a.stop(t+n+.03)}function a1(i,t,e,n,s,r,a=0){let o=_=>r[_]>=.02||i.layers[_].gain.value>=.02,l=n>>4&15,c=l&7,h=n&15,d=i1(l),u=60/e.bpm/4,f=d==="climax"||r.lead>=.6,p=d==="groove"||f||r.drums>=.5||a>=25,x=l===7||l===15;if(t==="matrix"){h===0&&o("pad")&&Zg(i,s,e.chords[c],u*16.5,f?1.15:.8);let _=e.bass[c][h];_&&o("bass")&&(d!=="breathe"||h%4===0)&&Od(i,s,_,u*.85,d==="intro");let w=e.arp[c][h];w&&o("lead")&&p&&(h%2===0||h===7||h===15)&&LM(i,s,w,u*1.4),o("drums")&&d!=="breathe"&&(x&&h>=8?h%2===0&&Qg(i,s,150-(h-8)*9,.85):((h===0||h===6||h===8||h===14)&&Bd(i,s,h===0?1:.8),(h===4||h===12)&&Kg(i,s,.9))),x&&h===8&&o("perc")&&e1(i,s,u*8),l===8&&h===0&&o("perc")&&t1(i,s),h%2===0&&o("perc")&&Jg(i,s,h===10,h%4===0?.9:.55);return}let g=h%2===1?e.swing:0,m=s+g;h===0&&o("pad")&&Zg(i,m,e.chords[c],u*16.5,f?1.15:.82),o("chords")&&(h===0?Ud(i,m,e.chords[c],u*6.2):h===6&&d!=="breathe"?Ud(i,m,e.chords[c],u*5.6):h===12&&(p||d==="intro")&&Ud(i,m,e.chords[c],u*3.8)),o("stab")&&p&&d!=="breathe"&&!x&&(h===6||h===14)&&PM(i,m,e.chords[c]);let v=e.bass[c][h];v&&o("bass")&&(d==="intro"||d==="breathe"?(h===0||h===10)&&Od(i,m,v,u*4.5,!0):Od(i,m,v,u*(h===0||h===6?2.2:1.4),!1));let y=e.lead[c][h];y&&o("lead")&&f&&d!=="breathe"&&IM(i,m,y,u*(h===0||h===8?3.2:1.9)),o("drums")&&d!=="breathe"&&(x&&h>=8?(h===8||h===10||h===12||h===14||h===15)&&Qg(i,m,155-(h-8)*10,.85):p?((h===0||h===3||h===10)&&Bd(i,m,h===0?1:.78),(h===4||h===12)&&Kg(i,m,.92)):(h===0||h===10)&&Bd(i,m,.65)),o("perc")&&(l===8&&h===0&&t1(i,m),x&&h===8&&e1(i,m,u*8),h===4||h===12?jg(i,m,p?.75:.55):(h===7||h===15)&&p&&jg(i,m,.42),h%2===0&&d!=="breathe"&&Jg(i,m,h===14&&f,h%4===0?.9:.52))}var ce=null,Ji=null,En="solstice",gs="hideout",ni=0,zd=0,n1=!1,ma=null,ji=0,Qi=0,Hd=.6,e0=!1,Ko=!1;function DM(){if(ce)if(document.hidden)Ji&&(clearInterval(Ji),Ji=null),ma&&clearTimeout(ma),ce.master.gain.setTargetAtTime(1e-4,ce.ctx.currentTime,.05),ma=setTimeout(()=>{document.hidden&&ce&&ce.ctx.state==="running"&&ce.ctx.suspend&&ce.ctx.suspend().catch(()=>{})},120);else{if(ma&&(clearTimeout(ma),ma=null),!Ko)return;let i=()=>{!ce||!Ko||document.hidden||(s0(ce),ji=ce.ctx.currentTime+.08,Ji||(Ji=setInterval(o1,50)))};ce.ctx.state==="suspended"&&ce.ctx.resume?ce.ctx.resume().then(i).catch(()=>{}):i()}}function i0(i,t){let e=45/t.bpm;i.delayL.delayTime.value=e,i.delayR.delayTime.value=e*.666}function Gd(i,t,e=!1){let n=ga[t]||ga.calm,s=i.ctx.currentTime;for(let r of Object.keys(i.layers)){let a=i.layers[r].gain;e?a.setValueAtTime(n[r],s):a.setTargetAtTime(n[r],s,.65)}}function s0(i){let t=i.ctx.currentTime;i.muffle.frequency.setTargetAtTime(e0?680:18e3,t,.08),i.master.gain.setTargetAtTime(.27*Hd*(e0?.62:1),t,.08)}function NM(){let i=Og();return i?((!ce||ce.ctx!==i)&&(ce=r1(i,Bg()||s1(i),Ws(En,ni).bpm,Hd),Gd(ce,gs,!0),s0(ce)),ce):null}function o1(){if(!ce||ce.ctx.state!=="running")return;let i=ce.ctx.currentTime;ji<i-.05&&(ji=i+.05);let t=ga[gs]||ga.calm;for(;ji<i+.32;){let e=Ws(En,ni),n=60/e.bpm/4;a1(ce,En,e,Qi,ji,t,zd),ji+=n,Qi=Qi+1&255,Qi===0&&(ni=(ni+1)%n0(En).length,ce.prevLeadFreq=0,i0(ce,Ws(En,ni)))}}function l1(i=.45,t=.08,e=.38){if(!ce||ce.ctx.state!=="running")return;let n=ce.ctx.currentTime,s=ce.duckGain.gain;s.cancelScheduledValues(n),s.setTargetAtTime(i,n,.015),s.setTargetAtTime(1,n+t,e*.35)}function Vd(i){zd=i||0}function Jo(i=En,t=gs){let e=i!==En;En=i,gs=t,Ko=!0,zd=0,e&&(ni=0,Qi=0),Ug(l1),!n1&&typeof document<"u"&&(n1=!0,document.addEventListener("visibilitychange",DM));let n=NM();n&&(i0(n,Ws(En,ni)),Gd(n,gs,!1),!(typeof document<"u"&&document.hidden)&&(Ji?e&&(n.prevLeadFreq=0,ji=n.ctx.currentTime+.05):(ji=n.ctx.currentTime+.05,Qi=0,Ji=setInterval(o1,50))))}function Wd(i){i!==En&&(En=i,ni=0,Qi=0,ce&&(i0(ce,Ws(En,ni)),ce.prevLeadFreq=0,ji=ce.ctx.currentTime+.05))}function kM(){ni=(ni+1)%n0(En).length,Qi=0,ce&&(i0(ce,Ws(En,ni)),ce.prevLeadFreq=0,ji=ce.ctx.currentTime+.05)}function FM(){return{theme:En,state:gs,trackIdx:ni,track:Ws(En,ni).name,total:n0(En).length,bar:Qi>>4&15,section:i1(Qi>>4&15)}}function ya(i){i!==gs&&(gs=i,ce&&Gd(ce,i,!1))}function xs(i){!!i!==e0&&(e0=!!i,ce&&s0(ce))}function r0(i){Hd=i,ce&&s0(ce)}function UM(){Ko=!1,Ji&&(clearInterval(Ji),Ji=null),ce&&ce.master.gain.setTargetAtTime(1e-4,ce.ctx.currentTime,.15)}function Xd(){Ko&&Jo(En,gs)}async function OM(i="solstice",t=["combat"],e=8,n=0,s=4){let r=Ws(i,n),a=60/r.bpm/4,l=t.length*e*16*a+.8,c=44100,h=new OfflineAudioContext(2,Math.ceil(l*c),c),d=r1(h,s1(h),r.bpm,.85),u=(s&15)*16,f=.05;for(let p=0;p<t.length;p++){let x=ga[t[p]]||ga.combat;for(let g of Object.keys(d.layers))p===0?d.layers[g].gain.setValueAtTime(x[g],0):d.layers[g].gain.setTargetAtTime(x[g],f,.45);for(let g=0;g<e;g++)for(let m=0;m<16;m++)a1(d,i,r,u&255,f,x,30),f+=a,u++}return h.startRendering()}var c1=1.62,BM=1.08,zM=.34,o0=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=ks[e]||ks.solstice;this.seed=Math.random()*1e9|0,this.map=ph(this.seed,e),this.objs=Nh(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(qo(t.settings).lights),this.camera=new en(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new Gh(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new Yo(this.scene,360,!1),this.glow=new Yo(this.scene,220,!0),this.decals=new Xh(this.scene),this.shells=new qh(this.scene,this.map,(l,c)=>{let h=this.rel(c.x,c.z);zg(l,h.dist,h.pan)}),this.mLight=new or(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:c1},this.timeLeft=wm,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.firstSlot(),this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.combatHoldT=0,this.musicState="calm",this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:Eo[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),a=n.enemies||11;for(let l=0;l<a&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],h=oa(this.map,(c.x+.5)*2,(c.y+.5)*2),d=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";h&&(h.type==="vault"||h.type==="security"||h.type==="suite"||h.type==="dome"||h.type==="server")&&Math.random()<.72&&(d="elite"),this.enemies.push(new Jh(this,d,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let o=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${o}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=kh(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Lt[t.key].name}grids(){return Bi(this.lo)}firstSlot(){return["primary","primary2","sidearm"].find(t=>this.lo[t])||"sidearm"}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:Us(t),slot:this.active}:null}reserve(){let t=this.curWeapon();if(!t)return 0;let e=t.item.ammoNext||Zu(this.grids(),t.item);return e?Co(this.grids(),e):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=us(e);return t}zoneName(){let t=oa(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let a=Math.hypot(r.x-t,r.z-e);a>=n||(Lo(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&a<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Lt[t.item.key].weapon:null,t?t.item.mods:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&pa("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.firstSlot()),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),Dd())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let a=this.recAcc*Math.min(1,t*_m);this.recAcc-=a,n.pitch-=a}for(let a of this.enemies)a.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t),Vd(this.elapsed),this.combatHoldT>0&&(this.combatHoldT=Math.max(0,this.combatHoldT-t));let r="calm";this.extractT>0?r="extract":this.elapsed-this.lastShot<4.5||this.combatHoldT>0||this.enemies.some(a=>!a.dead&&a.state==="engage")?r="combat":this.enemies.some(a=>!a.dead&&(a.state==="investigate"||a.aware>.2))&&(r="alert"),r!==this.musicState&&(this.musicState=r,ya(r))}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=Te.dx*n,e.pitch-=Te.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),Te.dy>0&&(this.recAcc=Math.max(0,this.recAcc-Te.dy*n)),this.mdx=Te.dx,this.mdy=Te.dy,(Bn.has("KeyC")||Bn.has("ControlLeft"))&&(e.crouch=!e.crouch),Bn.has("Digit1")&&this.switchTo("primary"),Bn.has("Digit2")&&this.switchTo("primary2"),Bn.has("Digit3")&&this.switchTo("sidearm"),Bn.has("KeyR")&&this.startReload(),Bn.has("KeyT")&&this.cycleAmmo(),Bn.has("Digit4")&&this.startHeal();let s=0,r=0;ui.has("KeyW")&&(r-=1),ui.has("KeyS")&&(r+=1),ui.has("KeyA")&&(s-=1),ui.has("KeyD")&&(s+=1);let a=Math.hypot(s,r);e.moving=a>0;let l=(ui.has("ShiftLeft")||ui.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),a){s/=a,r/=a;let d=Math.sin(e.yaw),u=Math.cos(e.yaw),f=s*u+r*d,p=-s*d+r*u;Zo(this.map,e,f*c*t,p*c*t,zM);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(Nd(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?BM:c1)-e.eye)*Math.min(1,t*10),this.ads=Te.right&&!e.sprinting&&this.reloadT<=0;let h=this.curWeapon();h&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(h.W.auto?Te.down:Te.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),h.item.mag>0?this.fire(h):Te.pressed&&(Dd(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Bn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}cycleAmmo(){let t=this.curWeapon();if(!t||this.reloadT>0)return;let e=hh(t.W.caliber).filter(a=>Co(this.grids(),a)>0),n=t.item.ammoNext||t.item.ammo,s=e.filter(a=>a!==n);if(!s.length){this.hud.banner("<b>\u6CA1\u6709\u5176\u4ED6\u5F39\u79CD</b>","warn",1.2);return}let r=e[(e.indexOf(n)+1)%e.length]||s[0];t.item.ammoNext=r===t.item.ammo?null:r,this.hud.banner(`<span>\u5207\u6362\u5F39\u79CD</span><b>${Lt[r].name}</b>`,"",1.2),this.startReload(!0)}startReload(t=!1){let e=this.curWeapon();if(!(!e||this.reloadT>0)&&!(e.item.mag>=e.W.mag&&!(t&&e.item.ammoNext))){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=e.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?e.W.reloadEmpty:e.W.reload,this.relPrev=0,Wg()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,a)=>{n<r&&e>=r&&pa(a)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=this.grids(),n=t.item.ammoNext||Zu(e,t.item);if(t.item.ammoNext=null,!n)return;if(n!==t.item.ammo){if(t.item.mag>0){let r=$e(t.item.ammo);r.qty=t.item.mag,e.some(a=>pe(a,r))||this.dropItem(r)}t.item.mag=0,t.item.ammo=n}let s=Am(e,n,t.W.mag-t.item.mag);t.item.mag+=s,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,Id(n.sound,0,n.noise<.7?16:0),this.noise(e.x,e.z,30*n.noise,n.noise>=.7),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=vm,a=r.v.length,o=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<a?r.v[s]:r.v[a-1])*(.93+Math.random()*.14),l=s<a?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=o,e.yaw-=o*l,this.recAcc+=o*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let h=new D;c.getWorldPosition(h);let d=this.spreadNow(),u=null;for(let f=0;f<n.pellets;f++){let p=new D((Math.random()-.5)*2*d,(Math.random()-.5)*2*d,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(h,p,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),m=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z,n.pen);this.dmgDealt+=m.dmg,this.hits++,(f===0||Math.random()<.3)&&(Xg(x.head),Ld("flesh")),this.blood(x.point,p,x.head),x.enemy.stagger=x.head?To.head:To.body,m.killed?(u="kill",this.onKill(x.enemy,x.head,t)):u!=="kill"&&(u=x.head?"head":"body")}else this.impactFx(x.point,x.normal,f===0||Math.random()<.35);f===0&&this.tracer(h.clone().add(new D(0,-.06,0)),x.point,16767392)}u&&this.hud.hitmark(u)}barrierDistance(t,e,n){let s=n;for(let r of this.map.barriers){let a=$h(t.x,t.y,t.z,e.x,e.y,e.z,r.x0,0,r.z0,r.x1,r.y1,r.z1);a>=0&&a<s&&(s=a)}return s}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);if(r>1e-4&&(s=Math.min(s,Qu(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0)s=Math.min(s,t.y/-e.y);else if(e.y>0){let h=this.map.rooms[0],d=(3.4-t.y)/e.y;if(oa(this.map,t.x+e.x*d,t.z+e.z*d)===h){let u=(f,p,x,g)=>Math.abs(p)<1e-8?1/0:((x+(p>0?g:0))*2-f)/p;s=Math.min(s,(h.ceiling-t.y)/e.y,u(t.x,e.x,h.x,h.w),u(t.z,e.z,h.y,h.h))}else s=Math.min(s,d)}s=this.barrierDistance(t,e,s);let a=null,o=!1;for(let h of this.enemies){if(h.dead)continue;let d=.3*h.m.ck,u=$h(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.3,0,h.z-.3,h.x+.3,1.58-d,h.z+.3),f=$h(t.x,t.y,t.z,e.x,e.y,e.z,h.x-.17,1.58-d,h.z-.17,h.x+.17,1.98-d,h.z+.17);f>=0&&f<s&&(s=f,a=h,o=!0),u>=0&&u<s&&(s=u,a=h,o=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new D(0,1,0);else if(l.y>3.4-.02)c=new D(0,-1,0);else{let h=l.x/2-Math.round(l.x/2),d=l.z/2-Math.round(l.z/2);c=Math.abs(h)<Math.abs(d)?new D(-Math.sign(e.x),0,0):new D(0,0,-Math.sign(e.z))}return{t:s,enemy:a,head:o,point:l,normal:c}}onKill(t,e,n){Gg(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Lt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;Id(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let a=new D(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),o=new D(s.x,s.eye-.3,s.z);e||(o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.4)*1.2,o.z+=(Math.random()-.5)*2.4);let l=o.clone().sub(a),c=l.length(),h=this.barrierDistance(a,l.normalize(),c);if(h<c&&(e=!1,o.copy(a).addScaledVector(l,h)),this.tracer(a,o,16746581),this.flashAt(a,.5),!e&&n>4&&Math.random()<.55&&Hg(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let d=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),u=Math.random()<Mi.headChance;u&&(d*=1.8),d=fh(u?this.lo.helmet:this.lo.armor,d,t.T.pen||1),s.hp-=d,qg(),this.cancelHeal(),this.combatHoldT=5,this.shake=Math.min(1.2,this.shake+d/30),d>28&&Vg(Math.min(1,d/50)),this.hud.damageFrom(t.x,t.z,d),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&Nd(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let o=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-o+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&Lo(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let a of this.interactables()){let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>2.5)continue;let h=Math.abs((Math.atan2(o,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(h>.95&&c>1.2)continue;let d=c+h*1.5;d<s&&(s=d,n=a.c)}if(this.focus=n,n&&!e.dead){let a=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${a} <b>${n.name}</b>`),t&&Bn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Bn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=Lm(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,$g(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(a=>a.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:Eo[e.kind].search)*(.55+Lt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,Yg(Lt[n.item.key].rarity),Lt[n.item.key].rarity>=3&&this.hud.banner(`<span>${hs[Lt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${hs[Lt[n.item.key].rarity].color}">${Lt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:Oi(8,6),opened:!0};let s=new jt(new un(.5,.2,.4),new ro({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return pe(n.grid,t)||(n.grid.w+=2,pe(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Lt[s.item.key];if(r.type!=="med")continue;let a=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||a>e.s)&&(e={s:a,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Lt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Lt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Lt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),di(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),kd(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let a=Math.ceil(s-this.extractT);a!==r&&kd(a<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let a=new jt(new un(.018,.018,Math.min(r,6)),new Fe({color:n,transparent:!0,opacity:.9,blending:ci,depthWrite:!1}));a.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),a.lookAt(e),a.position.copy(t.clone().lerp(e,.55)),this.scene.add(a),this.effects.push({m:a,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new D),r=new D(0,0,-1).applyQuaternion(n),a=new D(1,0,0).applyQuaternion(n),o=new D(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,h=s.clone().addScaledVector(r,c).addScaledVector(a,.1*l).addScaledVector(o,-.07-.04*l);this.flashAt(h,1);let d=t.pellets>1?6:3;for(let f=0;f<d;f++)this.puffs.emit(h,r.clone().multiplyScalar(.4+Math.random()*.9).add(new D((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let u=()=>{let f=s.clone().addScaledVector(r,.3).addScaledVector(a,.08+.05*l).addScaledVector(o,-.06),p=a.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(o,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,f,p)};t.caliber==="12g"?(this.later(.12,()=>pa("pumpBack")),this.later(.2,u),this.later(.33,()=>pa("pumpFwd"))):u()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new D(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);Ld("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new D(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){ng(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,h=this.elapsed*38;n.rotation.x+=Math.sin(h)*c,n.rotation.y+=Math.sin(h*1.3+1)*c,n.rotation.z=Math.sin(h*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),a=r?r.W.zoom:1,o=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(a-1)*o);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var HM=new ki(-1,1,1,-1,0,1),qd=class extends Xe{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},GM=new qd,l0=class{constructor(t){this._mesh=new jt(GM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,HM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var va={bloom:.48,threshold:.78,warm:.55,vignette:.38},VM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$d=`
vec3 safeRGB(vec3 x) {
  return vec3(
    (x.r >= 0.0 && x.r <= 65000.0) ? min(x.r, 16.0) : 0.0,
    (x.g >= 0.0 && x.g <= 65000.0) ? min(x.g, 16.0) : 0.0,
    (x.b >= 0.0 && x.b <= 65000.0) ? min(x.b, 16.0) : 0.0
  );
}`,WM=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
${$d}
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
}`,XM=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
${$d}
void main() {
  vec3 c = safeRGB(texture2D(tSrc, vUv).rgb) * 0.227027;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 1.384615).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 1.384615).rgb)) * 0.316216;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 3.230769).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 3.230769).rgb)) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,qM=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${$d}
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
}`,$M=`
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
}`,YM=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,jo=(i,t)=>new dn({vertexShader:VM,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),c0=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),a=Math.max(1,s*.25|0);this.sceneRT=new Ke(n,s,{type:on,samples:0}),this.sceneRT.depthTexture=new Ni(n,s),this.aoRT=new Ke(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=jo($M,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new ee},uRes:{value:new xt(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=jo(YM,{tAO:{value:this.aoRT.texture},uT:{value:new xt(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:gc,blendSrc:xc,blendDst:yc}),this.bloomA=new Ke(r,a,{type:on,depthBuffer:!1}),this.bloomB=new Ke(r,a,{type:on,depthBuffer:!1}),this.brightMat=jo(WM,{tSrc:{value:null},uTexel:{value:new xt(1/n,1/s)},uThresh:{value:va.threshold}}),this.blurMat=jo(XM,{tSrc:{value:null},uDir:{value:new xt}}),this.finalMat=jo(qM,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:va.bloom},uWarm:{value:va.warm},uVig:{value:va.vignette},uSh:{value:new D(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new D},uHi:{value:new D(1.08,1,.86)}}),this.quad=new l0(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=.74):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=va.threshold)}setQuality(t){let e=t.ssao?0:t.samples;this.sceneRT.samples!==e&&(this.sceneRT.samples=e,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?va.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),a=Math.max(1,s*.25|0),o=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(a,o),this.bloomB.setSize(a,o),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let a=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=a}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var Zd=document.getElementById("c"),qn=new oh({canvas:Zd,antialias:!0,powerPreference:"high-performance"});qn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));qn.toneMapping=fo;qn.toneMappingExposure=1.05;qn.outputColorSpace=tn;qn.shadowMap.enabled=!0;qn.shadowMap.type=mc;qn.shadowMap.autoUpdate=!1;gg(qn);var ba=new c0(qn),d1="gh-extract-settings",Ri={sens:1,vol:.6};try{Object.assign(Ri,JSON.parse(localStorage.getItem(d1)||"{}"))}catch{}var Ot={renderer:qn,post:ba,settings:Ri,profile:km(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){el(),Ot.raid&&Ot.raid.setLights(qo(Ri).lights)},saveSettings(){Pd(Ri.vol),r0(Ri.vol);try{localStorage.setItem(d1,JSON.stringify(Ri))}catch{}}};Pd(Ri.vol);r0(Ri.vol);Ot.hud=new zh(document.getElementById("hud"));Ot.screens=new Hh(Ot);xm(Zd);function f1(){let i=ph(20261213),t=Nh(i,qn);kh(t.scene,t.anchors,4).update(92/2,92/2);let e=new en(55,innerWidth/innerHeight,.1,200);Ot.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},el()}function el(){let i=qo(Ri);qn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),ba.setQuality(i),qn.setSize(innerWidth,innerHeight,!1),ba.setSize(innerWidth,innerHeight);let t=qn.getPixelRatio();for(let e of[Ot.raid?.objs.refl,Ot.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[Ot.raid?.camera,Ot.raid?.vmCam,Ot.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",el);var _a=document.getElementById("loading");Ot.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Ot.menu||f1(),Ot.screens.tab=Ot.screens.tab||"stash",Ot.screens.show("hideout"),Wd(Ot.selectedMap||"solstice"),ya("hideout"),xs(!1)};Ot.startRaid=()=>{Cd(),Jo(Ot.selectedMap,"calm"),xs(!1),zi(Ot.profile),Ot.screens.hide(),_a.classList.remove("hidden"),_a.style.opacity=1,document.getElementById("ltxt").textContent=Ot.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{ba.setTheme(Ot.selectedMap),Ot.raid=new o0(Ot,Ot.selectedMap),el(),_a.style.opacity=0,setTimeout(()=>_a.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Ot.screens.mode=null,qu(),tl=0},60)};Ot.openLoot=i=>{!Ot.raid||Ot.raid.ended||(Ot.raid.loot=i,Ot.screens.show("loot",i),xs(!0),$u())};Ot.closeLoot=()=>{Ot.raid&&(Ot.raid.closeLoot(),Ot.screens.hide(),xs(!1),Kd())};Ot.refreshLoot=()=>{Ot.screens.mode==="loot"&&Ot.screens.refresh()};Ot.lootProgress=i=>{Ot.screens.mode==="loot"&&Ot.screens.lootProgress(i)};Ot.resume=()=>{Ot.screens.hide(),xs(!1),Kd()};var wr=document.createElement("div");wr.id="click-hint";wr.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";wr.className="hidden";document.body.appendChild(wr);var nl=!1;function Kd(){tl=-.6,qu().then(i=>{!i&&Ot.raid&&!Ot.screens.mode&&(nl=!0,wr.classList.remove("hidden"))})}Zd.addEventListener("mousedown",()=>{nl&&Ot.raid&&!Ot.screens.mode&&Kd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(nl=!1,wr.classList.add("hidden"))});Ot.endRaid=i=>{nl=!1,wr.classList.add("hidden");let t=Ot.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[...Bi(e),e.secure];i.items=[];for(let r of s)for(let a of r.items)a.item.key&&!a.item.hidden&&i.items.push(a.item.key);if(i.items.sort((r,a)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,Tn(e.backpack),e.secure].filter(Boolean))for(let a of[...r.items])Lt[a.item.key].type==="loot"&&(delete a.item.hidden,pe(t.stash,a.item)&&(di(r,a.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=aa.map(a=>e[a]).filter(Boolean).reduce((a,o)=>a+Si(o),0)+Bi(e).reduce((a,o)=>a+us(o),0),i.saved=us(e.secure),i.items=e.secure.items.map(a=>a.item.key);let r=e.secure;t.loadout=Ju(),t.loadout.secure=r}for(let r of[...Bi(t.loadout),t.loadout.secure])for(let a of r.items)delete a.item.hidden;zi(t),$u(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Ot.screens.show("result",i),ya("hideout"),xs(i.result!=="extract"),Ot.raid&&(Ot.raid.dispose(),Ot.raid=null)},i.result==="dead"?1400:300)};gm(i=>{Ot.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Ot.closeLoot())});var h0=performance.now(),tl=0,h1=!1,Jd=document.createElement("div");Jd.id="fps";document.body.appendChild(Jd);var Yd=0,u0=0,d0=0;function p1(i){requestAnimationFrame(p1);let t=Math.min(.05,(i-h0)/1e3);Yd++,u0+=i-h0,d0=Math.max(d0,i-h0),h0=i,u0>500&&(Jd.textContent=Ri.fps?`${Math.round(Yd*1e3/u0)} FPS \xB7 \u6700\u6162 ${d0.toFixed(0)} ms`:"",Yd=u0=d0=0);let e=Ot.raid;if(e&&!e.ended){let n=Ot.screens.mode;!Te.locked&&!n&&!nl?(tl+=t,tl>.3&&Ot.screens.show("pause")):Te.locked&&(tl=0);let s=Ot.screens.mode==="pause"||!Te.locked&&!Ot.screens.mode,r=s||Ot.screens.mode==="loot";r!==h1&&(h1=r,xs(r)),s||e.update(t,Te.locked&&!Ot.screens.mode),ba.render(e,Ri.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),ba.render(e,Ri.post!==!1);else if(Ot.menu){let n=Ot.menu;n.t+=t*.04;let s=92/2,r=92/2,a=92*.18;n.cam.position.set(s+Math.cos(n.t)*a,2.2,r+Math.sin(n.t)*a),n.cam.lookAt(s+Math.cos(n.t+1.2)*a*1.6,1.6,r+Math.sin(n.t+1.2)*a*1.6),n.cam.updateMatrixWorld(),n.refl.render(qn,n.scene,n.cam),qn.render(n.scene,n.cam)}ym()}var u1=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=u1[Math.floor(Math.random()*u1.length)];var Qo=0,ZM=document.querySelector("#lbar b"),KM=document.getElementById("lpct"),JM=setInterval(()=>{Qo=Math.min(100,Qo+9+Math.random()*14),ZM.style.transform=`scaleX(${Qo/100})`,KM.textContent=Math.round(Qo)+"%",Qo>=100&&(clearInterval(JM),jM())},70);function jM(){el(),f1(),_a.style.opacity=0,setTimeout(()=>_a.classList.add("hidden"),350),Ot.toHideout(),addEventListener("pointerdown",()=>{Cd(),Xd(),Jo(Ot.selectedMap||"solstice","hideout")},{once:!0})}requestAnimationFrame(p1);window.__app=Ot;Ot.input={mouse:Te,keys:ui,pressed:Bn};Ot.music=a0;})();
