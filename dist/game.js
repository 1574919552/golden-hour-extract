(()=>{var g1=Object.defineProperty;var x1=(i,t)=>{for(var e in t)g1(i,e,{get:t[e],enumerable:!0})};var qf=0,Z0=1,$f=2;var ro=1,dc=2,jr=3,Ps=0,Sn=1,mn=2,ar=0,Is=1,oi=2,K0=3,J0=4,fc=5;var or=100,Yf=101,Zf=102,Kf=103,Jf=104,pc=200,jf=201,mc=202,Qf=203,j0=204,Q0=205,tp=206,ep=207,np=208,ip=209,sp=210,rp=211,ap=212,op=213,lp=214,Pl=0,Il=1,Ll=2,Or=3,Dl=4,Nl=5,kl=6,Fl=7,ao=0,cp=1,hp=2,Vi=0,tu=1,eu=2,nu=3,oo=4,iu=5,su=6,ru=7,F0="attached",up="detached",au=300,lr=301,cr=302,gc=303,xc=304,ws=1e3,Nn=1001,Ul=1002,bn=1003,dp=1004;var lo=1005;var Mn=1006,yc=1007;var gi=1008;var an=1009,ou=1010,lu=1011,Qr=1012,vc=1013,Di=1014,li=1015,xi=1016,_c=1017,bc=1018,hr=1020,cu=35902,hu=35899,uu=1021,du=1022,jn=1023,is=1026,as=1027,Mc=1028,Sc=1029,Ls=1030,wc=1031;var Tc=1033,co=33776,ho=33777,uo=33778,fo=33779,Ec=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37488,Nc=37489,po=37490,kc=37491,Fc=37808,Uc=37809,Oc=37810,Bc=37811,zc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,$c=37819,Yc=37820,Zc=37821,Kc=36492,Jc=36494,jc=36495,Qc=36283,th=36284,mo=36285,eh=36286;var Ca=2300,Ol=2301,Rl=2302,U0=2303,O0=2400,B0=2401,z0=2402;var fp=3200;var go=0,pp=1,Ni="",en="srgb",Pa="srgb-linear",Ia="linear",Fe="srgb";var Cl=7680;var mp=519,gp=512,xp=513,yp=514,fu=515,vp=516,_p=517,pu=518,mu=519,bp=35044;var gu="300 es",pi=2e3,Br=2001;function y1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function v1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=La("canvas");return i.style.display="block",i}var lf={},zr=null;function xu(...i){let t="THREE."+i.shift();zr?zr("log",t,...i):console.log(t,...i)}function Sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Sp(i);let t="THREE."+i.shift();if(zr)zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Sp(i);let t="THREE."+i.shift();if(zr)zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ea(...i){let t=i.join(" ");t in lf||(lf[t]=!0,Zt(...i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[Pl]:Pl,[Ll]:kl,[Dl]:Dl,[Or]:Nl,[Il]:Il,[kl]:Ll,[Fl]:Fl,[Nl]:Or},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var c0=Math.PI/180,Bl=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function _1(i,t){return(i%t+t)%t}function h0(i,t,e){return(1-e)*i+e*t}function Ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b1(i,t){if(t.constructor===Float32Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function M1(i,t){if(t.constructor===Float32Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wu=class wu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wu.prototype.isVector2=!0;var ut=wu,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return u0.copy(this).projectOnVector(t),this.sub(u0)}reflect(t){return this.sub(u0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var L=Tu,u0=new L,cf=new Rn,Eu=class Eu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*g+o*_+l*M,r[6]=a*m+o*v+l*b,r[1]=c*x+u*y+h*w,r[4]=c*g+u*_+h*M,r[7]=c*m+u*v+h*b,r[2]=d*x+f*y+p*w,r[5]=d*g+f*_+p*M,r[8]=d*m+f*v+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(d0.makeScale(t,e)),this}rotate(t){return Ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(d0.makeRotation(-t)),this}translate(t,e){return Ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(d0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eu.prototype.isMatrix3=!0;var ne=Eu,d0=new ne,hf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let i={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pa]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Me=S1();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=La("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(f0(s[a].image)):r.push(f0(s[a]))}else r=f0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function f0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var T1=0,p0=new L,$n=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Mn,a=gi,o=jn,l=an,c=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ur(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p0).x}get height(){return this.source.getSize(p0).y}get depth(){return this.source.getSize(p0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=au;$n.DEFAULT_ANISOTROPY=1;var Au=class Au{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,w=(m+1)/2,M=(u+d)/4,b=(h+x)/4,S=(p+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=b/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Au.prototype.isVector4=!0;var Le=Au,Hl=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var uc=class uc{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),a=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E1,t,A1)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ys.crossVectors(n,ni),ys.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ys.crossVectors(n,ni)),ys.normalize(),nl.crossVectors(ni,ys),s[0]=ys.x,s[4]=nl.x,s[8]=ni.x,s[1]=ys.y,s[5]=nl.y,s[9]=ni.y,s[2]=ys.z,s[6]=nl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],M=s[0],b=s[4],S=s[8],C=s[12],R=s[1],I=s[5],N=s[9],O=s[13],D=s[2],G=s[6],J=s[10],A=s[14],W=s[3],k=s[7],q=s[11],j=s[15];return r[0]=a*M+o*R+l*D+c*W,r[4]=a*b+o*I+l*G+c*k,r[8]=a*S+o*N+l*J+c*q,r[12]=a*C+o*O+l*A+c*j,r[1]=u*M+h*R+d*D+f*W,r[5]=u*b+h*I+d*G+f*k,r[9]=u*S+h*N+d*J+f*q,r[13]=u*C+h*O+d*A+f*j,r[2]=p*M+x*R+g*D+m*W,r[6]=p*b+x*I+g*G+m*k,r[10]=p*S+x*N+g*J+m*q,r[14]=p*C+x*O+g*A+m*j,r[3]=y*M+_*R+v*D+w*W,r[7]=y*b+_*I+v*G+w*k,r[11]=y*S+_*N+v*J+w*q,r[15]=y*C+_*O+v*A+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,_=o*f-c*h,v=o*d-l*h,w=a*f-c*u,M=a*d-l*u,b=a*h-o*u;return e*(x*y-g*_+m*v)-n*(p*y-g*w+m*M)+s*(p*_-x*w+m*b)-r*(p*v-x*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-n*a,_=e*l-s*a,v=e*c-r*a,w=n*l-s*o,M=n*c-r*o,b=s*c-r*l,S=u*x-h*p,C=u*g-d*p,R=u*m-f*p,I=h*g-d*x,N=h*m-f*x,O=d*m-f*g,D=y*O-_*N+v*I+w*R-M*C+b*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return t[0]=(o*O-l*N+c*I)*G,t[1]=(s*N-n*O-r*I)*G,t[2]=(x*b-g*M+m*w)*G,t[3]=(d*M-h*b-f*w)*G,t[4]=(l*R-a*O-c*C)*G,t[5]=(e*O-s*R+r*C)*G,t[6]=(g*v-p*b-m*_)*G,t[7]=(u*b-d*v+f*_)*G,t[8]=(a*N-o*R+c*S)*G,t[9]=(n*R-e*N-r*S)*G,t[10]=(p*M-x*v+m*y)*G,t[11]=(h*v-u*M-f*y)*G,t[12]=(o*C-a*I-l*S)*G,t[13]=(e*I-n*C+s*S)*G,t[14]=(x*_-p*w-g*y)*G,t[15]=(u*w-h*_+d*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,y=l*c,_=l*u,v=l*h,w=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+_)*b,s[9]=(g-y)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let c=1/a,u=1/o,h=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,e.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Br)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===pi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Br)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};uc.prototype.isMatrix4=!0;var jt=uc,wr=new L,Ei=new jt,E1=new L(0,0,0),A1=new L(1,1,1),ys=new L,nl=new L,ni=new L,df=new jt,ff=new Rn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R1=0,pf=new L,Tr=new Rn,Ji=new jt,il=new L,ya=new L,C1=new L,P1=new Rn,mf=new L(1,0,0),gf=new L(0,1,0),xf=new L(0,0,1),yf={type:"added"},I1={type:"removed"},Er={type:"childadded",child:null},m0={type:"childremoved",child:null},Ve=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new kn,n=new Rn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new ne}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?il.copy(t):il.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ya,il,this.up):Ji.lookAt(il,ya,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),Er.child=t,this.dispatchEvent(Er),Er.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I1),m0.child=t,this.dispatchEvent(m0),m0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,C1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new L(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},L1={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},sl={h:0,s:0,l:0};function g0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=_1(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=g0(a,r,t+1/3),this.g=g0(a,r,t),this.b=g0(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Me.workingToColorSpace(Dn.copy(this),t),Math.round(me(Dn.r*255,0,255))*65536+Math.round(me(Dn.g*255,0,255))*256+Math.round(me(Dn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=en){Me.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(sl);let n=h0(vs.h,sl.h,e),s=h0(vs.s,sl.s,e),r=h0(vs.l,sl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new zt;zt.NAMES=Ap;var ka=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mi=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new L,ji=new L,x0=new L,Qi=new L,Ar=new L,Rr=new L,vf=new L,y0=new L,v0=new L,_0=new L,b0=new Le,M0=new Le,S0=new Le,Ss=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ji.subVectors(n,e),x0.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(ji),l=Ai.dot(x0),c=ji.dot(ji),u=ji.dot(x0),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return b0.setScalar(0),M0.setScalar(0),S0.setScalar(0),b0.fromBufferAttribute(t,e),M0.fromBufferAttribute(t,n),S0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(b0,r.x),a.addScaledVector(M0,r.y),a.addScaledVector(S0,r.z),a}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ji.subVectors(t,e),Ai.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ai.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),y0.subVectors(t,n);let l=Ar.dot(y0),c=Rr.dot(y0);if(l<=0&&c<=0)return e.copy(n);v0.subVectors(t,s);let u=Ar.dot(v0),h=Rr.dot(v0);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ar,a);_0.subVectors(t,r);let f=Ar.dot(_0),p=Rr.dot(_0);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Rr,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return vf.subVectors(r,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(vf,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),al.subVectors(this.max,va),Cr.subVectors(t.a,va),Pr.subVectors(t.b,va),Ir.subVectors(t.c,va),_s.subVectors(Pr,Cr),bs.subVectors(Ir,Pr),qs.subVectors(Cr,Ir);let e=[0,-_s.z,_s.y,0,-bs.z,bs.y,0,-qs.z,qs.y,_s.z,0,-_s.x,bs.z,0,-bs.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-bs.y,bs.x,0,-qs.y,qs.x,0];return!w0(e,Cr,Pr,Ir,al)||(e=[1,0,0,0,1,0,0,0,1],!w0(e,Cr,Pr,Ir,al))?!1:(ol.crossVectors(_s,bs),e=[ol.x,ol.y,ol.z],w0(e,Cr,Pr,Ir,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new L,new L,new L,new L,new L,new L,new L,new L],Ri=new L,rl=new Fn,Cr=new L,Pr=new L,Ir=new L,_s=new L,bs=new L,qs=new L,va=new L,al=new L,ol=new L,$s=new L;function w0(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$s.fromArray(i,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cn=new L,ll=new ut,D1=0,Ne=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M1(t,this.array)}};var Fa=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},N1=new Fn,_a=new L,T0=new L,Ci=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):N1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(T0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(T0)),this.expandByPoint(_a.copy(t.center).sub(T0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k1=0,fi=new jt,E0=new Ve,Lr=new L,ii=new Fn,ba=new Fn,_n=new L,qe=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(y1(t)?Ua:Fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return E0.lookAt(t),E0.updateMatrix(),this.applyMatrix4(E0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(ii.min,ba.min),ii.expandByPoint(_n),_n.addVectors(ii.max,ba.max),ii.expandByPoint(_n)):(ii.expandByPoint(ba.min),ii.expandByPoint(ba.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_n.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),_n.add(Lr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let u=new L,h=new L,d=new L,f=new ut,p=new ut,x=new ut,g=new L,m=new L;function y(C,R,I){c[C]=c[R]=c[I]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(N),o[C].add(g),o[R].add(g),o[I].add(g),l[C].add(m),l[R].add(m),l[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,R=_.length;C<R;++C){let I=_[C],N=I.start,O=I.count;for(let D=N,G=N+O;D<G;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new L,w=new L,M=new L,b=new L;function S(C){M.fromBufferAttribute(s,C),b.copy(M);let R=o[C];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),w.crossVectors(b,R);let N=w.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ne(d,u,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var A0=new L,F1=new L,U1=new ne,si=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=A0.subVectors(n,e).cross(F1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(A0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||U1.getNormalMatrix(t),s=this.coplanarPoint(A0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},O1=0,Gi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=Is,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=j0,this.blendDst=Q0,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new L,R0=new L,cl=new L,hl=new L,Wr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){R0.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(R0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(R0).addScaledVector(cl,d),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(l),w=Math.abs(c),M=Math.abs(u),b,S,C,R,I,N,O,D,G,J,A,W;if(v>=w&&v>=M?(C=l,N=h,G=p,W=m,l>=0?(b=c,S=u,R=d,I=f,O=x,D=g,J=y,A=_):(b=u,S=c,R=f,I=d,O=g,D=x,J=_,A=y)):w>=M?(C=c,N=d,G=x,W=y,c>=0?(b=u,S=l,R=f,I=h,O=g,D=p,J=_,A=m):(b=l,S=u,R=h,I=f,O=p,D=g,J=m,A=_)):(C=u,N=f,G=g,W=_,u>=0?(b=l,S=c,R=h,I=d,O=p,D=x,J=m,A=y):(b=c,S=l,R=d,I=h,O=x,D=p,J=y,A=m)),C===0)return null;let k=b/C,q=S/C,j=1/C,ht=R-k*N,V=I-q*N,U=O-k*G,K=D-q*G,tt=J-k*W,ct=A-q*W,it=tt*K-ct*U,pt=ht*ct-V*tt,oe=U*V-K*ht;if(s){if(it<0||pt<0||oe<0)return null}else if((it<0||pt<0||oe<0)&&(it>0||pt>0||oe>0))return null;let Ut=it+pt+oe;if(Ut===0)return null;let le=j*(it*N+pt*G+oe*W);return(Ut>0?le<0:le>0)?null:this.at(le/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_f=new jt,Ys=new Wr,ul=new Ci,bf=new L,dl=new L,fl=new L,pl=new L,C0=new L,ml=new L,Mf=new L,gl=new L,Kt=class extends Ve{constructor(t=new qe,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(C0.fromBufferAttribute(h,t),a?ml.addScaledVector(C0,u):ml.addScaledVector(C0.sub(e),u))}e.add(ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(ul.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(ul,bf)===null||Ys.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let M=o.getX(v),b=o.getX(v+1),S=o.getX(v+2);s=xl(this,m,t,n,c,u,h,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=xl(this,a,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let M=v,b=v+1,S=v+2;s=xl(this,m,t,n,c,u,h,M,b,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=xl(this,a,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function B1(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ps,o),l===null)return null;gl.copy(o),gl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gl);return c<e.near||c>e.far?null:{distance:c,point:gl.clone(),object:i}}function xl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,dl),i.getVertexPosition(l,fl),i.getVertexPosition(c,pl);let u=B1(i,t,e,n,dl,fl,pl,Mf);if(u){let h=new L;Ss.getBarycoord(Mf,dl,fl,pl,h),s&&(u.uv=Ss.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(u.uv1=Ss.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(u.normal=Ss.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ss.getNormal(dl,fl,pl,d.normal),u.face=d,u.barycoord=h}return u}var Ma=new Le,Sf=new Le,wf=new Le,z1=new Le,Tf=new jt,yl=new L,P0=new Ci,Ef=new jt,I0=new Wr,Oa=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=F0,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),P0.copy(this.boundingSphere),P0.applyMatrix4(s),t.ray.intersectsSphere(P0)!==!1&&(Ef.copy(s).invert(),I0.copy(t.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&I0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,I0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===F0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Sf.fromBufferAttribute(s.attributes.skinIndex,t),wf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ma.copy(e),e.set(0,0,0,0)):(Ma.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wf.getComponent(r);if(a!==0){let o=Sf.getComponent(r);Tf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(z1.copy(Ma).applyMatrix4(Tf),a)}}return e.isVector4&&(e.w=Ma.w),e.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends $n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,u=bn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Af=new jt,H1=new jt,Ba=class i{constructor(t=[],e=[]){this.uuid=ur(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:H1;Af.multiplyMatrices(o,e[r]),Af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ts(e,t,t,jn,li);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Zt("Skeleton: No bone found with UUID:",r),a=new Xr),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new jt,Rf=new jt,vl=[],Cf=new Fn,G1=new jt,Sa=new Kt,wa=new Ci,Un=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Cf.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),wa.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),t.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Rf.multiplyMatrices(n,Dr),Sa.matrixWorld=Rf,Sa.raycast(t,vl);for(let a=0,o=vl.length;a<o;a++){let l=vl[a];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,Mc,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new Ci,V1=new ut(.5,.5),_l=new L,Es=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,m-p,w-y).normalize(),s[1].setComponents(c+a,f+u,m+p,w+y).normalize(),s[2].setComponents(c+o,f+h,m+x,w+_).normalize(),s[3].setComponents(c-o,f-h,m-x,w-_).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,w-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-v).normalize(),e===pi)s[5].setComponents(c+l,f+d,m+g,w+v).normalize();else if(e===Br)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=V1.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new jt,Vl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wl=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new jt,H0=new Wr,bl=new Ci,Ml=new L,za=class extends Ve{constructor(t=new qe,e=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;If.copy(s).invert(),H0.copy(t.ray).applyMatrix4(If);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Ml.fromBufferAttribute(h,g),Lf(Ml,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ml.fromBufferAttribute(h,p),Lf(Ml,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lf(i,t,e,n,s,r,a){let o=H0.distanceSqToPoint(i);if(o<e){let l=new L;H0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ha=class extends $n{constructor(t=[],e=lr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends $n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends $n{constructor(t,e,n=Di,s,r,a,o=bn,l=bn,c,u=is,h=1){if(u!==is&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Pi{constructor(t,e=Di,n=lr,s,r,a=bn,o=bn,l,c=is){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function p(x,g,m,y,_,v,w,M,b,S,C){let R=v/b,I=w/S,N=v/2,O=w/2,D=M/2,G=b+1,J=S+1,A=0,W=0,k=new L;for(let q=0;q<J;q++){let j=q*I-O;for(let ht=0;ht<G;ht++){let V=ht*R-N;k[x]=V*y,k[g]=j*_,k[m]=D,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=M>0?1:-1,u.push(k.x,k.y,k.z),h.push(ht/b),h.push(1-q/S),A+=1}}for(let q=0;q<S;q++)for(let j=0;j<b;j++){let ht=d+j+G*q,V=d+j+G*(q+1),U=d+(j+1)+G*(q+1),K=d+(j+1)+G*q;l.push(ht,V,K),l.push(V,U,K),W+=6}o.addGroup(f,W,C),f+=W,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Js=class i extends qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=n*2+r,x=s+1,g=new L,m=new L;for(let y=0;y<=p;y++){let _=0,v=0,w=0,M=0;if(y<=n){let C=y/n,R=C*Math.PI/2;v=-u-t*Math.cos(R),w=t*Math.sin(R),M=-t*Math.cos(R),_=C*h}else if(y<=n+r){let C=(y-n)/r;v=-u+C*e,w=t,M=0,_=h+C*d}else{let C=(y-n-r)/n,R=C*Math.PI/2;v=u+t*Math.sin(R),w=t*Math.cos(R),M=t*Math.sin(R),_=h+d+C*h}let b=Math.max(0,Math.min(1,_/f)),S=0;y===0?S=.5/s:y===p&&(S=-.5/s);for(let C=0;C<=s;C++){let R=C/s,I=R*Math.PI*2,N=Math.sin(I),O=Math.cos(I);m.x=-w*O,m.y=v,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*O,M,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,b)}if(y>0){let C=(y-1)*x;for(let R=0;R<s;R++){let I=C+R,N=C+R+1,O=y*x+R,D=y*x+R+1;a.push(I,N,O),a.push(N,D,O)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},js=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function y(){let v=new L,w=new L,M=0,b=(e-t)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,D=O*l+o,G=Math.sin(D),J=Math.cos(D);w.x=I*G,w.y=-R*n+g,w.z=I*J,h.push(w.x,w.y,w.z),v.set(G,b,J).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-R),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],I=x[C+1][S],N=x[C+1][S+1],O=x[C][S+1];(t>0||C!==0)&&(u.push(R,I,O),M+=3),(e>0||C!==r-1)&&(u.push(I,N,O),M+=3)}c.addGroup(m,M,0),m+=M}function _(v){let w=p,M=new ut,b=new L,S=0,C=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let D=N/s*l+o,G=Math.cos(D),J=Math.sin(D);b.x=C*J,b.y=g*R,b.z=C*G,h.push(b.x,b.y,b.z),d.push(0,R,0),M.x=G*.5+.5,M.y=J*.5*R+.5,f.push(M.x,M.y),p++}for(let N=0;N<s;N++){let O=w+N,D=I+N;v===!0?u.push(D,D+1,O):u.push(D+1,D,O),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xl=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new L,v=new L,w=new L;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],v),f(e[M+2],w),l(_,v,w,y)}function l(y,_,v,w){let M=w+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let C=y.clone().lerp(v,S/M),R=_.clone().lerp(v,S/M),I=M-S;for(let N=0;N<=I;N++)N===0&&S===M?b[S][N]=C:b[S][N]=C.clone().lerp(R,N/I)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let R=Math.floor(C/2);C%2===0?(d(b[S][R+1]),d(b[S+1][R]),d(b[S][R])):(d(b[S][R+1]),d(b[S+1][R+1]),d(b[S+1][R]))}}function c(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(v,1-w)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],w=a[y+4],M=Math.max(_,v,w),b=Math.min(_,v,w);M>.9&&b<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new L,_=new L,v=new L,w=new L,M=new ut,b=new ut,S=new ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),b.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(y).add(_).add(v).divideScalar(3);let I=g(w);x(M,R+0,y,I),x(b,R+2,_,I),x(S,R+4,v,I)}}function x(y,_,v,w){w<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new jt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ql=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Df=new L,Nf=new L,L0=new vu,D0=new vu,N0=new vu,Yr=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),L0.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),D0.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),N0.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(L0.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),D0.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),N0.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(L0.calc(l),D0.calc(l),N0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function W1(i,t){let e=1-i;return e*e*t}function X1(i,t){return 2*(1-i)*i*t}function q1(i,t){return i*i*t}function Aa(i,t,e,n){return W1(i,t)+X1(i,e)+q1(i,n)}function $1(i,t){let e=1-i;return e*e*e*t}function Y1(i,t){let e=1-i;return 3*e*e*i*t}function Z1(i,t){return 3*(1-i)*i*i*t}function K1(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return $1(i,t)+Y1(i,e)+Z1(i,n)+K1(i,s)}var Wa=class extends ri{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends ri{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y),Ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends ri{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends ri{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ri{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends ri{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y),Aa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(kf(o,l.x,c.x,u.x,h.x),kf(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Yr,CubicBezierCurve:Wa,CubicBezierCurve3:$l,EllipseCurve:$r,LineCurve:Xa,LineCurve3:Yl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:$a,SplineCurve:Ya}),Kl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qa(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $r(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tr=class extends Qs{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qs().fromJSON(s))}return this}};function J1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function Rp(i,t,e,n,s){let r;if(s===fx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ff(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ff(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(Ja(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||sn(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ox(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Q1(i,n,s,r):j1(i)){t.push(l.i,i.i,c.i),Ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tx(er(i),t),Za(i,t,e,n,s,r,2)):a===2&&ex(i,t,e,n,s,r):Za(er(i),t,e,n,s,r,1);break}}}function j1(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Ta(s,o,r,l,a,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Q1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),m=G0(f,p,t,e,n),y=G0(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,h,c,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ta(o,u,l,h,c,d,v.x,v.y)&&sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,h,c,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ta(o,u,l,h,c,d,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&Pp(n,e,e.next,s)&&Ka(n,s)&&Ka(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function ex(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let l=Ip(a,o);a=er(a,a.next),l=er(l,l.next),Za(a,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cx(c))}s.sort(ix);for(let r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sx(i,t){let e=rx(i,t);if(!e)return t;let n=Ip(e,i);return er(n,n.next),er(e,e.next)}function rx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ka(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&ax(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function ax(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function ox(i,t,e,n){let s=i;do s.z===0&&(s.z=G0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function G0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ta(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cp(i,t,e,n,s,r,a,o)}function hx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ux(i,t)&&(Ka(i,t)&&Ka(t,i)&&dx(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Zr(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function Pp(i,t,e,n){let s=wl(sn(i,t,e)),r=wl(sn(i,t,n)),a=wl(sn(e,n,i)),o=wl(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&Sl(i,e,t)||r===0&&Sl(i,n,t)||a===0&&Sl(e,i,n)||o===0&&Sl(e,t,n))}function Sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wl(i){return i>0?1:i<0?-1:0}function ux(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ka(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function dx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ip(i,t){let e=V0(i.i,i.x,i.y),n=V0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=V0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function V0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var W0=class{static triangulate(t,e,n=2){return J1(t,e,n)}},Ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uf(t),Of(n,t);let a=t.length;e.forEach(Uf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Of(n,e[l]);let o=W0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends qe{constructor(t=new tr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:px,_,v=!1,w,M,b,S;if(m){_=m.getSpacedPoints(u),v=!0,d=!1;let ot=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,ot),M=new L,b=new L,S=new L}d||(g=0,f=0,p=0,x=0);let C=o.extractPoints(c),R=C.shape,I=C.holes;if(!Ks.isClockWise(R)){R=R.reverse();for(let ot=0,xt=I.length;ot<xt;ot++){let mt=I[ot];Ks.isClockWise(mt)&&(I[ot]=mt.reverse())}}function O(ot){let mt=10000000000000001e-36,Lt=ot[0];for(let At=1;At<=ot.length;At++){let ae=At%ot.length,Vt=ot[ae],xe=Vt.x-Lt.x,ve=Vt.y-Lt.y,Ie=xe*xe+ve*ve,H=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Lt.x),Math.abs(Lt.y)),on=mt*H*H;if(Ie<=on){ot.splice(ae,1),At--;continue}Lt=Vt}}O(R),I.forEach(O);let D=I.length,G=R;for(let ot=0;ot<D;ot++){let xt=I[ot];R=R.concat(xt)}function J(ot,xt,mt){return xt||te("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(xt,mt)}let A=R.length;function W(ot,xt,mt){let Lt,At,ae,Vt=ot.x-xt.x,xe=ot.y-xt.y,ve=mt.x-ot.x,Ie=mt.y-ot.y,H=Vt*Vt+xe*xe,on=Vt*Ie-xe*ve;if(Math.abs(on)>Number.EPSILON){let pe=Math.sqrt(H),He=Math.sqrt(ve*ve+Ie*Ie),wt=xt.x-xe/pe,rn=xt.y+Vt/pe,Yt=mt.x-Ie/He,ee=mt.y+ve/He,P=((Yt-wt)*Ie-(ee-rn)*ve)/(Vt*Ie-xe*ve);Lt=wt+Vt*P-ot.x,At=rn+xe*P-ot.y;let T=Lt*Lt+At*At;if(T<=2)return new ut(Lt,At);ae=Math.sqrt(T/2)}else{let pe=!1;Vt>Number.EPSILON?ve>Number.EPSILON&&(pe=!0):Vt<-Number.EPSILON?ve<-Number.EPSILON&&(pe=!0):Math.sign(xe)===Math.sign(Ie)&&(pe=!0),pe?(Lt=-xe,At=Vt,ae=Math.sqrt(H)):(Lt=Vt,At=xe,ae=Math.sqrt(H/2))}return new ut(Lt/ae,At/ae)}let k=[];for(let ot=0,xt=G.length,mt=xt-1,Lt=ot+1;ot<xt;ot++,mt++,Lt++)mt===xt&&(mt=0),Lt===xt&&(Lt=0),k[ot]=W(G[ot],G[mt],G[Lt]);let q=[],j,ht=k.concat();for(let ot=0,xt=D;ot<xt;ot++){let mt=I[ot];j=[];for(let Lt=0,At=mt.length,ae=At-1,Vt=Lt+1;Lt<At;Lt++,ae++,Vt++)ae===At&&(ae=0),Vt===At&&(Vt=0),j[Lt]=W(mt[Lt],mt[ae],mt[Vt]);q.push(j),ht=ht.concat(j)}let V;if(g===0)V=Ks.triangulateShape(G,I);else{let ot=[],xt=[];for(let mt=0;mt<g;mt++){let Lt=mt/g,At=f*Math.cos(Lt*Math.PI/2),ae=p*Math.sin(Lt*Math.PI/2)+x;for(let Vt=0,xe=G.length;Vt<xe;Vt++){let ve=J(G[Vt],k[Vt],ae);pt(ve.x,ve.y,-At),Lt===0&&ot.push(ve)}for(let Vt=0,xe=D;Vt<xe;Vt++){let ve=I[Vt];j=q[Vt];let Ie=[];for(let H=0,on=ve.length;H<on;H++){let pe=J(ve[H],j[H],ae);pt(pe.x,pe.y,-At),Lt===0&&Ie.push(pe)}Lt===0&&xt.push(Ie)}}V=Ks.triangulateShape(ot,xt)}let U=V.length,K=p+x;for(let ot=0;ot<A;ot++){let xt=d?J(R[ot],ht[ot],K):R[ot];v?(b.copy(w.normals[0]).multiplyScalar(xt.x),M.copy(w.binormals[0]).multiplyScalar(xt.y),S.copy(_[0]).add(b).add(M),pt(S.x,S.y,S.z)):pt(xt.x,xt.y,0)}for(let ot=1;ot<=u;ot++)for(let xt=0;xt<A;xt++){let mt=d?J(R[xt],ht[xt],K):R[xt];v?(b.copy(w.normals[ot]).multiplyScalar(mt.x),M.copy(w.binormals[ot]).multiplyScalar(mt.y),S.copy(_[ot]).add(b).add(M),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,h/u*ot)}for(let ot=g-1;ot>=0;ot--){let xt=ot/g,mt=f*Math.cos(xt*Math.PI/2),Lt=p*Math.sin(xt*Math.PI/2)+x;for(let At=0,ae=G.length;At<ae;At++){let Vt=J(G[At],k[At],Lt);pt(Vt.x,Vt.y,h+mt)}for(let At=0,ae=I.length;At<ae;At++){let Vt=I[At];j=q[At];for(let xe=0,ve=Vt.length;xe<ve;xe++){let Ie=J(Vt[xe],j[xe],Lt);v?pt(Ie.x,Ie.y+_[u-1].y,_[u-1].x+mt):pt(Ie.x,Ie.y,h+mt)}}}tt(),ct();function tt(){let ot=s.length/3;if(d){let xt=0,mt=A*xt;for(let Lt=0;Lt<U;Lt++){let At=V[Lt];oe(At[2]+mt,At[1]+mt,At[0]+mt)}xt=u+g*2,mt=A*xt;for(let Lt=0;Lt<U;Lt++){let At=V[Lt];oe(At[0]+mt,At[1]+mt,At[2]+mt)}}else{for(let xt=0;xt<U;xt++){let mt=V[xt];oe(mt[2],mt[1],mt[0])}for(let xt=0;xt<U;xt++){let mt=V[xt];oe(mt[0]+A*u,mt[1]+A*u,mt[2]+A*u)}}n.addGroup(ot,s.length/3-ot,0)}function ct(){let ot=s.length/3,xt=0;it(G,xt),xt+=G.length;for(let mt=0,Lt=I.length;mt<Lt;mt++){let At=I[mt];it(At,xt),xt+=At.length}n.addGroup(ot,s.length/3-ot,1)}function it(ot,xt){let mt=ot.length;for(;--mt>=0;){let Lt=mt,At=mt-1;At<0&&(At=ot.length-1);for(let ae=0,Vt=u+g*2;ae<Vt;ae++){let xe=A*ae,ve=A*(ae+1),Ie=xt+Lt+xe,H=xt+At+xe,on=xt+At+ve,pe=xt+Lt+ve;Ut(Ie,H,on,pe)}}}function pt(ot,xt,mt){l.push(ot),l.push(xt),l.push(mt)}function oe(ot,xt,mt){le(ot),le(xt),le(mt);let Lt=s.length/3,At=y.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);fe(At[0]),fe(At[1]),fe(At[2])}function Ut(ot,xt,mt,Lt){le(ot),le(xt),le(Lt),le(xt),le(mt),le(Lt);let At=s.length/3,ae=y.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);fe(ae[0]),fe(ae[1]),fe(ae[3]),fe(ae[1]),fe(ae[2]),fe(ae[3])}function le(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function fe(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new i(n,t.options)}},px={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-h),new ut(d,1-p),new ut(x,1-m)]:[new ut(o,1-l),new ut(u,1-h),new ut(f,1-p),new ut(g,1-m)]}};function mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends qe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new L,d=new ut,f=new L,p=new L,x=new L,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*v,h.y=t[M].y,h.z=t[M].x*w,a.push(h.x,h.y,h.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let b=l[3*M+0]*v,S=l[3*M+1],C=l[3*M+0]*w;c.push(b,S,C)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,M=v+t.length,b=v+t.length+1,S=v+1;r.push(w,M,S),r.push(b,S,M)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ir=class i extends Xl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Be=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*d-a;for(let _=0;_<c;_++){let v=_*h-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),M=y+1+c*m;f.push(_,v,M),f.push(v,w,M)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new L,p=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,w=y+n+2,M=y+1;o.push(_,v,M),o.push(v,w,M)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Je=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=a+_*o,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=s+C*r;h.x=-M*Math.cos(R),h.y=w,h.z=M*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(C+b,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=u[m][y+1],v=u[m][y],w=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&f.push(_,v,M),(m!==n-1||l<Math.PI)&&f.push(v,w,M)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var un=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Jr=class i extends qe{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],h=new L,d=new L,f=new L,p=new L,x=new L,g=new L,m=new L;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;y(v,r,a,t,f),y(v+.01,r,a,t,p),g.subVectors(p,f),m.addVectors(p,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let w=0;w<=s;++w){let M=w/s*Math.PI*2,b=-e*Math.cos(M),S=e*Math.sin(M);h.x=f.x+(b*m.x+S*x.x),h.y=f.y+(b*m.y+S*x.y),h.z=f.z+(b*m.z+S*x.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(_/n),u.push(w/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;o.push(w,M,S),o.push(M,b,S)}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2));function y(_,v,w,M,b){let S=Math.cos(_),C=Math.sin(_),R=w/v*_,I=Math.cos(R);b.x=M*(2+I)*.5*S,b.y=M*(2+I)*C*.5,b.z=M*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Qa=class i extends qe{constructor(t=new $a(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ut,u=new L,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){u=t.getPointAt(_/e,u);let v=a.normals[_],w=a.binormals[_];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,S=Math.sin(b),C=-Math.cos(b);l.x=C*v.x+S*w.x,l.y=C*v.y+S*w.y,l.z=C*v.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,S=(s+1)*(_-1)+v;p.push(w,M,S),p.push(M,b,S)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Lp={clone:dr,merge:On},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jl=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var to=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jl=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:O0,endingEnd:O0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case B0:r=t,o=2*e-n;break;case z0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case B0:a=t,l=2*n-e;break;case z0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+y*a[c+w]+_*a[l+w]+v*a[h+w];return r}},ec=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},nc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,y=h[m],_=h[m+1],v=t*d+p*2,w=u[v],M=u[v+1],b=_x(n,e,y,w,s);r[p]=Dp(b,x,_,M,g)}return r}};function Dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _x(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Tl(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case U0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return U0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Tl(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Tl(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&v1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ol;var Rs=class extends ai{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ca;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="color";var rc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="number";var ac=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ai{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ca;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ss=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},k0=new jt,Gf=new L,Vf=new L,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){k0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(k0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(k0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new L,Al=new Rn,zi=new L,io=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Al,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Al,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(El,Al,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Al,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new L,Wf=new ut,Xf=new ut,nn=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(c0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(c0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(c0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var X0=class extends no{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},rs=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new X0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ii=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},q0=class extends no{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new q0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},so=class extends sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var kr=-90,Fr=1,rr=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(kr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new nn(kr,Fr,t,e);r.layers=this.layers,this.add(r);let a=new nn(kr,Fr,t,e);a.layers=this.layers,this.add(a);let o=new nn(kr,Fr,t,e);o.layers=this.layers,this.add(o);let l=new nn(kr,Fr,t,e);l.layers=this.layers,this.add(l);let c=new nn(kr,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",bx=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",Mx="[^"+bu.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",Mu),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Ax=new RegExp("^"+Sx+wx+Tx+Ex+"$"),Rx=["material","materials","bones","map"],$0=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=$0;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var Ru=class Ru{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ru.prototype.isMatrix2=!0;var Y0=Ru;function Su(i,t,e,n){let s=Cx(n);switch(e){case uu:return i*t;case Mc:return i*t/s.components*s.byteLength;case Sc:return i*t/s.components*s.byteLength;case Ls:return i*t*2/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case Tc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Rc:return Math.max(i,8)*Math.max(t,8)/2;case Pc:case Ic:case Dc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:case po:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kc:case Jc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(i){switch(i){case an:case ou:return{byteLength:1,components:1};case Qr:case lu:case xi:return{byteLength:2,components:1};case _c:case bc:return{byteLength:2,components:4};case Di:case vc:case li:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ux(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ly=`vec3 transformedNormal = objectNormal;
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
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fy="gl_FragColor = linearToOutputTexel( gl_FragColor );",py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wy=`#ifdef USE_GRADIENTMAP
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
}`,Ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,ky=`uniform sampler2D dfgLUT;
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
}`,Fy=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jy=`#if defined( USE_MORPHCOLORS )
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
#endif`,jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform float backgroundBlurriness;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,t2=`#define LAMBERT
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
}`,e2=`#define MATCAP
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
}`,n2=`#define MATCAP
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
}`,i2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,r2=`#define PHONG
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
}`,a2=`#define PHONG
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
}`,o2=`#define STANDARD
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
}`,l2=`#define STANDARD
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
}`,c2=`#define TOON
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
}`,h2=`#define TOON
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
}`,u2=`uniform float size;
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,p2=`uniform vec3 color;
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
}`,m2=`uniform float rotation;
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
}`,g2=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:Hx,alphatest_fragment:Gx,alphatest_pars_fragment:Vx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:$x,begin_vertex:Yx,beginnormal_vertex:Zx,bsdfs:Kx,iridescence_fragment:Jx,bumpmap_pars_fragment:jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:ty,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:sy,color_pars_vertex:ry,color_vertex:ay,common:oy,defaultnormal_vertex:ly,displacementmap_pars_vertex:cy,displacementmap_vertex:hy,emissivemap_fragment:uy,emissivemap_pars_fragment:dy,colorspace_fragment:fy,colorspace_pars_fragment:py,envmap_fragment:my,envmap_common_pars_fragment:gy,envmap_pars_fragment:xy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:vy,fog_vertex:_y,fog_pars_vertex:by,fog_fragment:My,fog_pars_fragment:Sy,gradientmap_pars_fragment:wy,lightmap_pars_fragment:Ty,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:Ay,lights_pars_begin:Ry,lights_toon_fragment:Py,lights_toon_pars_fragment:Iy,lights_phong_fragment:Ly,lights_phong_pars_fragment:Dy,lights_physical_fragment:Ny,lights_physical_pars_fragment:ky,lights_fragment_begin:Fy,lights_fragment_maps:Uy,lights_fragment_end:Oy,lightprobes_pars_fragment:By,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:Hy,logdepthbuf_pars_vertex:Gy,logdepthbuf_vertex:Vy,map_fragment:Wy,map_pars_fragment:Xy,map_particle_fragment:qy,map_particle_pars_fragment:$y,metalnessmap_fragment:Yy,metalnessmap_pars_fragment:Zy,morphinstance_vertex:Ky,morphcolor_vertex:Jy,morphnormal_vertex:jy,morphtarget_pars_vertex:Qy,morphtarget_vertex:tv,normal_fragment_begin:ev,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:hv,opaque_fragment:uv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:vv,shadowmap_pars_vertex:_v,shadowmap_vertex:bv,shadowmask_pars_fragment:Mv,skinbase_vertex:Sv,skinning_pars_vertex:wv,skinning_vertex:Tv,skinnormal_vertex:Ev,specularmap_fragment:Av,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:kv,worldpos_vertex:Fv,background_vert:Uv,background_frag:Ov,backgroundCube_vert:Bv,backgroundCube_frag:zv,cube_vert:Hv,cube_frag:Gv,depth_vert:Vv,depth_frag:Wv,distance_vert:Xv,distance_frag:qv,equirect_vert:$v,equirect_frag:Yv,linedashed_vert:Zv,linedashed_frag:Kv,meshbasic_vert:Jv,meshbasic_frag:jv,meshlambert_vert:Qv,meshlambert_frag:t2,meshmatcap_vert:e2,meshmatcap_frag:n2,meshnormal_vert:i2,meshnormal_frag:s2,meshphong_vert:r2,meshphong_frag:a2,meshphysical_vert:o2,meshphysical_frag:l2,meshtoon_vert:c2,meshtoon_frag:h2,points_vert:u2,points_frag:d2,shadow_vert:f2,shadow_frag:p2,sprite_vert:m2,sprite_frag:g2},Pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xi={basic:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:On([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:On([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:On([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:On([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:On([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:On([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:On([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:On([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:On([Pt.common,Pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:On([Pt.lights,Pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Xi.physical={uniforms:On([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var nh={r:0,b:0,g:0},x2=new jt,im=new ne;im.set(-1,0,0,0,1,0,0,0,1);function y2(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(y){let _=!1,v=f(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let v=f(_);v&&v.isCubeTexture?(c===void 0&&(c=new Kt(new hn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:dr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(im),c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Fe,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Kt(new Be(2,2),new dn({name:"BackgroundMaterial",uniforms:dr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,_){y.getRGB(nh,_u(i)),e.buffers.color.setClear(nh.r,nh.g,nh.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function v2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,O,D,G){let J=!1,A=h(I,D,O,N);r!==A&&(r=A,c(r.object)),J=f(I,D,O,G),J&&p(I,D,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(I,N,O,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,O,D){let G=D.wireframe===!0,J=n[N.id];J===void 0&&(J={},n[N.id]=J);let A=I.isInstancedMesh===!0?I.id:0,W=J[A];W===void 0&&(W={},J[A]=W);let k=W[O.id];k===void 0&&(k={},W[O.id]=k);let q=k[G];return q===void 0&&(q=d(l()),k[G]=q),q}function d(I){let N=[],O=[],D=[];for(let G=0;G<e;G++)N[G]=0,O[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,N,O,D){let G=r.attributes,J=N.attributes,A=0,W=O.getAttributes();for(let k in W)if(W[k].location>=0){let j=G[k],ht=J[k];if(ht===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function p(I,N,O,D){let G={},J=N.attributes,A=0,W=O.getAttributes();for(let k in W)if(W[k].location>=0){let j=J[k];j===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),G[k]=ht,A++}r.attributes=G,r.attributesNum=A,r.index=D}function x(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let O=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;O[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),G[I]!==N&&(i.vertexAttribDivisor(I,N),G[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,D=N.length;O<D;O++)N[O]!==I[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function _(I,N,O,D,G,J,A){A===!0?i.vertexAttribIPointer(I,N,O,G,J):i.vertexAttribPointer(I,N,O,D,G,J)}function v(I,N,O,D){x();let G=D.attributes,J=O.getAttributes(),A=N.defaultAttributeValues;for(let W in J){let k=J[W];if(k.location>=0){let q=G[W];if(q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let j=q.normalized,ht=q.itemSize,V=t.get(q);if(V===void 0)continue;let U=V.buffer,K=V.type,tt=V.bytesPerElement,ct=K===i.INT||K===i.UNSIGNED_INT||q.gpuType===vc;if(q.isInterleavedBufferAttribute){let it=q.data,pt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,oe=q.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Ut=0;Ut<k.locationSize;Ut++)m(k.location+Ut,it.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<k.locationSize;Ut++)g(k.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Ut=0;Ut<k.locationSize;Ut++)_(k.location+Ut,ht/k.locationSize,K,j,pt*tt,(oe+ht/k.locationSize*Ut)*tt,ct)}else{if(q.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)m(k.location+it,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<k.locationSize;it++)g(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,U);for(let it=0;it<k.locationSize;it++)_(k.location+it,ht/k.locationSize,K,j,ht*tt,ht/k.locationSize*it*tt,ct)}}else if(A!==void 0){let j=A[W];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}y()}function w(){C();for(let I in n){let N=n[I];for(let O in N){let D=N[O];for(let G in D){let J=D[G];for(let A in J)u(J[A].object),delete J[A];delete D[G]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let D=N[O];for(let G in D){let J=D[G];for(let A in J)u(J[A].object),delete J[A];delete D[G]}}delete n[I.id]}function b(I){for(let N in n){let O=n[N];for(let D in O){let G=O[D];if(G[I.id]===void 0)continue;let J=G[I.id];for(let A in J)u(J[A].object),delete J[A];delete G[I.id]}}}function S(I){for(let N in n){let O=n[N],D=I.isInstancedMesh===!0?I.id:0,G=O[D];if(G!==void 0){for(let J in G){let A=G[J];for(let W in A)u(A[W].object),delete A[W];delete G[J]}delete O[D],Object.keys(O).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function _2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==an&&b!==li&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:M}}function M2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,_,f);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ea=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ar});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Mn),new rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kp=256,S2=3,w2=20,sm=256,rm=16,T2=3,E2=new L,A2=new zt,na=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Kt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=E2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(A2));let g=new rr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kp,Ep(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fp(t,!1,!1),n=Math.log2(t)-S2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R2(),this._integrationMaterial=C2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T2)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Fp(i,t,e){return new ea(i,{minFilter:gi,generateMipmaps:t,type:xi,colorSpace:Pa,depthBuffer:e})}function vo(i,t,e){return new dn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Sn,blending:ar,depthTest:!1,depthWrite:!1})}function R2(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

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
	`)}function C2(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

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
	`)}function P2(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w2}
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
	`)}function Up(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Op(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===gc||f===xc)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ea(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===gc||f===xc,x=f===lr||f===cr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new na(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new na(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===gc?d.mapping=lr:f===xc&&(d.mapping=cr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function L2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ea("WebGLRenderer: "+n+" extension not supported."),s}}}function D2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Ua:Fa,v=new _(Math.ceil(y/3)*6,1),w=v.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,C=0;S<y;S+=3){let R=b[S+0],I=b[S+1],N=b[S+2];w[C++]=R,w[C++]=I,w[C++]=I,w[C++]=N,w[C++]=N,w[C++]=R}}else{m=g.version;for(let b=0,S=0;b<y;b+=3){let C=b+0,R=b+1,I=b+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=I,w[S++]=I,w[S++]=C}}v.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function N2(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function k2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F2(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*h),b=new Da(M,v,w,h);b.type=li,b.needsUpdate=!0;let S=_*4;for(let R=0;R<h;R++){let I=g[R],N=m[R],O=y[R],D=v*w*4*R;for(let G=0;G<I.count;G++){let J=G*S;f===!0&&(s.fromBufferAttribute(I,G),M[D+J+0]=s.x,M[D+J+1]=s.y,M[D+J+2]=s.z,M[D+J+3]=0),p===!0&&(s.fromBufferAttribute(N,G),M[D+J+4]=s.x,M[D+J+5]=s.y,M[D+J+6]=s.z,M[D+J+7]=0),x===!0&&(s.fromBufferAttribute(O,G),M[D+J+8]=s.x,M[D+J+9]=s.y,M[D+J+10]=s.z,M[D+J+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new ut(v,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U2(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var O2={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function B2(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new qe;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Kt(u,h),f=new Ii(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,_=[],v=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){_=w,v=_.length>0&&_[0].isRenderPass===!0;let M=a.width,b=a.height;_.length>0&&o===null&&(o=new Ke(M,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(M,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pi(M,b),r===!0&&(c.format=as,c.type=hr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(M,b),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,M){if(g||w.toneMapping===Vi&&_.length===0)return!1;if(y=M,M!==null){let b=M.width,S=M.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return v},this.end=function(w,M){w.toneMapping=m,g=!0;let b=a,S=o;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(w,S,b,M),R.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,h.defines={},Me.getTransfer(p)===Fe&&(h.defines.SRGB_TRANSFER="");let C=O2[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(y),w.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var am=new $n,om=new Pi(1,1),lm=new Ga(1),cm=new Da,hm=new Gl,um=new Ha,Bp=[],zp=[],Hp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rh(i,t){let e=zp[t];e===void 0&&(e=new Int32Array(t),zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function V2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function W2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Vp.set(n),i.uniformMatrix2fv(this.addr,!1,Vp),xn(e,n)}}function X2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),xn(e,n)}}function q2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Hp.set(n),i.uniformMatrix4fv(this.addr,!1,Hp),xn(e,n)}}function $2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function Z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function K2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function J2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function ah(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ah(om):r=am,e.setTexture2D(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hm,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ah(lm):r=um,e.setTextureCube(t||r,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cm,s)}function r_(i){switch(i){case 5126:return z2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return $2;case 35667:case 35671:return Y2;case 35668:case 35672:return Z2;case 35669:case 35673:return K2;case 5125:return J2;case 36294:return j2;case 36295:return Q2;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function a_(i,t){i.uniform1fv(this.addr,t)}function o_(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function l_(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function c_(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function h_(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d_(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f_(i,t){i.uniform1iv(this.addr,t)}function p_(i,t){i.uniform2iv(this.addr,t)}function m_(i,t){i.uniform3iv(this.addr,t)}function g_(i,t){i.uniform4iv(this.addr,t)}function x_(i,t){i.uniform1uiv(this.addr,t)}function y_(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function b_(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ah(om):a=am;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function M_(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hm,r[a])}function S_(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ah(lm):a=um;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function w_(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cm,r[a])}function T_(i){switch(i){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return y_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}var Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r_(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T_(e.type)}},Du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function Wp(i,t){i.seq.push(t),i.map[t.id]=t}function E_(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wp(e,c===void 0?new Iu(o,i,t):new Lu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Du(o),Wp(e,h)),e=h}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);E_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A_=37297,R_=0;function C_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qp=new ne;function P_(i){Me._getMatrix(qp,Me.workingColorSpace,i);let t=`mat3( ${qp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $p(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C_(i.getShaderSource(t),o)}else return r}function I_(i,t){let e=P_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L_={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[oo]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function D_(i,t){let e=L_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new L;function N_(){Me.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function F_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yo(i){return i!==""}function Yp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(O_,B_)}function B_(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(z_,H_)}function H_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G_={[ro]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function V_(i){return G_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[cr]:"ENVMAP_MODE_REFRACTION"};function X_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q_={[ao]:"ENVMAP_BLENDING_MULTIPLY",[cp]:"ENVMAP_BLENDING_MIX",[hp]:"ENVMAP_BLENDING_ADD"};function $_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q_[i.combine]||"ENVMAP_BLENDING_NONE"}function Y_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=X_(e),h=$_(e),d=k_(e),f=F_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(x=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?de.tonemapping_pars_fragment:"",e.toneMapping!==Vi?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),a=Nu(a),a=Yp(a,e),a=Zp(a,e),o=Nu(o),o=Yp(o,e),o=Zp(o,e),a=Kp(a),o=Kp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,_=m+g+o,v=Xp(s,s.VERTEX_SHADER,y),w=Xp(s,s.FRAGMENT_SHADER,_);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(w)||"",D=I.trim(),G=N.trim(),J=O.trim(),A=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let k=$p(s,v,"vertex"),q=$p(s,w,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+k+`
`+q)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(G===""||J==="")&&(W=!1);W&&(R.diagnostics={runnable:A,programLog:D,vertexShader:{log:G,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(v),s.deleteShader(w),b=new ta(s,p),S=U_(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,A_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var Z_=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}};function K_(i){return i===Ls||i===po||i===mo}function J_(i,t,e,n,s,r){let a=new Na,o=new ku,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,C,R,I,N){let O=R.fog,D=I.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,A=t.get(b.envMap||G,J),W=d[b.type],k=n.precision;b.precision!==null&&(k=n.getMaxPrecision(b.precision),k!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",k,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=q!==void 0?q.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let V,U,K,tt;if(W){let Ct=Xi[W];V=Ct.vertexShader,U=Ct.fragmentShader}else{V=b.vertexShader,U=b.fragmentShader;let Ct=o.getVertexShaderStage(b),Ue=o.getFragmentShaderStage(b);o.update(b,Ct,Ue),K=Ct.id,tt=Ue.id}let ct=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,oe=I.isBatchedMesh===!0,Ut=!!b.map,le=!!b.matcap,fe=!!A,ot=fe&&A.isPMREMTexture===!0,xt=!!b.aoMap,mt=!!b.lightMap,Lt=!!b.bumpMap&&b.wireframe===!1,At=!!b.normalMap,ae=!!b.displacementMap,Vt=!!b.emissiveMap,xe=!!b.metalnessMap,ve=!!b.roughnessMap,Ie=b.anisotropy>0,H=b.clearcoat>0,on=b.diffuseRoughness>0,pe=b.dispersion>0,He=b.retroreflectivity>0,wt=b.iridescence>0,rn=b.sheen>0,Yt=b.transmission>0,ee=Ie&&!!b.anisotropyMap,P=H&&!!b.clearcoatMap,T=H&&!!b.clearcoatNormalMap,Y=H&&!!b.clearcoatRoughnessMap,dt=on&&!!b.diffuseRoughnessMap,lt=wt&&!!b.iridescenceMap,vt=wt&&!!b.iridescenceThicknessMap,Tt=rn&&!!b.sheenColorMap,st=rn&&!!b.sheenRoughnessMap,rt=!!b.specularMap,bt=!!b.specularColorMap,F=!!b.specularIntensityMap,at=Yt&&!!b.transmissionMap,nt=Yt&&!!b.thicknessMap,Mt=!!b.gradientMap,gt=!!b.alphaMap,_t=b.alphaTest>0,Wt=!!b.alphaHash,ue=!!b.extensions,ft=Vi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ft=i.toneMapping);let qt=ot?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,ce={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:U,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:k,batching:oe,batchingColor:oe&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:le,envMap:fe,envMapMode:fe&&A.mapping,envMapPMREM:ot,envMapMaxLod:ot?qt.length-1:null,envMapSize:ot?qt[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Lt,normalMap:At,displacementMap:ae,emissiveMap:Vt,normalMapObjectSpace:At&&b.normalMapType===pp,normalMapTangentSpace:At&&b.normalMapType===go,packedNormalMap:At&&b.normalMapType===go&&K_(b.normalMap.format),metalnessMap:xe,roughnessMap:ve,anisotropy:Ie,anisotropyMap:ee,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:on,diffuseRoughnessMap:dt,dispersion:pe,retroreflection:He,iridescence:wt,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:rn,sheenColorMap:Tt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:bt,specularIntensityMap:F,transmission:Yt,transmissionMap:at,thicknessMap:nt,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===Is&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:Wt,combine:b.combine,mapUv:Ut&&f(b.map.channel),aoMapUv:xt&&f(b.aoMap.channel),lightMapUv:mt&&f(b.lightMap.channel),bumpMapUv:Lt&&f(b.bumpMap.channel),normalMapUv:At&&f(b.normalMap.channel),displacementMapUv:ae&&f(b.displacementMap.channel),emissiveMapUv:Vt&&f(b.emissiveMap.channel),metalnessMapUv:xe&&f(b.metalnessMap.channel),roughnessMapUv:ve&&f(b.roughnessMap.channel),anisotropyMapUv:ee&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(b.sheenRoughnessMap.channel),specularMapUv:rt&&f(b.specularMap.channel),specularColorMapUv:bt&&f(b.specularColorMap.channel),specularIntensityMapUv:F&&f(b.specularIntensityMap.channel),transmissionMapUv:at&&f(b.transmissionMap.channel),thicknessMapUv:nt&&f(b.thicknessMap.channel),alphaMapUv:gt&&f(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(At||Ie),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ut||gt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&At===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Fe,decodeVideoTextureEmissive:Vt&&b.emissiveMap.isVideoTexture===!0&&Me.getTransfer(b.emissiveMap.colorSpace)===Fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ue&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&b.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let S=d[b.type],C;if(S){let R=Xi[S];C=Lp.clone(R.uniforms)}else C=b.uniforms;return C}function _(b,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new Y_(i,S,b,s),c.push(C),u.set(S,C)),C}function v(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:M}}function j_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=o(d,f,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||Q_),n.length>1&&n.sort(f||jp),s.length>1&&s.sort(f||jp)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function tb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qp,i.set(n,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function eb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new zt};break;case"SpotLight":e={position:new L,direction:new L,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function nb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ib=0;function sb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rb(i){let t=new eb,e=nb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new jt,a=new jt;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,M=0,b=0,S=0,C=0,R=0;c.sort(sb);for(let N=0,O=c.length;N<O;N++){let D=c[N],G=D.color,J=D.intensity,A=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ls?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*J,h+=G.g*J,d+=G.b*J;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],J);R++}else if(D.isSunLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=W;let ht=q.getViewportCount();for(let V=0;V<ht;V++)n.sunShadowMatrix[x+V]=q.getMatrix(V),n.sunShadowCascade[x+V]=q._cascadeData[V];x+=ht,p++}n.sun[f]=k,f++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=k,g++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(G).multiplyScalar(J),k.distance=A,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[y]=k;let q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=q.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=W,b++}y++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(G).multiplyScalar(J),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=k,_++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=k,m++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(J),k.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[v]=k,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==M||I.numSpotShadows!==b||I.numSpotMaps!==S||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=M,I.numSpotShadows=b,I.numSpotMaps=S,I.numLightProbes=R,n.version=ib++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function tm(i){let t=new rb(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ab(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tm(i),t.set(s,[o])):r>=a.length?(o=new tm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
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
}`,cb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],hb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],em=new jt,xo=new L,Pu=new L;function ub(i,t,e){let n=new Es,s=new ut,r=new ut,a=new Le,o=new jl,l=new Ql,c={},u=e.maxTextureSize,h={[Ps]:Sn,[Sn]:Ps,[mn]:mn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:ob,fragmentShader:lb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===dc&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ar),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=M.length;D<G;D++){let J=M[D],A=J.shadow;if(A===void 0){Zt("WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let W=A.getFrameExtents();s.multiply(W),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,A.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=k,A.map===null||O===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===jr){if(J.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ke(s.x,s.y,{format:Ls,type:xi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),A.map.texture.name=J.name+".shadowMap",A.map.depthTexture=new Pi(s.x,s.y,li),A.map.depthTexture.name=J.name+".shadowMapDepth",A.map.depthTexture.format=is,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn}else J.isPointLight?(A.map=new ea(s.x),A.map.depthTexture=new Ga(s.x,Di)):(A.map=new Ke(s.x,s.y),A.map.depthTexture=new Pi(s.x,s.y,Di)),A.map.depthTexture.name=J.name+".shadowMap",A.map.depthTexture.format=is,this.type===ro?(A.map.depthTexture.compareFunction=k?pu:fu,A.map.depthTexture.minFilter=Mn,A.map.depthTexture.magFilter=Mn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let q=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();J.isPointLight!==!0&&A.updateMatrices(J,S);let j=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let ht=0;ht<q;ht++){let V=A.getCamera(ht);if(J.isPointLight){let U=A.camera,K=A.matrix,tt=J.distance||U.far;tt!==U.far&&(U.far=tt,U.updateProjectionMatrix()),xo.setFromMatrixPosition(J.matrixWorld),U.position.copy(xo),Pu.copy(U.position),Pu.add(cb[ht]),U.up.copy(hb[ht]),U.lookAt(Pu),U.updateMatrixWorld(),K.makeTranslation(-xo.x,-xo.y,-xo.z),em.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),A._frustum.setFromProjectionMatrix(em,U.coordinateSystem,U.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(A.map),i.clear());let U=A.getViewport(ht);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}n=A.getFrustum(ht),v(b,S,V,J,j,this.type)}A.isPointLightShadow!==!0&&this.type===jr&&y(A,S),A.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,I)};function y(M,b){let S=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ke(s.x,s.y,{format:Ls,type:xi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,f,x,null)}function _(M,b,S,C){let R=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=R.uuid,O=b.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let G=D[O];G===void 0&&(G=R.clone(),D[O]=G,b.addEventListener("dispose",w)),R=G}if(R.visible=b.visible,R.wireframe=b.wireframe,C===jr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:h[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=S}return R}function v(M,b,S,C,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===jr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),G=M.material;if(Array.isArray(G)){let J=D.groups;for(let A=0,W=J.length;A<W;A++){let k=J[A],q=G[k.materialIndex];if(q&&q.visible){let j=_(M,q,C,I);M.onBeforeShadow(i,M,b,S,D,j,k),i.renderBufferDirect(S,null,D,j,M,k),M.onAfterShadow(i,M,b,S,D,j,k)}}}else if(G.visible){let J=_(M,G,C,I);M.onBeforeShadow(i,M,b,S,D,J,null),i.renderBufferDirect(S,null,D,J,M,null),M.onAfterShadow(i,M,b,S,D,J,null)}}let O=M.children;for(let D=0,G=O.length;D<G;D++)v(O[D],b,S,C,R,I)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function db(i,t){function e(){let F=!1,at=new Le,nt=null,Mt=new Le(0,0,0,0);return{setMask:function(gt){nt!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),nt=gt)},setLocked:function(gt){F=gt},setClear:function(gt,_t,Wt,ue,ft){ft===!0&&(gt*=ue,_t*=ue,Wt*=ue),at.set(gt,_t,Wt,ue),Mt.equals(at)===!1&&(i.clearColor(gt,_t,Wt,ue),Mt.copy(at))},reset:function(){F=!1,nt=null,Mt.set(-1,0,0,0)}}}function n(){let F=!1,at=!1,nt=null,Mt=null,gt=null;return{setReversed:function(_t){if(at!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),at=_t;let ue=gt;gt=null,this.setClear(ue)}},getReversed:function(){return at},setTest:function(_t){_t?it(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!F&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(at&&(_t=Tp[_t]),Mt!==_t){switch(_t){case Pl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=_t}},setLocked:function(_t){F=_t},setClear:function(_t){gt!==_t&&(gt=_t,at&&(_t=1-_t),i.clearDepth(_t))},reset:function(){F=!1,nt=null,Mt=null,gt=null,at=!1}}}function s(){let F=!1,at=null,nt=null,Mt=null,gt=null,_t=null,Wt=null,ue=null,ft=null;return{setTest:function(qt){F||(qt?it(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(qt){at!==qt&&!F&&(i.stencilMask(qt),at=qt)},setFunc:function(qt,ce,Ct){(nt!==qt||Mt!==ce||gt!==Ct)&&(i.stencilFunc(qt,ce,Ct),nt=qt,Mt=ce,gt=Ct)},setOp:function(qt,ce,Ct){(_t!==qt||Wt!==ce||ue!==Ct)&&(i.stencilOp(qt,ce,Ct),_t=qt,Wt=ce,ue=Ct)},setLocked:function(qt){F=qt},setClear:function(qt){ft!==qt&&(i.clearStencil(qt),ft=qt)},reset:function(){F=!1,at=null,nt=null,Mt=null,gt=null,_t=null,Wt=null,ue=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,_=null,v=null,w=null,M=null,b=null,S=new zt(0,0,0),C=0,R=!1,I=null,N=null,O=null,D=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),A=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),A=W>=2);let q=null,j={},ht=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),U=new Le().fromArray(ht),K=new Le().fromArray(V);function tt(F,at,nt,Mt){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(F,_t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<nt;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(at+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Or),Lt(!1),At(Z0),it(i.CULL_FACE),xt(ar);function it(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function pt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function oe(F,at){return d[F]!==at?(i.bindFramebuffer(F,at),d[F]=at,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ut(F,at){let nt=p,Mt=!1;if(F){nt=f.get(at),nt===void 0&&(nt=[],f.set(at,nt));let gt=F.textures;if(nt.length!==gt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=gt.length;_t<Wt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=gt.length,Mt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(nt)}function le(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let fe={[or]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};fe[Kf]=i.MIN,fe[Jf]=i.MAX;let ot={[pc]:i.ZERO,[jf]:i.ONE,[mc]:i.SRC_COLOR,[j0]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[tp]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Q0]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[op]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(F,at,nt,Mt,gt,_t,Wt,ue,ft,qt){if(F===ar){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),F!==fc){if(F!==m||qt!==R){if((y!==or||w!==or)&&(i.blendEquation(i.FUNC_ADD),y=or,w=or),qt)switch(F){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case K0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case J0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",F);break}else switch(F){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case K0:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case J0:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",F);break}_=null,v=null,M=null,b=null,S.set(0,0,0),C=0,m=F,R=qt}return}gt=gt||at,_t=_t||nt,Wt=Wt||Mt,(at!==y||gt!==w)&&(i.blendEquationSeparate(fe[at],fe[gt]),y=at,w=gt),(nt!==_||Mt!==v||_t!==M||Wt!==b)&&(i.blendFuncSeparate(ot[nt],ot[Mt],ot[_t],ot[Wt]),_=nt,v=Mt,M=_t,b=Wt),(ue.equals(S)===!1||ft!==C)&&(i.blendColor(ue.r,ue.g,ue.b,ft),S.copy(ue),C=ft),m=F,R=!1}function mt(F,at){F.side===mn?pt(i.CULL_FACE):it(i.CULL_FACE);let nt=F.side===Sn;at&&(nt=!nt),Lt(nt),F.blending===Is&&F.transparent===!1?xt(ar):xt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Mt=F.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function At(F){F!==qf?(it(i.CULL_FACE),F!==N&&(F===Z0?i.cullFace(i.BACK):F===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),N=F}function ae(F){F!==O&&(A&&i.lineWidth(F),O=F)}function Vt(F,at,nt){F?(it(i.POLYGON_OFFSET_FILL),(D!==at||G!==nt)&&(D=at,G=nt,a.getReversed()&&(at=-at,nt=-nt),i.polygonOffset(at,nt))):pt(i.POLYGON_OFFSET_FILL)}function xe(F){F?it(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ve(F){F===void 0&&(F=i.TEXTURE0+J-1),q!==F&&(i.activeTexture(F),q=F)}function Ie(F,at,nt){nt===void 0&&(q===null?nt=i.TEXTURE0+J-1:nt=q);let Mt=j[nt];Mt===void 0&&(Mt={type:void 0,texture:void 0},j[nt]=Mt),(Mt.type!==F||Mt.texture!==at)&&(q!==nt&&(i.activeTexture(nt),q=nt),i.bindTexture(F,at||ct[F]),Mt.type=F,Mt.texture=at)}function H(){let F=j[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function on(){try{i.compressedTexImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function He(){try{i.texSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function wt(){try{i.texSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function rn(){try{i.compressedTexSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function ee(){try{i.texStorage2D(...arguments)}catch(F){te("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){te("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function Y(){try{i.texImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function dt(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function lt(F,at){h[F]!==at&&(i.pixelStorei(F,at),h[F]=at)}function vt(F){U.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function Tt(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function st(F,at){let nt=c.get(at);nt===void 0&&(nt=new WeakMap,c.set(at,nt));let Mt=nt.get(F);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,F.name),i.uniformBlockBinding(at,Mt,Mt),nt.set(F,Mt))}function rt(F,at,nt){let gt=c.get(at).get(F);l[gt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,nt),l[gt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,j={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,_=null,v=null,w=null,M=null,b=null,S=new zt(0,0,0),C=0,R=!1,I=null,N=null,O=null,D=null,G=null,U.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:pt,bindFramebuffer:oe,drawBuffers:Ut,useProgram:le,setBlending:xt,setMaterial:mt,setFlipSided:Lt,setCullFace:At,setLineWidth:ae,setPolygonOffset:Vt,setScissorTest:xe,activeTexture:ve,bindTexture:Ie,unbindTexture:H,compressedTexImage2D:on,compressedTexImage3D:pe,texImage2D:T,texImage3D:Y,pixelStorei:lt,getParameter:dt,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:ee,texStorage3D:P,texSubImage2D:He,texSubImage3D:wt,compressedTexSubImage2D:rn,compressedTexSubImage3D:Yt,scissor:vt,viewport:Tt,reset:bt}}function fb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):La("canvas")}function y(P,T,Y){let dt=1,lt=ee(P);if((lt.width>Y||lt.height>Y)&&(dt=Y/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let vt=Math.floor(dt*lt.width),Tt=Math.floor(dt*lt.height);d===void 0&&(d=m(vt,Tt));let st=T?m(vt,Tt):d;return st.width=vt,st.height=Tt,st.getContext("2d").drawImage(P,0,0,vt,Tt),Zt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+Tt+")."),st}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,Y,dt,lt,vt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8),Y===i.UNSIGNED_SHORT&&Tt&&(st=Tt.R16_EXT),Y===i.SHORT&&Tt&&(st=Tt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8),Y===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RG16_EXT),Y===i.SHORT&&Tt&&(st=Tt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGB16_EXT),Y===i.SHORT&&Tt&&(st=Tt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),T===i.RGBA){let rt=vt?Ia:Me.getTransfer(lt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=rt===Fe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGBA16_EXT),Y===i.SHORT&&Tt&&(st=Tt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(P,T){let Y;return P?T===null||T===Di||T===hr?Y=i.DEPTH24_STENCIL8:T===li?Y=i.DEPTH32F_STENCIL8:T===Qr&&(Y=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===hr?Y=i.DEPTH_COMPONENT24:T===li?Y=i.DEPTH_COMPONENT32F:T===Qr&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(P){O(P.target)}function N(P){D(P.target)}function O(P){P.removeEventListener("dispose",I),R(P),J(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",N),R(P),W(P)}function G(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):O(T))}p.clear(),h.clear()}function J(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,dt=f.get(Y);if(dt){let lt=dt[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(P),Object.keys(dt).length===0&&f.delete(Y)}n.remove(P)}function A(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Y=P.source,dt=f.get(Y);delete dt[T.__cacheKey],a.memory.textures--}function W(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&O(Y),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let vt=0;vt<T.__webglFramebuffer[lt].length;vt++)i.deleteFramebuffer(T.__webglFramebuffer[lt][vt]);else i.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[lt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=P.textures;for(let lt=0,vt=dt.length;lt<vt;lt++){let Tt=n.get(dt[lt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(P)}let k=0;function q(){k=0}function j(){return k}function ht(P){k=P}function V(){let P=k;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function U(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function K(P,T){let Y=n.get(P);if(P.isVideoTexture&&rn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let dt=P.image;if(dt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function tt(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function ct(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function it(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Lt(Y,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let pt={[ws]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},oe={[bn]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ut={[gp]:i.NEVER,[mu]:i.ALWAYS,[xp]:i.LESS,[fu]:i.LEQUAL,[yp]:i.EQUAL,[pu]:i.GEQUAL,[vp]:i.GREATER,[_p]:i.NOTEQUAL};function le(P,T){if(T.type===li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===yc||T.magFilter===lo||T.magFilter===gi||T.minFilter===Mn||T.minFilter===yc||T.minFilter===lo||T.minFilter===gi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,oe[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==lo&&T.minFilter!==gi||T.type===li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let dt=T.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let vt=U(T);if(vt!==P.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[vt].usedTimes++;let Tt=lt[P.__cacheKey];Tt!==void 0&&(lt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&A(T)),P.__cacheKey=vt,P.__webglTexture=lt[vt].texture}return Y}function ot(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function xt(P,T,Y,dt){let vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,dt,T.data);else{vt.sort((F,at)=>F.start-at.start);let Tt=0;for(let F=1;F<vt.length;F++){let at=vt[Tt],nt=vt[F],Mt=at.start+at.count,gt=ot(nt.start,T.width,4),_t=ot(at.start,T.width,4);nt.start<=Mt+1&&gt===_t&&ot(nt.start+nt.count-1,T.width,4)===gt?at.count=Math.max(at.count,nt.start+nt.count-at.start):(++Tt,vt[Tt]=nt)}vt.length=Tt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,at=vt.length;F<at;F++){let nt=vt[F],Mt=Math.floor(nt.start/4),gt=Math.ceil(nt.count/4),_t=Mt%T.width,Wt=Math.floor(Mt/T.width),ue=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Wt,ue,ft,Y,dt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function mt(P,T,Y){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=fe(P,T),vt=T.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+Y);let Tt=n.get(vt);if(vt.version!==Tt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=Me.getPrimaries(Me.workingColorSpace),qt=T.colorSpace===Ni?null:Me.getPrimaries(T.colorSpace),ce=T.colorSpace===Ni||ft===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=y(T.image,!1,s.maxTextureSize);rt=Yt(T,rt);let bt=r.convert(T.format,T.colorSpace),F=r.convert(T.type),at=M(T.internalFormat,bt,F,T.normalized,T.colorSpace,T.isVideoTexture);le(dt,T);let nt,Mt=T.mipmaps,gt=T.isVideoTexture!==!0,_t=Tt.__version===void 0||lt===!0,Wt=vt.dataReady,ue=S(T,rt);if(T.isDepthTexture)at=b(T.format===as,T.type),_t&&(gt?e.texStorage2D(i.TEXTURE_2D,1,at,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,bt,F,null));else if(T.isDataTexture)if(Mt.length>0){gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,at,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)nt=Mt[ft],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,F,nt.data):e.texImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,bt,F,nt.data);T.generateMipmaps=!1}else gt?(_t&&e.texStorage2D(i.TEXTURE_2D,ue,at,rt.width,rt.height),Wt&&xt(T,rt,bt,F)):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,bt,F,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,at,Mt[0].width,Mt[0].height,rt.depth);for(let ft=0,qt=Mt.length;ft<qt;ft++)if(nt=Mt[ft],T.format!==jn)if(bt!==null)if(gt){if(Wt)if(T.layerUpdates.size>0){let ce=Su(nt.width,nt.height,T.format,T.type);for(let Ct of T.layerUpdates){let Ue=nt.data.subarray(Ct*ce/nt.data.BYTES_PER_ELEMENT,(Ct+1)*ce/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Ct,nt.width,nt.height,1,bt,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,bt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,at,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,bt,F,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,at,nt.width,nt.height,rt.depth,0,bt,F,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,at,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)nt=Mt[ft],T.format!==jn?bt!==null?gt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,nt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,bt,F,nt.data):e.texImage2D(i.TEXTURE_2D,ft,at,nt.width,nt.height,0,bt,F,nt.data)}else if(T.isDataArrayTexture)if(gt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,at,rt.width,rt.height,rt.depth),Wt)if(T.layerUpdates.size>0){let ft=Su(rt.width,rt.height,T.format,T.type);for(let qt of T.layerUpdates){let ce=rt.data.subarray(qt*ft/rt.data.BYTES_PER_ELEMENT,(qt+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,rt.width,rt.height,1,bt,F,ce)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,F,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,rt.width,rt.height,rt.depth,0,bt,F,rt.data);else if(T.isData3DTexture)gt?(_t&&e.texStorage3D(i.TEXTURE_3D,ue,at,rt.width,rt.height,rt.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,F,rt.data)):e.texImage3D(i.TEXTURE_3D,0,at,rt.width,rt.height,rt.depth,0,bt,F,rt.data);else if(T.isFramebufferTexture){if(_t)if(gt)e.texStorage2D(i.TEXTURE_2D,ue,at,rt.width,rt.height);else{let ft=rt.width,qt=rt.height;for(let ce=0;ce<ue;ce++)e.texImage2D(i.TEXTURE_2D,ce,at,ft,qt,0,bt,F,null),ft>>=1,qt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),rt.parentNode!==ft){ft.appendChild(rt),h.add(T),ft.onpaint=qt=>{let ce=qt.changedElements;for(let Ct of h)ce.includes(Ct.image)&&(Ct.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let ce=i.RGBA,Ct=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Ct,Ue,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(gt&&_t){let ft=ee(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ue,at,ft.width,ft.height)}for(let ft=0,qt=Mt.length;ft<qt;ft++)nt=Mt[ft],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,F,nt):e.texImage2D(i.TEXTURE_2D,ft,at,bt,F,nt);T.generateMipmaps=!1}else if(gt){if(_t){let ft=ee(rt);e.texStorage2D(i.TEXTURE_2D,ue,at,ft.width,ft.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,F,rt)}else e.texImage2D(i.TEXTURE_2D,0,at,bt,F,rt);_(T)&&T.mipmapsAutoUpdate===!0&&v(dt),Tt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Lt(P,T,Y){if(T.image.length!==6)return;let dt=fe(P,T),lt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let vt=n.get(lt);if(lt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Y);let Tt=Me.getPrimaries(Me.workingColorSpace),st=T.colorSpace===Ni?null:Me.getPrimaries(T.colorSpace),rt=T.colorSpace===Ni||Tt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,at=[];for(let Ct=0;Ct<6;Ct++)!bt&&!F?at[Ct]=y(T.image[Ct],!0,s.maxCubemapSize):at[Ct]=F?T.image[Ct].image:T.image[Ct],at[Ct]=Yt(T,at[Ct]);let nt=at[0],Mt=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),_t=M(T.internalFormat,Mt,gt,T.normalized,T.colorSpace),Wt=T.isVideoTexture!==!0,ue=vt.__version===void 0||dt===!0,ft=lt.dataReady,qt=S(T,nt);le(i.TEXTURE_CUBE_MAP,T);let ce;if(T.isDepthTexture){if(_t=b(T.format===as,T.type),ue)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,nt.width,nt.height,0,Mt,gt,null)}else if(bt){Wt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){ce=at[Ct].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){let yn=ce[Ue];T.format!==jn?Mt!==null?Wt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue,0,0,yn.width,yn.height,Mt,yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue,_t,yn.width,yn.height,0,yn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue,0,0,yn.width,yn.height,Mt,gt,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue,_t,yn.width,yn.height,0,Mt,gt,yn.data)}}}else{if(ce=T.mipmaps,Wt&&ue){ce.length>0&&qt++;let Ct=ee(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(F){Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,at[Ct].width,at[Ct].height,Mt,gt,at[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,at[Ct].width,at[Ct].height,0,Mt,gt,at[Ct].data);for(let Ue=0;Ue<ce.length;Ue++){let gs=ce[Ue].image[Ct].image;Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue+1,0,0,gs.width,gs.height,Mt,gt,gs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue+1,_t,gs.width,gs.height,0,Mt,gt,gs.data)}}else{Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,gt,at[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,Mt,gt,at[Ct]);for(let Ue=0;Ue<ce.length;Ue++){let yn=ce[Ue];Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue+1,0,0,Mt,gt,yn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ue+1,_t,Mt,gt,yn.image[Ct])}}}_(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function At(P,T,Y,dt,lt,vt){let Tt=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),rt=M(Y.internalFormat,Tt,st,Y.normalized,Y.colorSpace),bt=n.get(T),F=n.get(Y);if(F.__renderTarget=T,!bt.__hasExternalTextures){let at=Math.max(1,T.width>>vt),nt=Math.max(1,T.height>>vt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,rt,at,nt,T.depth,0,Tt,st,null):e.texImage2D(lt,vt,rt,at,nt,0,Tt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,F.__webglTexture,0,He(T)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,F.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let dt=T.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,vt=b(T.stencilBuffer,lt),Tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),vt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,P)}else{let dt=T.textures;for(let lt=0;lt<dt.length;lt++){let vt=dt[lt],Tt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),rt=M(vt.internalFormat,Tt,st,vt.normalized,vt.colorSpace);wt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),rt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,T,Y){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(T.depthTexture);lt.__renderTarget=T;let vt=dt?T.depthTexture.image[0]:T.depthTexture.image;(!lt.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),dt?it(T.depthTexture,0):K(T.depthTexture,0);let Tt=lt.__webglTexture,st=He(T),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,bt=T.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===is)wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,Tt,0);else if(T.depthTexture.format===as)wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=dt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Vt(T.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?Vt(T.__webglFramebuffer[0],P,0):Vt(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),ae(T.__webglDepthbuffer[dt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ae(T.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,T,Y){let dt=n.get(P);T!==void 0&&At(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&xe(P)}function Ie(P){let T=P.texture,Y=n.get(P),dt=n.get(T);P.addEventListener("dispose",N),C(P);let lt=P.textures,vt=P.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,a.memory.textures++),vt){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let rt=0;rt<T.mipmaps.length;rt++)Y.__webglFramebuffer[st][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let st=0,rt=lt.length;st<rt;st++){let bt=n.get(lt[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){let rt=lt[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let bt=r.convert(rt.format,rt.colorSpace),F=r.convert(rt.type),at=M(rt.internalFormat,bt,F,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),nt=He(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)At(Y.__webglFramebuffer[st][rt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else At(Y.__webglFramebuffer[st],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let st=0,rt=lt.length;st<rt;st++){let bt=lt[st],F=n.get(bt),at=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,F.__webglTexture),le(at,bt),At(Y.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+st,at,0),_(bt)&&v(at)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),le(st,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)At(Y.__webglFramebuffer[rt],P,T,i.COLOR_ATTACHMENT0,st,rt);else At(Y.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,st,0);_(T)?v(st):T.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&xe(P)}function H(P){let T=P.textures;for(let Y=0,dt=T.length;Y<dt;Y++){let lt=T[Y];if(_(lt)&&lt.mipmapsAutoUpdate===!0){let vt=w(P),Tt=n.get(lt).__webglTexture;e.bindTexture(vt,Tt),v(vt),e.unbindTexture()}}}let on=[];function pe(P){if(P.samples>0){if(wt(P)===!1){let T=P.textures,Y=P.width,dt=P.height,lt=i.COLOR_BUFFER_BIT,vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(P),st=T.length>1;if(st)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let F=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,lt,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&on.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let F=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function He(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rn(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Yt(P,T){let Y=P.colorSpace,dt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Pa&&Y!==Ni&&(Me.getTransfer(Y)===Fe?(dt!==jn||lt!==an)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),T}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=ht,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=it,this.rebindTextures=ve,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=At,this.useMultisampledRTT=wt,this.dispose=G}function pb(i,t){function e(n,s=Ni){let r,a=Me.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===jn)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===po||n===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Ic)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Uc||n===Oc||n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===th||n===mo||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Uu,m={},y=e.getContextAttributes(),_=null,v=null,w=[],M=[],b=new ut,S=null,C=null,R=new nn;R.viewport=new Le;let I=new nn;I.viewport=new Le;let N=[R,I],O=new hc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=w[U];return K===void 0&&(K=new Gr,w[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=w[U];return K===void 0&&(K=new Gr,w[U]=K),K.getGripSpace()},this.getHand=function(U){let K=w[U];return K===void 0&&(K=new Gr,w[U]=K),K.getHandSpace()};function J(U){let K=M.indexOf(U.inputSource);if(K===-1)return;let tt=w[K];tt!==void 0&&(tt.update(U.inputSource,U.frame,c||a),tt.dispatchEvent({type:U.type,data:U.inputSource}))}function A(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",W);for(let U=0;U<w.length;U++){let K=M[U];K!==null&&(M[U]=null,w[U].disconnect(K))}D=null,G=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(_),f=null,d=null,h=null,s=null,v=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),C!==null){let U=C.camera;U.fov=C.fov,U.zoom=C.zoom,U.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",A),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?as:is,ct=y.stencil?hr:Di);let pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ke(d.textureWidth,d.textureHeight,{format:jn,type:an,depthTexture:new Pi(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ke(f.framebufferWidth,f.framebufferHeight,{format:jn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(U){for(let K=0;K<U.removed.length;K++){let tt=U.removed[K],ct=M.indexOf(tt);ct>=0&&(M[ct]=null,w[ct].disconnect(tt))}for(let K=0;K<U.added.length;K++){let tt=U.added[K],ct=M.indexOf(tt);if(ct===-1){for(let pt=0;pt<w.length;pt++)if(pt>=M.length){M.push(tt),ct=pt;break}else if(M[pt]===null){M[pt]=tt,ct=pt;break}if(ct===-1)break}let it=w[ct];it&&it.connect(tt)}}function k(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let K=U.near,tt=U.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),O.near=I.near=R.near=K,O.far=I.far=R.far=tt,(D!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,G=O.far),O.layers.mask=U.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let ct=U.parent,it=O.cameras;k(O,ct);for(let pt=0;pt<it.length;pt++)k(it[pt],ct);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&U.isPerspectiveCamera&&(C={camera:U,fov:U.fov,zoom:U.zoom}),q(U,O,ct)};function q(U,K,tt){tt===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(tt.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Bl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(U){return m[U]};let j=null;function ht(U,K){if(u=K.getViewerPose(c||a),p=K,u!==null){let tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ct=!1;tt.length!==O.cameras.length&&(O.cameras.length=0,ct=!0);for(let Ut=0;Ut<tt.length;Ut++){let le=tt[Ut],fe=null;if(f!==null)fe=f.getViewport(le);else{let xt=h.getViewSubImage(d,le);fe=xt.viewport,Ut===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let ot=N[Ut];ot===void 0&&(ot=new nn,ot.layers.enable(Ut),ot.viewport=new Le,N[Ut]=ot),ot.matrix.fromArray(le.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(le.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(fe.x,fe.y,fe.width,fe.height),Ut===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ct===!0&&O.cameras.push(ot)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ut=h.getDepthInformation(tt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Ut=0;Ut<tt.length;Ut++){let le=tt[Ut].camera;if(le){let fe=m[le];fe||(fe=new Va,m[le]=fe);let ot=h.getCameraImage(le);fe.sourceTexture=ot}}}}for(let tt=0;tt<w.length;tt++){let ct=M[tt],it=w[tt];ct!==null&&it!==void 0&&it.update(ct,K,c||a)}j&&j(U,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let V=new nm;V.setAnimationLoop(ht),this.setAnimationLoop=function(U){j=U},this.dispose=function(){}}},xb=new jt,dm=new ne;dm.set(-1,0,0,0,1,0,0,0,1);function yb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_u(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vb(i,t,e,n){let s={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,_){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,b=v.length;M<b;M++){let S=v[M];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],M,C,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,_,v,w){if(d(y,_,v,w)===!0){let M=y.__offset,b=y.value;if(Array.isArray(b)){let S=0;for(let C=0;C<b.length;C++){let R=b[C],I=x(R,!0);h(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function d(y,_,v,w){let M=y.value,b=_+"_"+v;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],C=!1;for(let R=0;R<M.length;R++)f(M[R],S,R)===!0&&(C=!0);return C}return f(M,w,b)}function f(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let w=_[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let b=0,S=_.length;b<S;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,I=C.length;R<I;R++){let N=C[R],O=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(_[b])||Array.isArray(N.value),G=v;for(let A=0,W=O.length;A<W;A++){let k=O[A],q=x(k,D),j=v%w,ht=j%q.boundary,V=j+ht;v+=ht,V!==0&&w-V<q.storage&&(v+=w-V),A===0&&(G=v),v+=q.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((v-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let M=v%w;return M>0&&(v+=w-M),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function bb(){return Wi===null&&(Wi=new Ts(_b,16,16,Ls,xi),Wi.name="DFG_LUT",Wi.minFilter=Mn,Wi.magFilter=Mn,Wi.wrapS=Nn,Wi.wrapT=Nn,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var sh=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Tc,wc,Sc]),m=new Set([an,Di,Qr,hr,_c,bc]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,O=null,D=null,G=null;this._outputColorSpace=en;let J=0,A=0,W=null,k=-1,q=null,j=new Le,ht=new Le,V=null,U=new zt(0),K=0,tt=e.width,ct=e.height,it=1,pt=null,oe=null,Ut=new Le(0,0,tt,ct),le=new Le(0,0,tt,ct),fe=!1,ot=new Es,xt=new Vl,mt=!1,Lt=!1,At=new jt,ae=new L,Vt=new Le,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ie(){return W===null?it:1}let H=n;function on(E,B){return e.getContext(E,B)}let pe,He,wt,rn,Yt,ee,P,T,Y,dt,lt,vt,Tt,st,rt,bt,F,at,nt,Mt,gt,_t,Wt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),H===null){let B="webgl2";if(H=on(B,E),H===null)throw on(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),te("WebGLRenderer: "+E.message),E}function ue(){pe=new L2(H),pe.init(),gt=new pb(H,pe),He=new b2(H,pe,t,gt),wt=new db(H,pe),He.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),O=H.createFramebuffer(),D=H.createFramebuffer(),G=H.createFramebuffer(),rn=new k2(H),Yt=new j_,ee=new fb(H,pe,wt,Yt,He,gt,rn),P=new I2(R),T=new Ux(H),_t=new v2(H,T),Y=new D2(H,T,rn,_t),dt=new U2(H,Y,T,_t,rn),at=new F2(H,He,ee),rt=new M2(Yt),lt=new J_(R,P,pe,He,_t,rt),vt=new yb(R,Yt),Tt=new tb,st=new ab(pe),F=new y2(R,P,wt,dt,p,l),bt=new ub(R,dt,He),Wt=new vb(H,rn,He,wt),nt=new _2(H,pe,rn),Mt=new N2(H,pe,rn),rn.programs=lt.programs,R.capabilities=He,R.extensions=pe,R.properties=Yt,R.renderLists=Tt,R.shadowMap=bt,R.state=wt,R.info=rn}x!==an&&(C=new B2(x,e.width,e.height,o,s,r));let ft=new Ou(R,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(E){E!==void 0&&(it=E,this.setSize(tt,ct,!1))},this.getSize=function(E){return E.set(tt,ct)},this.setSize=function(E,B,Q=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=E,ct=B,e.width=Math.floor(E*it),e.height=Math.floor(B*it),Q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(tt*it,ct*it).floor()},this.setDrawingBufferSize=function(E,B,Q){tt=E,ct=B,it=Q,e.width=Math.floor(E*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===an){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,B,Q,$){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,B,Q,$),wt.viewport(j.copy(Ut).multiplyScalar(Ie()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,B,Q,$){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,B,Q,$),wt.scissor(ht.copy(le).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){wt.setScissorTest(fe=E)},this.setOpaqueSort=function(E){pt=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Q=!0){let $=0;if(E){let Z=!1;if(W!==null){let Et=W.texture.format;Z=g.has(Et)}if(Z){let Et=W.texture.type,Ft=m.has(Et),St=F.getClearColor(),It=F.getClearAlpha(),Gt=St.r,se=St.g,_e=St.b;Ft?(y[0]=Gt,y[1]=se,y[2]=_e,y[3]=It,H.clearBufferuiv(H.COLOR,0,y)):(_[0]=Gt,_[1]=se,_[2]=_e,_[3]=It,H.clearBufferiv(H.COLOR,0,_))}else $|=H.COLOR_BUFFER_BIT}B&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),F.dispose(),Tt.dispose(),st.dispose(),ee.dispose(),Yt.dispose(),P.dispose(),dt.dispose(),Y.dispose(),_t.dispose(),Wt.dispose(),lt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Jd),ft.removeEventListener("sessionend",jd),Vs.stop()};function qt(E){E.preventDefault(),xu("WebGLRenderer: Context Lost."),I=!0}function ce(){xu("WebGLRenderer: Context Restored."),I=!1;let E=rn.autoReset,B=bt.enabled,Q=bt.autoUpdate,$=bt.needsUpdate,Z=bt.type;ue(),rn.autoReset=E,bt.enabled=B,bt.autoUpdate=Q,bt.needsUpdate=$,bt.type=Z}function Ct(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ue(E){let B=E.target;B.removeEventListener("dispose",Ue),yn(B)}function yn(E){gs(E),Yt.remove(E)}function gs(E){let B=Yt.get(E).programs;B!==void 0&&(B.forEach(function(Q){lt.releaseProgram(Q)}),E.isShaderMaterial&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Q,$,Z,Et){B===null&&(B=xe);let Ft=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=f1(E,B,Q,$,Z);wt.setMaterial($,Ft);let It=Q.index,Gt=1;if($.wireframe===!0){if(It=Y.getWireframeAttribute(Q),It===void 0)return;Gt=2}let se=Q.drawRange,_e=Q.attributes.position,Ot=se.start*Gt,be=(se.start+se.count)*Gt;Et!==null&&(Ot=Math.max(Ot,Et.start*Gt),be=Math.min(be,(Et.start+Et.count)*Gt)),It!==null?(Ot=Math.max(Ot,0),be=Math.min(be,It.count)):_e!=null&&(Ot=Math.max(Ot,0),be=Math.min(be,_e.count));let ln=be-Ot;if(ln<0||ln===1/0)return;_t.setup(Z,$,St,Q,It);let Xe,Ge=nt;if(It!==null&&(Xe=T.get(It),Ge=Mt,Ge.setIndex(Xe)),Z.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*Ie()),Ge.setMode(H.LINES)):Ge.setMode(H.TRIANGLES);else if(Z.isLine){let Pn=$.linewidth;Pn===void 0&&(Pn=1),wt.setLineWidth(Pn*Ie()),Z.isLineSegments?Ge.setMode(H.LINES):Z.isLineLoop?Ge.setMode(H.LINE_LOOP):Ge.setMode(H.LINE_STRIP)}else Z.isPoints?Ge.setMode(H.POINTS):Z.isSprite&&Ge.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Pn=Z._multiDrawStarts,Bt=Z._multiDrawCounts,qn=Z._multiDrawCount,De=It?T.get(It).bytesPerElement:1,Ws=Yt.get($).currentProgram.getUniforms();for(let In=0;In<qn;In++)Ws.setValue(H,"_gl_DrawID",In),Ge.render(Pn[In]/De,Bt[In])}else if(Z.isInstancedMesh)Ge.renderInstances(Ot,ln,Z.count);else if(Q.isInstancedBufferGeometry){let Pn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Bt=Math.min(Q.instanceCount,Pn);Ge.renderInstances(Ot,ln,Bt)}else Ge.render(Ot,ln)};function Kd(E,B,Q,$){N!==null&&E.isNodeMaterial&&N.setObject($,E),mt===!0&&rt.setState(E,Q,!1),E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,xa(E,B,$),E.side=Ps,E.needsUpdate=!0,xa(E,B,$),E.side=mn):xa(E,B,$)}this.compile=function(E,B,Q=null){Q===null&&(Q=E),N!==null&&N.renderStart(E,B,Q),M=st.get(Q),M.init(B),S.push(M),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),E!==Q&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Lt=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,Lt),mt===!0&&rt.setGlobalState(this.clippingPlanes,B),N!==null&&bt.render(M.state.shadowsArray,Q,B);let $=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let St=Et[Ft];Kd(St,Q,B,Z),$.add(St)}else Kd(Et,Q,B,Z),$.add(Et)}),M=S.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(E,B,Q=null){let $=this.compile(E,B,Q);return new Promise(Z=>{function Et(){if($.forEach(function(Ft){let It=Yt.get(Ft).currentProgram;(It===void 0||It.isReady())&&$.delete(Ft)}),$.size===0){Z(E);return}setTimeout(Et,10)}pe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let o0=null;function u1(E){o0&&o0(E)}function Jd(){Vs.stop()}function jd(){Vs.start()}let Vs=new nm;Vs.setAnimationLoop(u1),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(E){o0=E,ft.setAnimationLoop(E),E===null?Vs.stop():Vs.start()},ft.addEventListener("sessionstart",Jd),ft.addEventListener("sessionend",jd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,B);let Q=ft.enabled===!0&&ft.isPresenting===!0,$=C!==null&&(W===null||Q)&&C.begin(R,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,W),M=st.get(E,S.length),M.init(B),M.state.textureUnits=ee.getTextureUnits(),S.push(M),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xt.setFromArrayCamera(B):ot.setFromProjectionMatrix(At,pi,B.reversedDepth),Lt=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,Lt),w=Tt.get(E,b.length),w.init(),b.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&l0(Ft,B,-1/0,R.sortObjects)}l0(E,B,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(pt,oe),ve=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ve&&F.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&rt.beginShadows();let Z=M.state.shadowsArray;if(bt.render(Z,E,B),mt===!0&&rt.endShadows(),($&&C.hasRenderPass())===!1){let Ft=w.opaque,St=w.transmissive;if(M.setupLights(),B.isArrayCamera){let It=B.cameras;if(St.length>0)for(let Gt=0,se=It.length;Gt<se;Gt++){let _e=It[Gt];tf(Ft,St,E,_e)}ve&&F.render(E);for(let Gt=0,se=It.length;Gt<se;Gt++){let _e=It[Gt];Qd(w,E,_e,_e.viewport)}}else St.length>0&&tf(Ft,St,E,B),ve&&F.render(E),Qd(w,E,B)}W!==null&&A===0&&(ee.updateMultisampleRenderTarget(W),ee.updateRenderTargetMipmap(W)),$&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),_t.resetDefaultState(),k=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],ee.setTextureUnits(M.state.textureUnits),mt===!0&&rt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,N!==null&&N.renderEnd()};function l0(E,B,Q,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ft=B.isArrayCamera?xt:ot;if(!E.frustumCulled||E.intersectsFrustum(Ft)){$&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let St=dt.update(E),It=E.material;It.visible&&w.push(E,St,It,Q,Vt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Ft=B.isArrayCamera?xt:ot;if(!E.frustumCulled||E.intersectsFrustum(Ft)){let St=dt.update(E),It=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Vt.copy(St.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(It)){let Gt=St.groups;for(let se=0,_e=Gt.length;se<_e;se++){let Ot=Gt[se],be=It[Ot.materialIndex];be&&be.visible&&w.push(E,St,be,Q,Vt.z,Ot,B)}}else It.visible&&w.push(E,St,It,Q,Vt.z,null,B)}}}let Et=E.children;for(let Ft=0,St=Et.length;Ft<St;Ft++)l0(Et[Ft],B,Q,$)}function Qd(E,B,Q,$){let{opaque:Z,transmissive:Et,transparent:Ft}=E;M.setupLightsView(Q),mt===!0&&rt.setGlobalState(R.clippingPlanes,Q),$&&wt.viewport(j.copy($)),Z.length>0&&tl(Z,B,Q),Et.length>0&&tl(Et,B,Q),Ft.length>0&&tl(Ft,B,Q),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function tf(E,B,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Ot=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Ke(1,1,{generateMipmaps:!0,type:Ot?xi:an,minFilter:gi,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Et=M.state.transmissionRenderTarget[$.id],Ft=$.viewport||j;Et.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),It=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(U),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),ve&&F.render(Q);let se=R.toneMapping;R.toneMapping=Vi;let _e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),mt===!0&&rt.setGlobalState(R.clippingPlanes,$),tl(E,Q,$),ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let be=0,ln=B.length;be<ln;be++){let Xe=B[be],{object:Ge,geometry:Pn,material:Bt,group:qn}=Xe;if(Bt.side===mn&&Ge.layers.test($.layers)){let De=Bt.side;Bt.side=Sn,Bt.needsUpdate=!0,ef(Ge,Q,$,Pn,Bt,qn),Bt.side=De,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et))}R.setRenderTarget(St,It,Gt),R.setClearColor(U,K),_e!==void 0&&($.viewport=_e),R.toneMapping=se}function tl(E,B,Q){let $=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Et=E.length;Z<Et;Z++){let Ft=E[Z],{object:St,geometry:It,group:Gt}=Ft,se=Ft.material;se.allowOverride===!0&&$!==null&&(se=$),St.layers.test(Q.layers)&&ef(St,B,Q,It,se,Gt)}}function ef(E,B,Q,$,Z,Et){N!==null&&Z.isNodeMaterial&&N.setObject(E,Z),E.onBeforeRender(R,B,Q,$,Z,Et),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(R,B,Q,$,E,Et),Z.transparent===!0&&Z.side===mn&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,$,Z,E,Et),Z.side=Ps,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,$,Z,E,Et),Z.side=mn):R.renderBufferDirect(Q,B,$,Z,E,Et),E.onAfterRender(R,B,Q,$,Z,Et)}function nf(E){let B=0;for(let Q of E)Q.texture!==null&&B++;return B}function xa(E,B,Q){B.isScene!==!0&&(B=xe);let $=Yt.get(E),Z=M.state.lights,Et=M.state.shadowsArray,Ft=Z.state.version,St=lt.getParameters(E,Z.state,Et,B,Q,M.state.lightProbeGridArray),It=lt.getProgramCacheKey(St),Gt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=P.get(E.envMap||$.environment,se),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Ue),Gt=new Map,$.programs=Gt,$.programVariants=new Map);let _e=Gt.get(It);if(_e!==void 0){if($.currentProgram===_e&&$.lightsStateVersion===Ft)return rf(E,St),_e}else St.uniforms=lt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Q,St),E.onBeforeCompile(St,R),_e=lt.acquireProgram(St,It),Gt.set(It,_e),$.uniforms=St.uniforms;let Ot=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=rt.uniform),rf(E,St),$.needsLights=m1(E),$.lightsStateVersion=Ft,$.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.lightProbe.value=Z.state.probe,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=nf(M.state.lightProbeGridArray),$.currentProgram=_e,$.uniformsList=null,_e}function d1(E,B,Q,$,Z){let Et=Yt.get(E),Ft=Et.currentProgram.id+","+$+","+Z,St=Et.programVariants.get(Ft);return St===void 0?(St=xa(E,B,Q),Et.programVariants.set(Ft,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=$,Et.toneMapping=Z),St}function sf(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=ta.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function rf(E,B){let Q=Yt.get(E);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function f1(E,B,Q,$,Z){B.isScene!==!0&&(B=xe),ee.resetTextureUnits();let Et=B.fog,Ft=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,St=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Me.workingColorSpace,It=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Gt=P.get($.envMap||Ft,It),se=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_e=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Q.morphAttributes.position,be=!!Q.morphAttributes.normal,ln=!!Q.morphAttributes.color,Xe=Vi;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=R.toneMapping);let Ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Pn=Ge!==void 0?Ge.length:0,Bt=Yt.get($),qn=M.state.lights;if(mt===!0&&(Lt===!0||E!==q)){let tn=E===q&&$.id===k;rt.setState($,E,tn)}let De=!1,Ws=!1;$.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==qn.state.version||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Gt||$.fog===!0&&Bt.fog!==Et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==rt.numPlanes||Bt.numIntersection!==rt.numIntersection)||Bt.vertexAlphas!==se||Bt.vertexTangents!==_e||Bt.morphTargets!==Ot||Bt.morphNormals!==be||Bt.morphColors!==ln||Bt.morphTargetsCount!==Pn||Bt.numLightProbeGrids!==nf(M.state.lightProbeGridArray)?De=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==Xe)&&(Ws=!0):(De=!0,Bt.__version=$.version);let In=Bt.currentProgram;(De===!0||Ws===!0)&&(In=Ws===!0?d1($,B,Z,St,Xe):xa($,B,Z),N&&$.isNodeMaterial&&N.onUpdateProgram($,In,Bt));let el=!1,xs=!1,Xs=!1,Ee=In.getUniforms(),An=Bt.uniforms;if(wt.useProgram(In.program)&&(el=!0,xs=!0,Xs=!0),$.id!==k&&(k=$.id,xs=!0),el||q!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(H,"projectionMatrix",E.projectionMatrix),Ee.setValue(H,"viewMatrix",E.matrixWorldInverse);let vn=Ee.map.cameraPosition;vn!==void 0&&vn.setValue(H,ae.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Ee.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ee.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,xs=!0,Xs=!0)}if(Bt.needsLights&&(qn.state.sunShadowMap.length>0&&Ee.setValue(H,"sunShadowMap",qn.state.sunShadowMap,ee),qn.state.directionalShadowMap.length>0&&Ee.setValue(H,"directionalShadowMap",qn.state.directionalShadowMap,ee),qn.state.spotShadowMap.length>0&&Ee.setValue(H,"spotShadowMap",qn.state.spotShadowMap,ee),qn.state.pointShadowMap.length>0&&Ee.setValue(H,"pointShadowMap",qn.state.pointShadowMap,ee)),Z.isSkinnedMesh){Ee.setOptional(H,Z,"bindMatrix"),Ee.setOptional(H,Z,"bindMatrixInverse");let tn=Z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ee.setValue(H,"boneTexture",tn.boneTexture,ee))}Z.isBatchedMesh&&(Ee.setOptional(H,Z,"batchingTexture"),Ee.setValue(H,"batchingTexture",Z._matricesTexture,ee),Ee.setOptional(H,Z,"batchingIdTexture"),Ee.setValue(H,"batchingIdTexture",Z._indirectTexture,ee),Ee.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(H,"batchingColorTexture",Z._colorsTexture,ee));let Ti=Q.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&at.update(Z,Q,In),(xs||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,Ee.setValue(H,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=bb()),xs){if(Ee.setValue(H,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&p1(An,Xs),Et&&$.fog===!0&&vt.refreshFogUniforms(An,Et),vt.refreshMaterialUniforms(An,$,it,ct,M.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let tn=v,vn=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(tn.textures[vn]=Ki.texture,tn.min[vn]=Ki.boundingBox.min,tn.max[vn]=Ki.boundingBox.max,tn.resolution[vn]=Ki.resolution,vn++);for(let Ki in tn)tn[Ki].length=vn;An.probesSH.value=tn.textures,An.probesMin.value=tn.min,An.probesMax.value=tn.max,An.probesResolution.value=tn.resolution}ta.upload(H,sf(Bt),An,ee)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ta.upload(H,sf(Bt),An,ee),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ee.setValue(H,"center",Z.center),Ee.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(H,"normalMatrix",Z.normalMatrix),Ee.setValue(H,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let tn=$.uniformsGroups;for(let vn=0,Ki=tn.length;vn<Ki;vn++){let of=tn[vn];Wt.update(of,In),Wt.bind(of,In)}}return In}function p1(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function m1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,B,Q){let $=Yt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=B,Yt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Q=Yt.get(E);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Q=0){W=E,J=B,A=Q;let $=null,Z=!1,Et=!1;if(E){let St=Yt.get(E);if(St.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),j.copy(E.viewport),ht.copy(E.scissor),V=E.scissorTest,wt.viewport(j),wt.scissor(ht),wt.setScissorTest(V),k=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(E);else if(St.__hasExternalTextures)ee.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(St.__boundDepthTexture!==se){if(se!==null&&Yt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Et=!0);let Gt=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?$=Gt[B][Q]:$=Gt[B],Z=!0):E.samples>0&&ee.useMultisampledRTT(E)===!1?$=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?$=Gt[Q]:$=Gt,j.copy(E.viewport),ht.copy(E.scissor),V=E.scissorTest}else j.copy(Ut).multiplyScalar(it).floor(),ht.copy(le).multiplyScalar(it).floor(),V=fe;if(Q!==0&&($=O),wt.bindFramebuffer(H.FRAMEBUFFER,$)&&wt.drawBuffers(E,$),wt.viewport(j),wt.scissor(ht),wt.setScissorTest(V),Z){let St=Yt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,Q)}else if(Et){let St=B;for(let It=0;It<E.textures.length;It++){let Gt=Yt.get(E.textures[It]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+It,Gt.__webglTexture,Q,St)}}else if(E!==null&&Q!==0){let St=Yt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,Q)}k=-1};function af(E){let B=Yt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=He.textureFormatReadable(E.format),B.__typeReadable=He.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Q,$,Z,Et,Ft,St=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It){wt.bindFramebuffer(H.FRAMEBUFFER,It);try{let Gt=E.textures[St],se=Gt.format,_e=Gt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Ot=af(Gt);if(Ot.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&Q>=0&&Q<=E.height-Z&&H.readPixels(B,Q,$,Z,gt.convert(se),gt.convert(_e),Et)}finally{let Gt=W!==null?Yt.get(W).__webglFramebuffer:null;wt.bindFramebuffer(H.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Q,$,Z,Et,Ft,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It)if(B>=0&&B<=E.width-$&&Q>=0&&Q<=E.height-Z){wt.bindFramebuffer(H.FRAMEBUFFER,It);let Gt=E.textures[St],se=Gt.format,_e=Gt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Ot=af(Gt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.bufferData(H.PIXEL_PACK_BUFFER,Et.byteLength,H.STREAM_READ),H.readPixels(B,Q,$,Z,gt.convert(se),gt.convert(_e),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ln=W!==null?Yt.get(W).__webglFramebuffer:null;wt.bindFramebuffer(H.FRAMEBUFFER,ln);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await wp(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Et),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(be),H.deleteSync(Xe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Q=0){let $=Math.pow(2,-Q),Z=Math.floor(E.image.width*$),Et=Math.floor(E.image.height*$),Ft=B!==null?B.x:0,St=B!==null?B.y:0;ee.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Ft,St,Z,Et),wt.unbindTexture()},this.copyTextureToTexture=function(E,B,Q=null,$=null,Z=0,Et=0){let Ft,St,It,Gt,se,_e,Ot,be,ln,Xe=E.isCompressedTexture?E.mipmaps[Et]:E.image;if(Q!==null)Ft=Q.max.x-Q.min.x,St=Q.max.y-Q.min.y,It=Q.isBox3?Q.max.z-Q.min.z:1,Gt=Q.min.x,se=Q.min.y,_e=Q.isBox3?Q.min.z:0;else{let Ee=Math.pow(2,-Z);Ft=Math.floor(Xe.width*Ee),St=Math.floor(Xe.height*Ee),E.isDataArrayTexture?It=Xe.depth:E.isData3DTexture?It=Math.floor(Xe.depth*Ee):It=1,Gt=0,se=0,_e=0}$!==null?(Ot=$.x,be=$.y,ln=$.z):(Ot=0,be=0,ln=0);let Ge=gt.convert(B.format),Pn=gt.convert(B.type),Bt;B.isData3DTexture?(ee.setTexture3D(B,0),Bt=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Bt=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Bt=H.TEXTURE_2D),wt.activeTexture(H.TEXTURE0),wt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),wt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),wt.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let qn=wt.getParameter(H.UNPACK_ROW_LENGTH),De=wt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ws=wt.getParameter(H.UNPACK_SKIP_PIXELS),In=wt.getParameter(H.UNPACK_SKIP_ROWS),el=wt.getParameter(H.UNPACK_SKIP_IMAGES);wt.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),wt.pixelStorei(H.UNPACK_SKIP_ROWS,se),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,_e);let xs=E.isDataArrayTexture||E.isData3DTexture,Xs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ee=Yt.get(E),An=Yt.get(B),Ti=Yt.get(Ee.__renderTarget),tn=Yt.get(An.__renderTarget);wt.bindFramebuffer(H.READ_FRAMEBUFFER,Ti.__webglFramebuffer),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let vn=0;vn<It;vn++)xs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,Z,_e+vn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,Et,ln+vn)),H.blitFramebuffer(Gt,se,Gt+Ft,se+St,Ot,be,Ot+Ft,be+St,H.DEPTH_BUFFER_BIT,H.NEAREST);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Yt.has(E)){let Ee=Yt.get(E),An=Yt.get(B);wt.bindFramebuffer(H.READ_FRAMEBUFFER,D),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,G);for(let Ti=0;Ti<It;Ti++)xs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.__webglTexture,Z,_e+Ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ee.__webglTexture,Z),Xs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,Et,ln+Ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,Et),Z!==0?H.blitFramebuffer(Gt,se,Gt+Ft,se+St,Ot,be,Ot+Ft,be+St,H.COLOR_BUFFER_BIT,H.NEAREST):Xs?H.copyTexSubImage3D(Bt,Et,Ot,be,ln+Ti,Gt,se,Ft,St):H.copyTexSubImage2D(Bt,Et,Ot,be,Gt,se,Ft,St);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Xs?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Bt,Et,Ot,be,ln,Ft,St,It,Ge,Pn,Xe.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,Et,Ot,be,ln,Ft,St,It,Ge,Xe.data):H.texSubImage3D(Bt,Et,Ot,be,ln,Ft,St,It,Ge,Pn,Xe):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Et,Ot,be,Ft,St,Ge,Pn,Xe.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Et,Ot,be,Xe.width,Xe.height,Ge,Xe.data):H.texSubImage2D(H.TEXTURE_2D,Et,Ot,be,Ft,St,Ge,Pn,Xe);wt.pixelStorei(H.UNPACK_ROW_LENGTH,qn),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ws),wt.pixelStorei(H.UNPACK_SKIP_ROWS,In),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,el),Et===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Bt),wt.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ee.setTextureCube(E,0):E.isData3DTexture?ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ee.setTexture2DArray(E,0):ee.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){J=0,A=0,W=null,wt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var ci=new Set,we={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Bn=new Set,Bu=null,fm=()=>{};function pm(i){fm=i}function mm(i){Bu=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ci.has(t.code)||Bn.add(t.code),ci.add(t.code),fm(t))}),addEventListener("keyup",t=>ci.delete(t.code)),addEventListener("blur",()=>{ci.clear(),we.down=we.right=!1}),addEventListener("mousemove",t=>{we.locked&&(we.dx+=t.movementX,we.dy+=t.movementY)}),addEventListener("mousedown",t=>{we.locked&&(t.button===0&&(we.down=!0,we.pressed=!0),t.button===2&&(we.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(we.down=!1),t.button===2&&(we.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{we.locked=document.pointerLockElement===Bu,we.locked||(we.down=we.right=!1)})}function zu(){try{let i=Bu.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function Hu(){document.pointerLockElement&&document.exitPointerLock()}function gm(){we.dx=we.dy=0,we.pressed=!1,Bn.clear()}var os=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],Rt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u666E\u901A\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0,pen:1},a9ap:{name:"9mm \u7A7F\u7532\u5F39",short:"9AP",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:45,price:80,rarity:1,pen:3,dmgK:.9},a556:{name:"5.56 \u666E\u901A\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1,pen:3},a556ap:{name:"5.56 \u7A7F\u7532\u5F39",short:"5.56AP",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:95,price:170,rarity:3,pen:5,dmgK:.92},a12:{name:"12 \u53F7\u9E7F\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0,pen:1},a12slug:{name:"12 \u53F7\u72EC\u5934\u5F39",short:"\u72EC\u5934\u5F39",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:90,price:160,rarity:2,pen:3,slug:!0},a762:{name:"7.62 \u666E\u901A\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2,pen:4},a762ap:{name:"7.62 \u7A7F\u7532\u5F39",short:"7.62AP",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:190,price:330,rarity:3,pen:6,dmgK:.95},helm1:{name:"\u9632\u66B4\u5934\u76D4",short:"\u9632\u66B4\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:3e3,price:5500,rarity:0,armor:{cls:2,dur:25}},helm2:{name:"\u6218\u672F\u5934\u76D4",short:"\u6218\u672F\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:11e3,price:19e3,rarity:2,armor:{cls:4,dur:40}},helm3:{name:"\u91CD\u578B\u9632\u5F39\u5934\u76D4",short:"\u91CD\u76D4",type:"armor",slot:"helmet",w:2,h:2,value:26e3,price:45e3,rarity:3,armor:{cls:5,dur:55}},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100}},vest4:{name:"\u91CD\u578B\u7A81\u51FB\u7532",short:"\u7A81\u51FB\u7532",type:"armor",slot:"armor",w:3,h:3,value:64e3,price:108e3,rarity:4,armor:{cls:6,dur:110}},rig1:{name:"\u7B80\u6613\u80F8\u6302",short:"\u7B80\u6613\u6302",type:"rig",slot:"rig",w:2,h:2,value:1200,price:2e3,rarity:0,grid:[3,1],only:["ammo","med"]},rig2:{name:"\u6218\u672F\u80F8\u6302",short:"\u6218\u672F\u6302",type:"rig",slot:"rig",w:2,h:2,value:6e3,price:1e4,rarity:1,grid:[4,2],only:["ammo","med"]},rig3:{name:"\u7A81\u51FB\u80F8\u6302",short:"\u7A81\u51FB\u6302",type:"rig",slot:"rig",w:3,h:2,value:14e3,price:24e3,rarity:2,grid:[5,2],only:["ammo","med"]},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},sup9:{name:"9mm \u6D88\u97F3\u5668",short:"9mm\u6D88\u97F3",type:"mod",w:2,h:1,value:6e3,price:11e3,rarity:2,mod:{kind:"muzzle",fits:["p9","vesper"],noise:.45,recoil:.92,ads:1.04,len:.13,r:.0135}},supR:{name:"\u6B65\u67AA\u6D88\u97F3\u5668",short:"\u6B65\u67AA\u6D88\u97F3",type:"mod",w:2,h:1,value:12e3,price:21e3,rarity:3,mod:{kind:"muzzle",fits:["halcyon","marrow"],noise:.5,recoil:.9,ads:1.06,len:.16,r:.0165}},comp:{name:"\u67AA\u53E3\u5236\u9000\u5668",short:"\u5236\u9000\u5668",type:"mod",w:1,h:1,value:3e3,price:5500,rarity:1,mod:{kind:"muzzle",fits:["vesper","halcyon","marrow","breaker"],recoil:.8,noise:1.15,len:.05,r:.0115}},vgrip:{name:"\u5782\u76F4\u63E1\u628A",short:"\u5782\u76F4\u63E1\u628A",type:"mod",w:1,h:1,value:2500,price:4500,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.86,ads:1.03}},agrip:{name:"\u659C\u89D2\u63E1\u628A",short:"\u659C\u89D2\u63E1\u628A",type:"mod",w:1,h:1,value:2800,price:5e3,rarity:1,mod:{kind:"grip",fits:["vesper","halcyon","marrow"],recoil:.94,ads:.9}},mag9x:{name:"9mm \u6269\u5BB9\u5F39\u5323",short:"9mm\u6269\u5BB9",type:"mod",w:1,h:2,value:4500,price:8e3,rarity:2,mod:{kind:"mag",fits:["p9","vesper"],magK:1.5,ads:1.04,reload:1.1}},drum556:{name:"5.56 60 \u53D1\u56DB\u6392\u5F39\u5323",short:"60\u53D1\u5F39\u5323",type:"mod",w:2,h:2,value:14e3,price:24e3,rarity:3,mod:{kind:"mag",fits:["halcyon"],magK:2,ads:1.12,reload:1.3}},mag762x:{name:"7.62 20 \u53D1\u5F39\u5323",short:"20\u53D1\u5F39\u5323",type:"mod",w:1,h:2,value:7e3,price:12e3,rarity:2,mod:{kind:"mag",fits:["marrow"],magK:2,ads:1.06,reload:1.1}},stockT:{name:"\u6218\u672F\u67AA\u6258",short:"\u6218\u672F\u6258",type:"mod",w:2,h:1,value:5e3,price:9e3,rarity:2,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:.84,ads:1.05}},stockL:{name:"\u8F7B\u91CF\u5316\u67AA\u6258",short:"\u8F7B\u91CF\u6258",type:"mod",w:2,h:1,value:3500,price:6500,rarity:1,mod:{kind:"stock",fits:["vesper","halcyon","marrow","breaker"],recoil:1.04,ads:.86}},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},Ds={solstice:{id:"solstice",name:"\u81F3\u65E5\u9152\u5E97 \xB7 47F \u7A7A\u4E2D\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},zn={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},xm={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},_o={body:.1,head:.16,pause:.08},ym=6,bo={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,a9ap:6,a556ap:2.5,a12slug:5,a762ap:1.5,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,helm1:3,helm2:1,rig1:3,rig2:1.5,bag2:2,comp:2,vgrip:2,agrip:2,stockL:1.5,stockT:1,sup9:1,mag9x:1,supR:.4,drum556:.3}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},vm={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},_m={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,pen:1,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",helmet:"helm1",helmetChance:.5,pen:1,loot:{a9:30,a9ap:6,band:16,medkit:10,cash:10,watch:2,rig1:3,comp:1.5,vgrip:1.5},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",helmet:"helm2",helmetChance:.8,pen:3,loot:{a556:30,a556ap:8,medkit:14,ssd:8,goldbar:2,stim:6,rig2:3,stockT:1.5,supR:.8},color:5906196}},bm=["p9","vesper","breaker","halcyon","marrow","a9","a9ap","a12","a12slug","a556","a556ap","a762","a762ap","helm1","helm2","helm3","vest1","vest2","vest3","vest4","rig1","rig2","rig3","bag1","bag2","bag3","sup9","supR","comp","vgrip","agrip","mag9x","drum556","mag762x","stockT","stockL","band","medkit","stim"],vi={passKeep:.85,blunt:.24,bluntStep:.05,bluntMin:.06,durPass:.2,durBlock:.3,worn:.55,headChance:.1,repairCost:.55,repairLoss:.12},Gu={dmgK:6.2,spreadK:.22},Mo=1,Mm=900,Sm=[2,2],So=[2,1];var Mb=Date.now()%1e6,Sb=()=>"i"+(Mb++).toString(36);function Ye(i,t={}){let e=Rt[i];if(!e)throw new Error("unknown item "+i);let n={id:Sb(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mods={},n.ammo=lh(zn[e.weapon].caliber),n.mag=zn[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur,n.max=e.armor.dur),Object.assign(n,t)}var ye=i=>Rt[i.key],qi=i=>i.rot?ye(i).h:ye(i).w,Ns=i=>i.rot?ye(i).w:ye(i).h;function _i(i){let t=ye(i),e=t.value;if(t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),t.type==="weapon"&&i.mods)for(let n of Object.values(i.mods))n&&Rt[n.key]&&(e+=Rt[n.key].value);return Math.round(e)}function ki(i,t){return{w:i,h:t,items:[]}}var wm={};function oh(i){return wm[i]||(wm[i]=Object.keys(Rt).filter(t=>Rt[t].type==="ammo"&&Rt[t].caliber===i))}function lh(i){return oh(i).reduce((t,e)=>!t||Rt[e].pen<Rt[t].pen?e:t,null)}function wo(i,t){let e=0;for(let n of i)for(let s of n.items)s.item.key===t&&(e+=s.item.qty);return e}function Vu(i,t){let e=zn[Rt[t.key].weapon].caliber;if(t.ammo&&Rt[t.ammo]&&wo(i,t.ammo)>0)return t.ammo;let n=null;for(let s of oh(e))wo(i,s)>0&&(!n||Rt[s].pen>Rt[n].pen)&&(n=s);return n}function Tm(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){if(r.item.key!==t)continue;let a=Math.min(e-n,r.item.qty);if(r.item.qty-=a,n+=a,r.item.qty<=0&&hi(s,r.item),n>=e)return n}return n}function ks(i){let t=Rt[i.key],e=zn[t.weapon],n={...e,noise:1,pen:1};for(let r of Object.values(i.mods||{})){if(!r||!Rt[r.key])continue;let a=Rt[r.key].mod;a.recoil&&(n.recoil*=a.recoil),a.ads&&(n.adsTime*=a.ads),a.noise&&(n.noise*=a.noise),a.reload&&(n.reload*=a.reload,n.reloadEmpty*=a.reload),a.magK&&(n.mag=Math.round(e.mag*a.magK))}let s=Rt[i.ammo]||Rt[lh(e.caliber)];return s&&(n.pen=s.pen,n.dmg=e.dmg*(s.dmgK||1),n.ammoName=s.short,s.slug&&(n.dmg=e.dmg*Gu.dmgK,n.pellets=1,n.spread=e.spread*Gu.spreadK)),n}function ch(i){let t=[],e=(n,s)=>`${s}${n<1?"-":"+"}${Math.round(Math.abs(1-n)*100)}%`;return i.recoil&&i.recoil!==1&&t.push(e(i.recoil,"\u540E\u5750")),i.ads&&i.ads!==1&&t.push(e(i.ads,"\u5F00\u955C\u65F6\u95F4")),i.magK&&t.push(`\u5F39\u5323\xD7${i.magK}`),i.noise&&i.noise!==1&&t.push(i.noise<1?"\u6D88\u97F3":"\u67AA\u58F0\u66F4\u54CD"),t.join(" \xB7 ")}function hh(i,t,e){if(!i||i.dur<=0)return t;let n=Rt[i.key].armor,s=i.max||n.dur,r=e>=n.cls||Math.random()<(1-i.dur/s)*vi.worn,a=r?t*vi.passKeep:t*Math.max(vi.bluntMin,vi.blunt-(n.cls-e-1)*vi.bluntStep);return i.dur=Math.max(0,i.dur-t*(r?vi.durPass:vi.durBlock)),a}function Em(i){let t=Rt[i.key],e=i.max||t.armor.dur;if(i.dur>=e-.5)return null;let n=e-i.dur;return{cost:Math.max(100,Math.round(t.value*(n/t.armor.dur)*vi.repairCost)),newMax:Math.max(1,Math.round(e-n*vi.repairLoss))}}function To(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let a of i.items){if(a.item===r)continue;let o=qi(a.item),l=Ns(a.item);if(n<a.x+o&&n+t>a.x&&s<a.y+l&&s+e>a.y)return!1}return!0}function Eo(i,t,e,n){i.items.push({item:t,x:e,y:n})}function hi(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function Am(i,t){return i.items.find(e=>e.item===t)}function wb(i,t){for(let e of[t.rot,!t.rot]){let n=ye(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(To(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}function he(i,t){let e=ye(t);if(i.only&&!i.only.includes(e.type))return!1;if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let a=Math.min(r,t.qty);if(s.item.qty+=a,t.qty-=a,t.qty<=0)return!0}let n=wb(i,t);return n?(t.rot=n.rot,Eo(i,t,n.x,n.y),!0):!1}function ls(i){return i.items.reduce((t,e)=>t+_i(e.item),0)}function Rm(i,t){let e=0;for(let n of i)for(let s of n.items){let r=ye(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function Cm(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function Pm(i,t=Math.random,e=0){let n=bo[i],s=ki(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let a=0;a<r;a++){let o=Cm(n.table,t),l=Ye(o);Rt[o].stack&&(l.qty=Math.max(1,Math.round(Rt[o].stack*(.25+t()*.5)))),Rt[o].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),Rt[o].type==="armor"&&(l.max=l.dur),Rt[o].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),he(s,l)}return s}function Im(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=Cm(i,e),a=Ye(r);Rt[r].stack&&(a.qty=Math.max(1,Math.round(Rt[r].stack*(.2+e()*.5)))),n.push(a)}return n}var Lm="gh-extract-save-v1",Tb=10,Wu=30;function Xu(){return{primary:null,primary2:null,sidearm:null,helmet:null,armor:null,rig:null,backpack:null,pockets:ki(...So),secure:ki(...Sm)}}var sa=["primary","primary2","sidearm","helmet","armor","rig","backpack"];function wn(i){if(!i)return null;let t=Rt[i.key];return i.grid||(i.grid=ki(...t.grid)),t.only&&(i.grid.only=t.only),i.grid}function Fi(i){return[wn(i.rig),i.pockets,wn(i.backpack)].filter(Boolean)}function Eb(){let i={money:25e3,stash:ki(Tb,Wu),loadout:Xu(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=Ye("p9"),i.loadout.backpack=Ye("bag1"),i.loadout.rig=Ye("rig1");let t=Ye("a9");t.qty=45,he(wn(i.loadout.rig),t),he(wn(i.loadout.rig),Ye("band")),he(i.stash,Ye("vesper"));let e=Ye("a9");return he(i.stash,e),he(i.stash,Ye("medkit")),i}var fr=null;function Dm(){try{let i=localStorage.getItem(Lm);if(i)return fr=JSON.parse(i),Ab(fr),fr}catch{}return fr||(fr=Eb()),fr}function Ui(i){fr=i;try{localStorage.setItem(Lm,JSON.stringify(i))}catch{}}function Ab(i){let t=r=>{r&&(r.items=r.items.filter(a=>Rt[a.item.key]))},e=i.loadout;t(i.stash),t(e.pockets),t(e.secure);for(let r of sa)e[r]===void 0&&(e[r]=null),e[r]&&!Rt[e[r].key]&&(e[r]=null);for(let r of["backpack","rig"])e[r]&&t(wn(e[r]));i.stash.h<Wu&&(i.stash.h=Wu);let n=r=>{let a=Rt[r.key];if(a.type==="weapon"){let o=zn[a.weapon].caliber;(!r.mods||typeof r.mods!="object")&&(r.mods={});for(let l of Object.keys(r.mods)){let c=r.mods[l];(!c||!Rt[c.key]||Rt[c.key].type!=="mod"||!Rt[c.key].mod.fits.includes(r.key))&&delete r.mods[l]}(!r.ammo||!Rt[r.ammo]||Rt[r.ammo].caliber!==o)&&(r.ammo=lh(o))}a.type==="armor"&&(r.max>0||(r.max=a.armor.dur),r.dur=Math.min(r.dur,r.max))},s=[i.stash,e.pockets,e.secure,wn(e.backpack),wn(e.rig)].filter(Boolean);for(let r of s)for(let a of r.items)if(n(a.item),a.item.grid)for(let o of a.item.grid.items)n(o.item);for(let r of sa)e[r]&&n(e[r]);if(e.pockets.w!==So[0]||e.pockets.h!==So[1]){let r=e.pockets.items.map(a=>a.item);e.pockets=ki(...So);for(let a of r)!he(e.pockets,a)&&!(e.rig&&he(wn(e.rig),a))&&!(e.backpack&&he(wn(e.backpack),a))&&he(i.stash,a)}}function Nm(i){let t=i.loadout;t.sidearm||(t.sidearm=Ye("p9")),t.rig||(t.rig=Ye("rig1"));let e=Ye("a9");e.qty=30,he(wn(t.rig),e)||he(t.pockets,e);let n=Ye("band");he(wn(t.rig),n)||he(t.pockets,n)}var km=(i,t)=>ye(t).slot===(i==="primary2"?"primary":i);function Rb(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qu={lobby:{name:"\u7A7A\u4E2D\u5927\u5802",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function uh(i,t="solstice"){let e=t==="matrix",n=Rb(i),s=(A,W)=>A+Math.floor(n()*(W-A+1)),r=new Uint8Array(2116).fill(1),a=(A,W)=>A<0||W<0||A>=46||W>=46?1:r[W*46+A],o=(A,W,k)=>{A>0&&W>0&&A<45&&W<45&&(r[W*46+A]=k)},l=new Uint32Array(2116).fill(e?1713190:8006434),c=new Uint8Array(2116).fill(e?2:0),u=[];(function A(W,k,q,j,ht){let V=q>=14,U=j>=14;if(ht>4||!V&&!U||ht>2&&n()<.18){u.push({x:W,y:k,w:q,h:j});return}if(V&&(!U||q>j?!0:n()<.5)){let tt=s(6,q-7);A(W,k,tt,j,ht+1),A(W+tt,k,q-tt,j,ht+1)}else{let tt=s(6,j-7);A(W,k,q,tt,ht+1),A(W,k+tt,q,j-tt,ht+1)}})(1,1,44,44,0);let h=u.map((A,W)=>{let k=Math.max(4,A.w-s(2,3)),q=Math.max(4,A.h-s(2,3)),j=A.x+1+Math.floor(n()*Math.max(1,A.w-k-1)),ht=A.y+1+Math.floor(n()*Math.max(1,A.h-q-1));return{id:W,x:j,y:ht,w:k,h:q,cx:j+k/2,cy:ht+q/2}});for(let A of h)for(let W=A.y;W<A.y+A.h;W++)for(let k=A.x;k<A.x+A.w;k++)o(k,W,0);let d=(A,W)=>{let k=Math.floor(A.cx),q=Math.floor(A.cy),j=Math.floor(W.cx),ht=Math.floor(W.cy),V=n()<.5,U=(K,tt)=>{for(let ct=0;ct<2;ct++)for(let it=0;it<2;it++)a(K+it,tt+ct)===1&&(o(K+it,tt+ct,0),l[(tt+ct)*46+K+it]=e?1713190:8006434,c[(tt+ct)*46+K+it]=e?2:0)};if(V){for(;k!==j;)U(k,q),k+=Math.sign(j-k);for(;q!==ht;)U(k,q),q+=Math.sign(ht-q)}else{for(;q!==ht;)U(k,q),q+=Math.sign(ht-q);for(;k!==j;)U(k,q),k+=Math.sign(j-k)}U(k,q)},f=[...h].sort((A,W)=>A.cx+A.cy*.7-(W.cx+W.cy*.7));for(let A=1;A<f.length;A++)d(f[A-1],f[A]);for(let A=0;A<3;A++){let W=h[s(0,h.length-1)],k=h[s(0,h.length-1)];W!==k&&d(W,k)}let p=[...h].sort((A,W)=>W.w*W.h-A.w*A.h);p[0].type=e?"dome":"lobby";let x=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],g=p.slice(1);g.sort((A,W)=>A.w*A.h-W.w*W.h),g[0].type="vault";for(let A of g.slice(1))A.type=x.length>1&&n()<.7?x.splice(s(0,x.length-2),1)[0]:e?"bridge":"room";let m={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let A of h){A.type||(A.type=e?"bridge":"room"),A.type==="vault"&&A!==g[0]&&(A.type=e?"server":"room"),A.name=e&&m[A.type]||qu[A.type].name;for(let W=A.y;W<A.y+A.h;W++)for(let k=A.x;k<A.x+A.w;k++)l[W*46+k]=qu[A.type].floor,c[W*46+k]=qu[A.type].hard??(e?2:0)}let y=[],_=[],v=A=>{let W=[];for(let k=A.y;k<A.y+A.h;k++)for(let q=A.x;q<A.x+A.w;q++){if(a(q,k)!==0)continue;let j=a(q,k-1)===1,ht=a(q,k+1)===1,V=a(q-1,k)===1,U=a(q+1,k)===1;if(!(j||ht||V||U))continue;let K=!1;for(let tt=-1;tt<=1;tt++)for(let ct=-1;ct<=1;ct++){let it=q+ct,pt=k+tt;(it<A.x||pt<A.y||it>=A.x+A.w||pt>=A.y+A.h)&&a(it,pt)===0&&(K=!0)}K||W.push({x:q,y:k,face:j?0:ht?2:V?3:1})}return W},w=A=>A.length?A.splice(s(0,A.length-1),1)[0]:null,M=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},b=e?{dome:["pillar","plinth","bench","serverbank","holo","coolpod"],server:["serverbank","coolpod","coolpod","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["robotarm","robotarm","coolpod","holo","locker"],gallery:["plinth","plinth","bench","holo"],office:["desk","serverbank","robotarm"],security:["desk","locker"],vault:["pillar","plinth","serverbank","coolpod"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]};for(let A of h){let W=v(A),k=Math.min(M[A.type].length,1+Math.floor(A.w*A.h/22));for(let j=0;j<k;j++){let ht=w(W);if(!ht)break;o(ht.x,ht.y,3),_.push({x:ht.x,y:ht.y,face:ht.face,kind:M[A.type][j%M[A.type].length],room:A.id})}let q=Math.floor(A.w*A.h/16);for(let j=0;j<q;j++){let ht=b[A.type][s(0,b[A.type].length-1)],V=ht==="pillar"||ht==="shelf"||ht==="locker"||ht==="serverbank"||ht==="coolpod",U;if(ht==="pillar"||ht==="plinth"||ht==="table"||ht==="sofa"||ht==="stool"||ht==="planter"||ht==="holo"){let K=s(A.x+1,A.x+A.w-2),tt=s(A.y+1,A.y+A.h-2);if(a(K,tt)!==0)continue;U={x:K,y:tt,face:s(0,3)}}else U=w(W);U&&(o(U.x,U.y,V?2:3),y.push({x:U.x,y:U.y,face:U.face,kind:ht,tall:V}))}}Cb(r,y,_,a);let S=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u897F\u4FA7\u6D88\u9632\u68AF","\u8D27\u8FD0\u7535\u68AF","\u5C4B\u9876\u76F4\u5347\u673A\u576A","\u540E\u53A8\u5783\u573E\u901A\u9053","\u89C2\u666F\u53F0\u7EF3\u964D\u70B9"],C=[];for(let A=1;A<45;A++)for(let W=1;W<45;W++)a(W,A)===0&&C.push({x:W,y:A});let R=A=>Math.min(A.x,A.y,45-A.x,45-A.y),I=C.filter(A=>R(A)<7&&a(A.x+1,A.y)===0&&a(A.x,A.y+1)===0&&a(A.x+1,A.y+1)===0),N=[];for(let A=0;A<4&&I.length;A++){let W=null,k=-1;for(let q=0;q<60;q++){let j=I[s(0,I.length-1)],ht=99;for(let V of N)ht=Math.min(ht,Math.hypot(V.x-j.x,V.y-j.y));ht>k&&(k=ht,W=j)}N.push({x:W.x+1,y:W.y+1,name:S[A],active:!0})}let O=[...N].sort(()=>n()-.5).slice(0,Math.max(0,N.length-2));for(let A of O)A.active=!1;let D=N.filter(A=>A.active),G=null,J=-1;for(let A=0;A<200;A++){let W=C[s(0,C.length-1)],k=99;for(let q of D)k=Math.min(k,Math.hypot(q.x-W.x,q.y-W.y));k>J&&a(W.x,W.y)===0&&(J=k,G=W)}return{seed:i,theme:t,g:r,at:a,floorCol:l,floorHard:c,rooms:h,props:y,containers:_,extracts:N,spawn:G,floorCells:C,rng:n}}function Cb(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let o=0;o<2116;o++)if(i[o]===0){r=o;break}let a=()=>{let o=0;for(let l=0;l<2116;l++)i[l]===0&&o++;return o};for(let o=0;o<6;o++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let h=l.pop(),d=h%46,f=h/46|0;for(let[p,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=(f+x)*46+d+p;!s[g]&&i[g]===0&&(s[g]=1,c++,l.push(g))}}if(c===a())return;let u=!1;for(let h=t.length-1;h>=0;h--){let d=t[h],f=d.y*46+d.x,p=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(d.y+m)*46+d.x+g;i[y]===0&&(s[y]?p=!0:x=!0)}p&&x&&(i[f]=0,t.splice(h,1),u=!0)}if(!u)for(let h=e.length-1;h>=0;h--){let d=e[h],f=d.y*46+d.x,p=!1,x=!1;for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(d.y+m)*46+d.x+g;i[y]===0&&(s[y]?p=!0:x=!0)}p&&x&&(i[f]=0,e.splice(h,1),u=!0)}if(!u)return}}var ui=i=>i!==0;function Pb(i,t,e,n,s,r,a,o){let l=-1/0,c=1/0;for(let[u,h,d,f]of[[i,e,s,a],[t,n,r,o]]){if(Math.abs(h)<1e-9){if(u<d||u>f)return-1;continue}let p=(d-u)/h,x=(f-u)/h;if(p>x&&([p,x]=[x,p]),l=Math.max(l,p),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function $u(i,t,e,n,s,r){let a=Math.floor(t/2),o=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,u=Math.abs(2/(n||1e-9)),h=Math.abs(2/(s||1e-9)),d=(n>0?(a+1)*2-t:t-a*2)/Math.abs(n||1e-9),f=(s>0?(o+1)*2-e:e-o*2)/Math.abs(s||1e-9),p=0,x=r,g=(m,y)=>{let _=i.colGrid&&m>=0&&y>=0&&m<46&&y<46?i.colGrid[y*46+m]:null;if(_)for(let v of _){if(!v.tall)continue;let w=Pb(t,e,n,s,v.x0,v.z0,v.x1,v.z1);w>=0&&w<x&&(x=w)}};for(i.at(a,o)===2&&g(a,o);p<x&&(d<f?(p=d,d+=u,a+=l):(p=f,f+=h,o+=c),!(p>=x));){let m=i.at(a,o);if(m===1)return Math.min(p,x);if(m===2){if(!i.colGrid)return Math.min(p,x);g(a,o)}}return x}function Ao(i,t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<.01?!0:$u(i,t,e,r/o,a/o,o)>=o-.05}function Fm(i,t,e,n,s){if(ui(i.at(n,s))){let x=null,g=1e9;for(let m=-2;m<=2;m++)for(let y=-2;y<=2;y++)if(!ui(i.at(n+y,s+m))){let _=y*y+m*m;_<g&&(g=_,x=[n+y,s+m])}if(!x)return null;[n,s]=x}let r=[],a=new Float32Array(2116).fill(1e9),o=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,u=s*46+n;a[c]=0;let h=x=>{let g=x%46,m=x/46|0,y=Math.abs(g-n),_=Math.abs(m-s);return Math.max(y,_)+.41*Math.min(y,_)};r.push([h(c),c]);let d=0;for(;r.length&&d++<4e3;){let x=0;for(let _=1;_<r.length;_++)r[_][0]<r[x][0]&&(x=_);let[,g]=r.splice(x,1)[0];if(g===u)break;if(l[g])continue;l[g]=1;let m=g%46,y=g/46|0;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){if(!v&&!_)continue;let w=m+v,M=y+_;if(ui(i.at(w,M))||v&&_&&(ui(i.at(m+v,y))||ui(i.at(m,y+_))))continue;let b=M*46+w,S=a[g]+(v&&_?1.414:1);S<a[b]&&(a[b]=S,o[b]=g,r.push([S+h(b),b]))}}if(o[u]<0&&c!==u)return null;let f=[],p=u;for(;p!==c&&p>=0;)f.push([(p%46+.5)*2,((p/46|0)+.5)*2]),p=o[p];return f.reverse()}function Ro(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function pr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qe;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Um(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=Um(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Um(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Co=new L;function bi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Co.copy(t),Co[n]=0,Co.normalize();let c=.5*a/(a+o),u=1-Co.angleTo(i)/l;return Math.sign(Co[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Fs=class i extends hn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new L,g=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[y+0]=bi(x,c,"z","y",r,n),f[y+1]=1-bi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-bi(x,c,"z","y",r,n),f[y+1]=1-bi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-bi(x,c,"x","z",r,t),f[y+1]=bi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-bi(x,c,"x","z",r,t),f[y+1]=1-bi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-bi(x,c,"x","y",r,t),f[y+1]=1-bi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=bi(x,c,"x","y",r,t),f[y+1]=1-bi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Qn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let d=0;for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)d+=r[(u+f+i)%i*i+(h+p+i)%i];c[u*i+h]=d/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let a=1e9,o=-1e9;for(let l of r)l<a&&(a=l),l>o&&(o=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-a)/(o-a||1);return r}function Om(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i);for(let o=0;o<i*i;o++){let l=t(o);a.data[o*4]=l[0],a.data[o*4+1]=l[1],a.data[o*4+2]=l[2],a.data[o*4+3]=255}return r.putImageData(a,0,0),Tn(s,e,n)}function Tn(i,t=1,e=!1){let n=new Jn(i);return n.wrapS=n.wrapT=ws,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=en),n}function Zn(i,t,e=2,n=1){return Om(t,s=>{let r=s%t,a=s/t|0,o=i[a*t+(r+1)%t]-i[a*t+(r-1+t)%t],l=i[(a+1)%t*t+r]-i[(a-1+t)%t*t+r],c=-o*e,u=-l*e,h=Math.hypot(c,u,1);return[(c/h*.5+.5)*255,(u/h*.5+.5)*255,(1/h*.5+.5)*255]},n)}function Us(i,t,e,n,s=1){return Om(t,r=>{let a=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[a,a,a]},s)}function Os(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),Tn(s,n,!0)}var Gn=ut,dh=null;function td(){if(dh)return dh;let i=128,t=Qn(i,{blur:1}),e=Qn(i,{blur:1,dots:2600}),n=Qn(i,{blur:0,fn:(m,y)=>(Math.sin(m*Math.PI/2)*.5+.5)*(Math.sin(y*Math.PI/2+(m>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Zn(t,i,.7,30),r=Us(t,i,.55,.16,30),a=Zn(e,i,3,26),o=Us(e,i,.8,.2,26),l=Zn(n,i,2.2,40),c=Os(256,256,(m,y,_)=>{m.fillStyle="#5b3420",m.fillRect(0,0,y,_);for(let v=0;v<90;v++){let w=Math.random()*_,M=2+Math.random()*5,b=.01+Math.random()*.02,S=Math.random()*6;m.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,m.lineWidth=.6+Math.random()*1.8,m.beginPath();for(let C=0;C<=y;C+=4)m.lineTo(C,w+Math.sin(C*b+S)*M);m.stroke()}},7),u=Os(256,256,(m,y,_)=>{m.fillStyle="#272d35",m.fillRect(0,0,y,_);let v=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let w=0;w<80;w++){m.fillStyle=v[w%v.length],m.globalAlpha=.88,m.beginPath();let M=Math.random()*y,b=Math.random()*_,S=8+Math.random()*22;for(let C=0;C<9;C++){let R=C/9*6.283,I=S*(.5+Math.random()*.6);m.lineTo(M+Math.cos(R)*I*1.4,b+Math.sin(R)*I)}m.fill()}m.globalAlpha=1},5),h=Os(256,256,(m,y,_)=>{m.fillStyle="#4e5258",m.fillRect(0,0,y,_),m.strokeStyle="rgba(20,22,25,0.35)",m.lineWidth=2;for(let v=0;v<_;v+=64)m.beginPath(),m.moveTo(0,v),m.lineTo(y,v),m.stroke();for(let v=0;v<y;v+=64)m.beginPath(),m.moveTo(v,0),m.lineTo(v,_),m.stroke();m.strokeStyle="#c4c9cf",m.lineWidth=2,m.setLineDash([7,5]);for(let v=14;v<_;v+=64)m.beginPath(),m.moveTo(4,v),m.lineTo(y-4,v),m.stroke();for(let v=14;v<y;v+=64)m.beginPath(),m.moveTo(v,4),m.lineTo(v,_-4),m.stroke();m.setLineDash([])},6),d=Os(128,128,(m,y,_)=>{m.fillStyle="#040a0b",m.fillRect(0,0,y,_),m.strokeStyle="#44e6d2",m.lineWidth=2.2,m.beginPath(),m.arc(64,64,54,0,7),m.stroke(),m.strokeStyle="rgba(68,230,210,0.28)",m.lineWidth=1.2,m.beginPath(),m.arc(64,64,42,0,7),m.stroke();for(let v=0;v<12;v++){let w=v*Math.PI/6;m.strokeStyle=v%3===0?"#7ef2e2":"#257a72",m.lineWidth=v%3===0?2.2:1.2,m.beginPath(),m.moveTo(64+Math.cos(w)*44,64+Math.sin(w)*44),m.lineTo(64+Math.cos(w)*51,64+Math.sin(w)*51),m.stroke()}m.strokeStyle="#8af5e6",m.lineWidth=2.5,m.lineCap="round",m.beginPath(),m.moveTo(64,64),m.lineTo(64,34),m.stroke(),m.beginPath(),m.moveTo(64,64),m.lineTo(88,76),m.stroke(),m.fillStyle="#44e6d2",m.beginPath(),m.arc(64,64,3.5,0,7),m.fill()},1);d.wrapS=d.wrapT=Nn,d.repeat.set(1,1);let f=Os(128,64,(m,y,_)=>{m.fillStyle="#1e2024",m.fillRect(0,0,y,_),m.strokeStyle="#363a42",m.lineWidth=2,m.strokeRect(2,2,y-4,_-4),m.fillStyle="#e2e6ec",m.font="bold 20px sans-serif",m.textAlign="center",m.fillText("GH-HOLO",y/2,30),m.font="bold 13px monospace",m.fillStyle="#aeb6c2",m.fillText("UP \u25B8  |  R \u25B8",y/2,50)},1);f.wrapS=f.wrapT=Nn,f.repeat.set(1,1);let p=Os(128,32,(m,y,_)=>{m.clearRect(0,0,y,_),m.font="bold 18px monospace",m.fillStyle="rgba(190,200,206,0.75)",m.textBaseline="middle",m.fillText("P9 \xB7 GH-0417",4,_/2)},1);p.wrapS=p.wrapT=Nn,p.repeat.set(1,1);let x=m=>new pn(m),g=m=>x({color:m,metalness:.05,roughness:.88,roughnessMap:o,normalMap:a,normalScale:new Gn(.45,.45)});return dh={steel:x({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Gn(.25,.25)}),alum:x({color:2895926,metalness:.78,roughness:.56,roughnessMap:r,normalMap:s,normalScale:new Gn(.18,.18)}),alumD:x({color:2961462,metalness:.76,roughness:.44,side:mn}),poly:g(2237480),tan:g(9205592),odg:g(4935995),cera:x({color:3356477,metalness:.4,roughness:.46,roughnessMap:r,normalMap:s,normalScale:new Gn(.2,.2)}),edge:x({color:4869974,metalness:.92,roughness:.3,roughnessMap:r,normalMap:s,normalScale:new Gn(.2,.2)}),stip:x({color:1710878,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.4,1.4)}),stipTan:x({color:8153679,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.6,1.6)}),stipOdg:x({color:4475445,metalness:.05,roughness:.95,normalMap:a,normalScale:new Gn(1.6,1.6)}),brassD:x({color:7232054,metalness:.9,roughness:.42}),serial:x({map:p,transparent:!0,roughness:.5,metalness:.4}),wood:x({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Gn(.15,.15)}),rubber:x({color:1447705,roughness:.92}),brass:x({color:13145662,metalness:1,roughness:.28}),hull:x({color:9182488,roughness:.42}),bore:x({color:394758,roughness:.9}),glass:x({color:793122,metalness:1,roughness:.04}),clear:x({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:x({map:h,color:11580602,roughness:.88,normalMap:l,normalScale:new Gn(.55,.55)}),gloveD:x({color:2763824,roughness:.8,normalMap:l,normalScale:new Gn(.35,.35)}),sleeve:x({map:u,roughness:.94,normalMap:l,normalScale:new Gn(.65,.65)}),lcd:x({map:d,emissiveMap:d,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:x({map:f,roughness:.45,metalness:.5}),dot:new ke({color:16722458}),trit:new ke({color:11075440})},dh}function Oe(i,t,e=.0025,n=null,s=6){let r=new tr(i.map(l=>new Gn(l[0],l[1])));if(n)for(let l of n)r.holes.push(new Qs(l.map(c=>new Gn(c[0],c[1]))));let a=Math.max(5e-4,t-2*e),o=new Kr(r,{depth:a,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return o.rotateY(Math.PI/2),o.translate(-a/2,0,0),o}function Ht(i,t,e=16,n=i){let s=new Yn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function fh(i,t=24){let e=new nr(i.map(n=>new Gn(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}function Bm(i,t,e=.001){let n=new Kr(new tr(i.map(s=>new Gn(s[0],s[1]))),{depth:Math.max(5e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-(t-e)),n}var kt=(i,t,e)=>new hn(i,t,e),Re=(i,t,e,n=.004)=>new Fs(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),Ib=(i,t)=>new Js(i,t,4,10);function Kn(i,t,e,n,s,r=.0032){return z(i,Ht(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function Yu(i,t,e,n){z(i,Re(.024,.009,.028,.002),t.alum,0,n,e),z(i,Re(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),z(i,kt(.008,.004,.006),t.bore,0,n+.008,e-.006)}function z(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new Kt(t,e);return c.position.set(n,s,-r),c.rotation.set(a,o,l),i.add(c),c}function Oi(i,t,e,n,s){let r=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]).clone().sub(r),l=o.length(),c=new Kt(Ib(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(c),c}function Po(i,t,e,n,s,r=.021){z(i,kt(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let a=e+.004;a<n-.003;a+=.01)z(i,kt(r,.0035,.0052),t.alum,0,s+.0062,a)}function zm(i,t,e,n,s,r=8){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,u=s*c*c;a.push([i+u,e-n*c]),o.push([t+u*.9,e-n*c*.985])}return[...a,...o.reverse()]}function Io(i,t,e,n,s,r,a){let o=[[n,r],[s,r],[s+.002,r-.006],[s-.004,a],[n-.004,a],[n-.006,a+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,a+.005],[n,a+.005]];z(i,Oe(o,.009,.0015,[l]),e),z(i,kt(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function Lb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s)),l,c;r>=a&&r>=o?(l=t.getZ(s),c=t.getY(s)):a>=o?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Ne(n,2))}function ed(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);Lb(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&ed(e);for(let[e,n]of t){let s=pr(n);n.forEach(r=>r.dispose()),i.add(new Kt(s,e))}}var Mi=(i,t,e)=>{let n=new Ae;return n.name=t,i.add(n),e[t]=n,n},Zu={};function Db(i){if(Zu[i])return Zu[i];let t=Os(256,32,(e,n,s)=>{e.clearRect(0,0,n,s),e.font="bold 17px monospace",e.fillStyle="rgba(190,200,206,0.75)",e.textBaseline="middle",e.fillText(i,4,s/2)},1);return t.wrapS=t.wrapT=Nn,t.repeat.set(1,1),Zu[i]=new pn({map:t,transparent:!0,roughness:.5,metalness:.4})}function Hn(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])z(i,kt(8e-4,a,r-s),t.bore,o*e,n,(s+r)/2),z(i,kt(6e-4,5e-4,r-s),t.edge,o*e,n-a*.5-25e-5,(s+r)/2)}function Ku(i,t,e,n,s,r,a=.0011){for(let o of[-1,1])z(i,kt(8e-4,s-n,a),t.bore,o*e,(n+s)/2,r),z(i,kt(6e-4,s-n,5e-4),t.edge,o*e,(n+s)/2,r+a*.5+25e-5)}function ph(i,t,e,n,s,r){for(let a of[-1,1])z(i,kt(7e-4,7e-4,r-s),t.edge,a*e,n,(s+r)/2)}function mr(i,t,e,n,s,r=.0022){for(let a of[-1,1])z(i,Ht(r,.003,10),t.edge,a*e+.0015,n,s,0,Math.PI/2),z(i,kt(8e-4,r*1.5,6e-4),t.bore,a*(e+.0016),n,s,.6)}function Ju(i,t,e,n,s,r,a,o){let l=e*Math.cos(Math.PI/8),c=l*Math.SQRT1_2;for(let u=0;u<r;u++){let h=s+u*a;for(let d of[-1,1])z(i,Re(.0016,.0062,o,.0016),t.bore,d*l,n,h),u%2===0&&z(i,Re(.0016,.0055,o*.8,.0016),t.bore,d*c,n-c,h,0,0,-d*Math.PI/4);z(i,Re(.0062,.0016,o,.0016),t.bore,0,n-l,h)}z(i,Ht(e*1.01,.004,8),t.edge,0,n,s+(r-1)*a+o,0,0,Math.PI/8)}function mh(i,t,e,n,s=t.stip){for(let r of[-1,1])z(i,Oe(e,.0016,5e-4),s,r*n,0,0)}function Lo(i,t,e,n,s,r,a,o=!1){let l=z(i,new Be(r,a),Db(t),o?-e:e,n,s,0,o?-Math.PI/2:Math.PI/2);return l.userData.keep=!0,l}function Qu(i,t,e,n,s,r,a,o=16){for(let l=0;l<r;l++)z(i,Ht(e,a*.4,o),t.bore,0,n,s+l*a)}function Hm(i,t,e,n,s){z(i,new un(.0055,.0012,6,16),t.steel,e,n,s,0,Math.PI/2)}function Do(i,t,e,n,s,r){let a=new L(t[0],t[1],-t[2]),o=new L(e[0],e[1],-e[2]),l=s.isObject3D?s:new Kt(s,r);return l.position.lerpVectors(a,o,n),l.quaternion.setFromUnitVectors(new L(0,0,1),o.sub(a).normalize()),i.add(l),l}function nd(i,t,e,n,s){let r=new L(e[0],e[1],-e[2]),o=new L(n[0],n[1],-n[2]).clone().sub(r),l=o.length(),c=new Yn(s*1.18,s*.88,l,18,16,!1),u=c.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),x=u.getZ(d),g=(p+l*.5)/l;if(Math.hypot(f,x)>1e-4){let y=Math.atan2(x,f),_=Math.min(1,g/.14)*Math.min(1,(1-g)/.08),w=1+(Math.sin(y*2+g*13)*.08+Math.sin(y*3-g*9)*.045)*_;u.setX(d,f*w),u.setZ(d,x*w)}}c.computeVertexNormals();let h=new Kt(c,t.sleeve);h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(h),Do(i,e,n,.08,new un(s*.94,s*.22,6,16),t.sleeve)}function Gm(i,t,e,n){let s=Do(i,e,n,.11,new Ae,null);s.add(new Kt(new un(.032,.0055,6,18),t.rubber));for(let u of[-.008,.008]){let h=new Kt(new un(.0335,.0022,5,16),t.rubber);h.position.z=u,s.add(h)}let r=new Ae;s.add(r);let a=new Kt(new Yn(.022,.023,.011,24),t.alum);a.position.y=.036,r.add(a);let o=new Kt(new un(.0195,.0026,8,24),t.steel);o.rotation.x=Math.PI/2,o.position.y=.0415,r.add(o);for(let u of[-.022,.022]){let h=new Kt(kt(.004,.005,.007),t.steel);h.position.set(u,.036,.007),r.add(h)}let l=new Kt(new js(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new Kt(new js(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function Nb(i,t,[e,n],s=.32,r=-.035){let a=new Ae;a.position.set(0,n,-e),a.rotation.x=-s,i.add(a),z(a,Re(.022,.09,.07,.007),t.glove,.024,0,.004);for(let o=0;o<3;o++)Oi(a,[.026,-.008-o*.022,.03],[-.02,-.008-o*.022,.036],.0095,t.glove);Oi(a,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Oi(a,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Oi(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),z(a,Re(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let o=0;o<3;o++)z(a,Re(.006,.014,.012,.002),t.gloveD,.031,-.008-o*.022,-.03);nd(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Oi(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),Do(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new un(.031,.007,6,14),t.gloveD)}function kb(i,t,[e,n],s=.024){z(i,Re(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Oi(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Oi(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),z(i,Re(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),nd(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Oi(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),Do(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new un(.029,.0065,6,14),t.gloveD),Gm(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function Fb(i,t,[e,n],s=.3){let r=new Ae;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),z(r,Re(.02,.082,.064,.006),t.glove,-.024,-.006,.01),z(r,Re(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let a=0;a<4;a++)Oi(r,[-.024,.014-a*.019,.036],[.022,.01-a*.019,.044],.0085,t.glove);for(let a=0;a<3;a++)z(r,Re(.006,.013,.011,.002),t.gloveD,-.03,.008-a*.019,.03);Oi(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Oi(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),Do(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new un(.029,.0065,6,14),t.gloveD),nd(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),Gm(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var id={p9(i,t,e){let n=Mi(i,"slide",e);z(n,Bm([[-.0113,-.0098],[.0113,-.0098],[.0113,.0105],[.0074,.0193],[-.0074,.0193],[-.0113,.0105]],.19,.0012),t.cera,0,0,-.064),z(n,Bm([[-.011,-.0097],[.011,-.0097],[.011,.0094],[.0072,.0187],[-.0072,.0187],[-.011,.0094]],.004,8e-4),t.edge,0,0,.124),z(n,Re(.0236,.026,.004,.0015),t.edge,0,.004,-.066);for(let r of[-1,1]){for(let a=0;a<9;a++)z(n,kt(.0014,.019,.0017),t.bore,r*.0124,0,-.058+a*.0042,.16);for(let a=0;a<5;a++)z(n,kt(.0014,.016,.0017),t.bore,r*.0124,.001,.088+a*.0042,-.16);z(n,kt(.0012,9e-4,.118),t.bore,r*.0125,.0072,.022),z(n,kt(.0012,9e-4,.03),t.bore,r*.0125,-.006,.098),z(n,kt(.0012,.0055,9e-4),t.bore,r*.0125,-.0033,.0835),z(n,kt(5e-4,8e-4,.17),t.edge,r*.0104,.0158,.03,0,0,r*.62)}z(n,kt(.006,.0012,.17),t.edge,0,.0208,.03),z(n,kt(.0026,.01,.036),t.bore,.0121,.009,.022),z(n,kt(.0095,.0014,.036),t.bore,.0044,.0207,.022),z(n,Re(.0022,.004,.016,8e-4),t.edge,.0128,.012,-.012);for(let r=0;r<3;r++)z(n,kt(.0056,.0012,.0085),t.bore,0,.0209,.07+r*.012);z(n,Re(.016,.0065,.008,.0012),t.steel,0,.0235,-.056);for(let r of[-.0052,.0052])z(n,kt(.0052,.0028,.008),t.steel,r,.0278,-.056),z(n,new Je(.0011,6,4),t.trit,r,.0276,-.0518);z(n,Re(.0034,.0088,.0065,.001),t.steel,0,.0248,.116),z(n,new Je(.0012,6,4),t.trit,0,.0274,.1128),z(i,Ht(.0066,.006),t.steel,0,.002,.123),z(i,Ht(.0045,.002),t.bore,0,.002,.128),z(i,fh([[.0067,0],[.0067,.001],[.0058,.0016],[.0045,.0016]],18),t.edge,0,.002,.1285),z(i,kt(.0098,.0075,.034),t.brassD,0,.0132,.022),z(i,Oe([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.062;r<.116;r+=.011)z(i,kt(.0245,.0032,.0045),t.bore,0,-.0255,r);for(let r of[-1,1])z(i,kt(8e-4,.0012,.18),t.bore,r*.0121,-.0112,.03),z(i,kt(8e-4,9e-4,.06),t.bore,r*.0121,-.0215,.085);z(i,Re(.0035,.0055,.02,.0015),t.steel,-.0132,-.0135,-.012),z(i,Re(.003,.0018,.008,8e-4),t.edge,-.0145,-.0115,-.006),z(i,Re(.0035,.009,.011,.0015),t.steel,-.0132,-.0175,.036),z(i,Re(.0038,.0065,.0065,.0015),t.steel,-.0148,-.034,-.016),Kn(i,t,-.0125,-.019,.012,.0022),Kn(i,t,.0125,-.019,.012,.0022),Kn(i,t,-.0135,-.022,-.052,.0022),Kn(i,t,.0135,-.022,-.052,.0022),z(i,new Be(.018,.0045),t.serial,.0122,-.0185,.062,0,Math.PI/2).userData.keep=!0,z(i,Oe([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),z(i,Oe([[-.066,-.016],[-.06,-.022],[-.08,-.026],[-.088,-.022],[-.082,-.017]],.022,.003),t.poly);for(let r of[-1,1])z(i,Oe([[-.024,-.036],[-.036,-.112],[-.08,-.106],[-.072,-.044]],.002,6e-4),t.stip,r*.0146,0,0),z(i,Oe([[-.0235,-.034],[-.0245,-.034],[-.0365,-.114],[-.0355,-.114]],.0016,0),t.bore,r*.0148,0,0);for(let r=0;r<4;r++)z(i,kt(.025,.0012,.0024),t.bore,0,-.06-r*.017,-.027-r*.0034,-.2);Io(i,t,t.poly,-.012,.036,-.028,-.054);let s=Mi(i,"mag",e);return z(s,kt(.024,.006,.046),t.steel,0,-.1225,-.058,.12),z(s,Re(.031,.009,.058,.003),t.poly,0,-.128,-.062,.12),z(s,kt(8e-4,.0035,.04),t.bore,.0157,-.128,-.062,.12),{sightH:.0285,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.1,-.062,-.38]}},vesper(i,t,e){z(i,Oe([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.cera),z(i,Oe([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),z(i,Oe([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),Io(i,t,t.poly,-.028,.03,-.044,-.07),z(i,Oe([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=Mi(i,"mag",e);z(n,Oe([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),z(n,kt(.028,.01,.055),t.poly,0,-.209,.079,.07),z(i,Ht(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8),z(i,Ht(.008,.06),t.steel,0,0,.29),z(i,Ht(.012,.036),t.steel,0,0,.35),z(i,Ht(.0048,.002),t.bore,0,0,.386),Po(i,t,-.11,.165,.03),z(i,kt(.018,.016,.03),t.alum,0,.047,.025);let s=z(i,new Be(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,z(i,fh([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),z(i,Ht(.006,.012),t.alum,0,.087,.022,Math.PI/2),z(i,Ht(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=z(i,Ht(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let a=z(i,new Je(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,Yu(i,t,-.088,.037);for(let l of[-.0215,.0215])Kn(i,t,l,-.018,-.015),Kn(i,t,l,-.018,.045);for(let l of[.012,-.02])z(i,Ht(.005,.19),t.alum,0,l,-.31);z(i,Oe([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),z(i,Ht(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),z(i,kt(.002,.016,.036),t.bore,.0212,.008,.03);let o=Mi(i,"bolt",e);z(o,kt(.002,.011,.03),t.steel,.0205,.008,.03),ph(i,t,.0192,.0302,-.11,.16),Hn(i,t,.0211,.019,-.118,.158),Hn(i,t,.0211,-.024,-.118,.02),Ku(i,t,.0211,-.028,.026,.125),Ku(i,t,.0211,-.028,.026,-.098),mr(i,t,.0205,.012,-.108),mr(i,t,.0205,-.014,.155),Lo(i,"VESPER 9MM GH-1182",.0213,-.012,.085,.05,.0062,!0),Hn(i,t,.0181,-.039,-.075,.028),Hn(i,t,.0171,-.05,.042,.094),z(i,Re(.003,.005,.016,.0012),t.steel,-.019,-.036,-.03,.3);for(let l=0;l<3;l++)z(i,kt(8e-4,.0016,.0016),t.edge,-.0186,-.031,-.041+l*.008);mh(i,t,[[-.042,-.05],[-.052,-.12],[-.088,-.116],[-.08,-.064]],.0155),Ju(i,t,.024,-.004,.19,4,.027,.016),z(i,Ht(.0123,.002),t.bore,0,0,.352);for(let l of[0,Math.PI/2])z(i,kt(.0255,.0024,.018),t.bore,0,0,.377,0,0,l);for(let l=0;l<5;l++)z(n,Ht(.0018,.003,8),t.bore,.0135,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);for(let l=0;l<5;l++)z(n,Ht(.0018,.003,8),t.bore,-.0105,-.082-l*.025,.07+.0125*(.024+l*.025)/.148,0,Math.PI/2);Hm(i,t,-.019,-.055,-.322);for(let l=0;l<8;l++)z(i,kt(.035,.0012,.002),t.bore,0,-.06+l*.012,-.3392);return{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.092,-.142,-.37]}},halcyon(i,t,e){z(i,Oe([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),z(i,Oe([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),z(i,Oe([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),Io(i,t,t.alum,-.025,.03,-.038,-.062);let n=Mi(i,"mag",e);z(n,Oe(zm(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)z(n,kt(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);z(i,Ht(.015,.17),t.alum,0,.004,-.27),z(i,Oe([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),z(i,kt(.042,.118,.012),t.rubber,0,-.017,-.36),z(i,Ht(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8),Ju(i,t,.025,.002,.15,6,.046,.024),Po(i,t,-.1,.125,.03),Po(i,t,.13,.42,.024),z(i,Ht(.0085,.08),t.steel,0,0,.42),z(i,Ht(.0105,.05,12),t.steel,0,0,.5);for(let c=0;c<6;c++){let u=c/6*Math.PI*2;z(i,kt(.0025,.0025,.026),t.bore,Math.cos(u)*.0098,Math.sin(u)*.0098,.535)}z(i,Ht(.0062,.002),t.bore,0,0,.551),Yu(i,t,.405,.03),z(i,Re(.048,.007,.016,.002),t.steel,0,.027,-.098),z(i,Ht(.006,.026),t.steel,.019,.012,-.08),z(i,kt(.002,.016,.04),t.bore,.0152,.01,.02);let s=Mi(i,"bolt",e);z(s,kt(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])Kn(i,t,c,-.014,-.085),Kn(i,t,c,-.014,.025),Kn(i,t,c,-.026,-.025),Kn(i,t,c,-.026,.005);z(i,Re(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),z(i,Re(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),z(i,Oe([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])z(i,Oe([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);z(i,Re(.044,.006,.048,.0025),t.alum,0,.099,.032),z(i,Ht(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),z(i,kt(.012,.008,.018),t.alum,0,.056,-.012),z(i,kt(.002,.005,.012),t.brass,-.0225,.068,.022);let r=z(i,new Be(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,Yu(i,t,-.075,.037);let a=z(i,kt(.033,.042,.002),t.clear,0,.074,.056);a.userData.keep=!0;let o=z(i,new un(.0045,35e-5,6,32),t.dot,0,.074,.055);o.userData.keep=!0;let l=z(i,new Je(6e-4,6,4),t.dot,0,.074,.055);l.userData.keep=!0,ph(i,t,.0136,.0302,-.098,.122),Hn(i,t,.0152,-.0062,-.09,.108,.0011),Hn(i,t,.0152,.022,-.095,.12),Hn(i,t,.0142,-.064,.04,.095),z(i,Re(.008,.009,.022,.003),t.alum,.0172,.013,-.055),z(i,Ht(.0042,.004,12),t.edge,.0172,.013,-.07),z(i,Ht(.0012,.05,8),t.steel,.0157,-.0015,-.005);for(let c=0;c<3;c++)z(i,kt(8e-4,.0016,.0016),t.edge,-.0152,-.013,-.066+c*.011);Lo(i,"HALCYON 5.56 GH-2290",.0143,-.048,.066,.046,.0056,!0),mr(i,t,.0225,.045,.066,.0018),mh(i,t,[[-.036,-.052],[-.047,-.118],[-.08,-.114],[-.07,-.062]],.0155,t.stipTan),z(i,Ht(.0175,.006,12),t.steel,0,.004,-.118);for(let c of[Math.PI/4,-Math.PI/4])z(i,kt(.036,.003,.0065),t.bore,0,.004,-.115,0,0,c);return Hn(i,t,.0201,.016,-.34,-.215),Hn(i,t,.0201,-.03,-.33,-.25),z(i,kt(.041,.004,.018),t.bore,0,-.052,-.33),Hm(i,t,-.0165,-.01,-.125),z(n,Re(.028,.008,.066,.002),t.poly,0,-.243,.117,.04),{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.552,mountU:.502,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){z(i,Oe([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),z(i,Ht(.0115,.44),t.steel,0,.012,.12),z(i,Ht(.0085,.002),t.bore,0,.012,.561),z(i,Ht(.011,.37),t.steel,0,-.016,.12),z(i,Ht(.0125,.016),t.steel,0,-.016,.49),z(i,kt(.012,.03,.012),t.steel,0,-.002,.47),z(i,new Je(.0028,8,6),t.brass,0,.0255,.552),z(i,kt(.034,.004,.18),t.steel,0,.0255,.2);let n=Mi(i,"pump",e);z(n,Ht(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)z(n,Ht(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);z(i,Oe([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),z(i,kt(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),Io(i,t,t.steel,-.02,.035,-.028,-.054),z(i,kt(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let a=-.02+r*.022;z(i,Ht(.0105,.044,12),t.hull,-.031,-.012,a,Math.PI/2),z(i,Ht(.011,.011,12),t.brass,-.031,-.023,a,Math.PI/2)}z(i,kt(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])Kn(i,t,r,-.01,-.04),Kn(i,t,r,-.01,.03);ph(i,t,.0152,.0315,-.066,.098),Hn(i,t,.0171,.02,-.08,.115),Hn(i,t,.0171,-.022,-.085,.115),Ku(i,t,.0171,-.028,.03,.108),z(i,kt(.002,.017,.05),t.bore,.0171,.006,.045),z(i,kt(.0015,.015,.02),t.edge,.0166,.006,.03),z(i,Ht(.0035,.04,10),t.steel,.02,-.026,0,0,Math.PI/2),z(i,Ht(.0037,.003,10),t.hull,.0205,-.026,0,0,Math.PI/2),mr(i,t,.017,-.016,-.065),mr(i,t,.017,-.016,.098),Lo(i,"BREAKER 12GA GH-0731",.0172,-.014,.05,.06,.0065);for(let r of[.2,.346])z(n,Ht(.0228,.004,20),t.steel,0,-.008,r).scale.set(1,.92,1);Qu(i,t,.0128,-.016,.493,3,.005,12),mr(i,t,.006,-.002,.464,.0016),mh(i,t,[[-.095,.012],[-.095,-.026],[-.15,-.045],[-.16,.006]],.0183),z(i,new un(.0055,.0012,6,16),t.steel,0,-.106,-.33,0,Math.PI/2);for(let r=0;r<8;r++)z(i,kt(.002,.0012,.006),t.bore,0,.0275,.13+r*.024);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){z(i,Oe([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),z(i,Oe([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),z(i,Oe([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),Io(i,t,t.alum,-.028,.032,-.043,-.068);let n=Mi(i,"mag",e);z(n,Oe(zm(.11,.046,-.07,.13,.016),.028,.003),t.steel),z(n,kt(.032,.01,.072),t.poly,0,-.2,.094),z(i,Ht(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8),Ju(i,t,.028,.003,.17,6,.05,.026),Po(i,t,-.115,.14,.034),Po(i,t,.145,.49,.029),z(i,Ht(.0095,.12),t.steel,0,0,.5),z(i,Ht(.015,.065),t.steel,0,0,.62);for(let o=0;o<3;o++)for(let l of[-.0152,.0152])z(i,kt(.003,.016,.009),t.bore,l,0,.634+o*.016);z(i,Ht(.0055,.002),t.bore,0,0,.686),z(i,Ht(.016,.19),t.alum,0,.004,-.31),z(i,Oe([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),z(i,kt(.047,.138,.012),t.rubber,0,-.032,-.41),z(i,kt(.046,.006,.016),t.alum,0,.031,-.112),z(i,kt(.002,.017,.045),t.bore,.0167,.012,.02);let s=Mi(i,"bolt",e);z(s,kt(.002,.012,.04),t.steel,.016,.012,.02);for(let o of[-.016,.016])Kn(i,t,o,-.015,-.095),Kn(i,t,o,-.015,.03),Kn(i,t,o,-.028,-.028);for(let o of[-.03,.085])z(i,kt(.03,.026,.016),t.alum,0,.05,o),z(i,fh([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,o);z(i,fh([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),z(i,Ht(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),z(i,Ht(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),z(i,Ht(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),z(i,Ht(.0225,.001,28),t.glass,0,.074,.209);let r=Mi(i,"lens",e),a=z(r,new js(.0172,32),t.glass,0,.074,-.114);a.userData.keep=!0,ph(i,t,.0148,.0342,-.11,.135),Hn(i,t,.0167,-.0082,-.105,.12,.0011),Hn(i,t,.0167,.025,-.112,.135),Hn(i,t,.0157,-.066,.045,.11),z(i,Re(.008,.009,.022,.003),t.alum,.019,.016,-.062),z(i,Ht(.0042,.004,12),t.edge,.019,.016,-.077),Lo(i,"MARROW 7.62 GH-3355",.0157,-.05,.078,.046,.0056,!0),mr(i,t,.0165,.02,.12),mh(i,t,[[-.038,-.056],[-.05,-.122],[-.086,-.118],[-.076,-.066]],.016,t.stipOdg);for(let o of[-.24,-.33])z(i,Ht(.0045,.006,12),t.edge,.0285,.047,o,0,Math.PI/2);Hn(i,t,.0226,.036,-.395,-.2),Hn(i,t,.0226,-.06,-.39,-.23),z(i,Ht(.005,.003,12),t.bore,.0242,-.08,-.38,0,Math.PI/2),Qu(i,t,.0218,.074,-.108,7,.006,24);for(let o of[.1,.104,.108])z(i,Ht(.0113,.0012,20),t.bore,0,o,.035,Math.PI/2);for(let o of[.0126,.0166,.0206])z(i,Ht(.0113,.0012,20),t.bore,o,.074,.035,0,Math.PI/2);for(let o=0;o<10;o++){let l=o/10*Math.PI*2;z(i,kt(8e-4,.004,.0012),t.edge,Math.cos(l)*.0114,.106,.035+Math.sin(l)*.0114,0,-l)}return z(i,kt(.0012,.0016,.004),t.edge,0,.0962,-.085),Lo(i,"GH 3-12x44",.0158,.074,.03,.034,.0045,!0),{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},ju={};function Vm(i){if(ju[i])return ju[i];let t=td(),e=new Ae,n=id[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&o.deleteAttribute(h);let l=a.material.color||new zt(.2,.2,.2),c=o.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([l.r,l.g,l.b],h*3);o.setAttribute("color",new Ne(u,3)),o.setAttribute("uv",new Ne(new Float32Array(c*2),2)),s.push(o),a.geometry.dispose()});let r=pr(s);return s.forEach(a=>a.dispose()),r.rotateY(Math.PI),ju[i]={geo:r,meta:n}}var Ub={vesper:[-.335,-.017,.034],halcyon:[-.355,-.017,.04],marrow:[-.405,-.032,.045],breaker:[-.375,-.048,.036]};function Ob(i,t,e,n,s,r){if(!s)return;let a=d=>s[d]&&Rt[s[d].key]?Rt[s[d].key].mod:null,o=a("muzzle");if(o){let d=(e.mountU??e.muzzleU)-.004,f=o.r,p=o.len;if(o.noise<1)z(i,Ht(f,p,20),t.alum,0,0,d),z(i,Ht(f*1.05,.014,20),t.steel,0,0,d),z(i,Ht(f*1.03,.008,20),t.steel,0,0,d+p-.008),Qu(i,t,f*1.012,0,d+.03,Math.floor((p-.05)/.012),.012,20),z(i,Ht(f*.42,.002),t.bore,0,0,d+p);else{z(i,Ht(f,p,12),t.steel,0,0,d);for(let x=0;x<3;x++)for(let g of[-1,1])z(i,kt(.003,f*1.1,.007),t.bore,g*f*.92,0,d+.012+x*.012);z(i,Ht(f*.55,.002),t.bore,0,0,d+p)}e.muzzleU=d+p}let l=a("grip");if(l&&e.fore&&!n.pump){let d=e.fore[0]+.065,f=e.fore[1]+.008;if(l.ads<1)z(i,Oe([[d-.05,f],[d+.03,f],[d+.03,f-.014],[d-.035,f-.032]],.02,.003),t.poly);else{z(i,Oe([[d-.013,f],[d+.014,f],[d+.011,f-.085],[d-.013,f-.082]],.022,.004),t.poly);for(let p=0;p<4;p++)z(i,kt(.0226,.0012,.027),t.bore,0,f-.022-p*.015,d);z(i,Ht(.0118,.006,14),t.poly,0,f-.085,d,Math.PI/2)}}let c=a("mag");if(c&&n.mag){let d=c.magK>=2?1.5:1.3,f=e.magAt?e.magAt[1]+.01:-.118;n.mag.scale.y=d,n.mag.position.y=f*(1-d)}let u=a("stock"),h=Ub[r];if(u&&h){let[d,f,p]=h;if(u.recoil<1){z(i,Re(p*1.06,.12,.016,.004),t.rubber,0,f,d-.006),z(i,Re(p*.85,.012,.1,.003),t.poly,0,f+.058,d+.07);for(let x of[-1,1])z(i,Ht(.0035,.004,10),t.edge,x*p*.43+.002,f+.05,d+.07,0,Math.PI/2)}else z(i,Re(p*.9,.1,.008,.003),t.alum,0,f,d-.002)}}function Wm(i){let t=td(),e=new Ae;return id[i](e,t,{}),ed(e),e}function Xm(i,t=null){let e=td(),n=new Ae,s={},r=id[i](n,e,s);return Ob(n,e,r,s,t,i),Nb(n,e,r.grip,r.tilt,r.trigV),r.fore?kb(Mi(n,"lh",s),e,r.fore,r.foreR):Fb(Mi(n,"lh",s),e,r.grip,r.tilt),ed(n),r.ads=[0,-r.sightH,r.eyeU-r.eyeDist],{group:n,meta:r,parts:s}}function gh(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var Fo=new Ts(new Uint8Array([0,0,0,255]),1,1);Fo.needsUpdate=!0;var Ze={tRefl:{value:Fo},uReflMat:{value:new jt},uReflOn:{value:0},tAO:{value:null},uWorld:{value:92},uTime:{value:0}},No=new L,xh=new L,yh=new L,sd=new jt,ko=new si,qm=new Le,cs=new Le,_h=class{constructor(){this.rt=new Ke(4,4,{type:an,generateMipmaps:!0,minFilter:gi}),this.cam=new nn,this.hide=[],this.scale=.5,this.on=!0,Ze.tRefl.value=this.rt.texture}setSize(t,e,n){this.scale=n,this.on=n>0,this.on&&this.rt.setSize(Math.max(4,t*n|0),Math.max(4,e*n|0))}render(t,e,n){if(!this.on){Ze.uReflOn.value=0,Ze.tRefl.value=Fo;return}let s=this.cam;n.updateMatrixWorld(),No.setFromMatrixPosition(n.matrixWorld),sd.extractRotation(n.matrixWorld),xh.set(0,0,-1).applyMatrix4(sd).add(No),yh.set(0,1,0).applyMatrix4(sd),s.position.set(No.x,-No.y,No.z),s.up.set(yh.x,-yh.y,yh.z),s.lookAt(xh.x,-xh.y,xh.z),s.far=n.far,s.updateMatrixWorld();let r=s.projectionMatrix;r.copy(n.projectionMatrix),r.elements[8]*=-1,r.elements[12]*=-1,Ze.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r).multiply(s.matrixWorldInverse),ko.set(new L(0,1,0),0).applyMatrix4(s.matrixWorldInverse),cs.set(ko.normal.x,ko.normal.y,ko.normal.z,ko.constant);let a=r.elements;qm.set((Math.sign(cs.x)+a[8])/a[0],(Math.sign(cs.y)+a[9])/a[5],-1,(1+a[10])/a[14]);let o=cs.dot(qm);Math.abs(o)>1e-5&&(cs.multiplyScalar(2/o),a[2]=cs.x,a[6]=cs.y,a[10]=cs.z+1-.003,a[14]=cs.w),s.projectionMatrixInverse.copy(r).invert(),Ze.uReflOn.value=0,Ze.tRefl.value=Fo;for(let c of this.hide)c.visible=!1;let l=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(l);for(let c of this.hide)c.visible=!0;Ze.tRefl.value=this.rt.texture,Ze.uReflOn.value=1}dispose(){this.rt.dispose(),Ze.tRefl.value===this.rt.texture&&(Ze.tRefl.value=Fo)}},Ym=`
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;function Zm(i,t,e=0,n=0){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ze,{uReflK:{value:t},uWet:{value:e},uSeam:{value:n}}),s.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Ym),s.fragmentShader=`uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"floorLook"),i}function Km(i,t=!1){return i.userData.look||(i.userData.look=!0,i.onBeforeCompile=e=>{e.uniforms.uReflMat=Ze.uReflMat,e.vertexShader=`uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;
`+e.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+Ym),e.fragmentShader=`varying vec3 vLkW;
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
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);`:""))},i.customProgramCacheKey=()=>"wallLook"+(t?"P":"")),i}function Jm(i,t=.9){return i.userData.look||(i.userData.look=!0,i.depthWrite=!1,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${t.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`)},i.customProgramCacheKey=()=>"glassLook"),i}function jm(i){let e=368,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,e,e),s.filter=`blur(${8*.55}px)`,s.fillStyle="rgba(0,0,0,0.62)";for(let o=0;o<46;o++)for(let l=0;l<46;l++)i.at(l,o)===1&&s.fillRect(l*8-1.5,o*8-1.5,11,11);s.fillStyle="rgba(0,0,0,0.5)";let r=8/2;for(let o of i.colliders||[])o.y1>.25&&s.fillRect(o.x0*r-1,o.z0*r-1,(o.x1-o.x0)*r+2,(o.z1-o.z0)*r+2);s.filter="none";let a=new Jn(n);return a.colorSpace=Ni,a.flipY=!1,a.minFilter=Mn,a.generateMipmaps=!1,Ze.tAO.value&&Ze.tAO.value.dispose(),Ze.tAO.value=a,Ze.uWorld.value=92,a}var $m={matrix:{top:[.004,.008,.011],hor:[.022,.042,.047],haze:[.026,.05,.055],bld:[.008,.012,.014],win:[.55,.75,.78],win2:[.9,.7,.45],acc:[.15,1.4,1.2],sun:[0,0,0],rain:1,lit:.32,fog:1},solstice:{top:[.22,.3,.5],hor:[1.7,.95,.48],haze:[.62,.4,.27],bld:[.13,.095,.1],win:[1.9,1.3,.62],win2:[1,1.1,1.3],acc:[2.2,1,.4],sun:[6,3.4,1.4],rain:0,lit:.55,fog:.6}},Bb=`
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,zb=`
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
}`,vh=[];function Qm(i="solstice"){let t=$m[i]||$m.solstice,e=s=>new L(...s),n=new dn({uniforms:{uTime:{value:0},uRain:{value:t.rain},uLit:{value:t.lit},uFogK:{value:t.fog},uTop:{value:e(t.top)},uHor:{value:e(t.hor)},uHaze:{value:e(t.haze)},uBld:{value:e(t.bld)},uWin:{value:e(t.win)},uWin2:{value:e(t.win2)},uAcc:{value:e(t.acc)},uSunC:{value:e(t.sun)},uSun:{value:new L(-40,7,-25).normalize()}},vertexShader:Bb,fragmentShader:zb});return vh.push(n),vh.length>3&&vh.shift(),n}function tg(i){Ze.uTime.value+=i;for(let t of vh)t.uniforms.uTime.value+=i;for(let t of gr)t(Ze.uTime.value)}function eg(i){return i.onBeforeCompile=t=>{t.uniforms.uTime=Ze.uTime,t.vertexShader=`varying vec3 vBmW; varying float vBmF;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`),t.fragmentShader=`uniform float uTime; varying vec3 vBmW; varying float vBmF;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`)},i.customProgramCacheKey=()=>"beamLook",i}var gr=[],rd=[],Uo=i=>rd.push(i),ng=()=>rd.splice(0);function ig(){gr.length=0,rd.length=0}function Oo(i=4583644,t=.6,e=1,n=!1){return new dn({defines:n?{LAND:1}:{},uniforms:{uTime:Ze.uTime,uCol:{value:new zt(i).multiplyScalar(e)},uSpin:{value:t}},vertexShader:`uniform float uTime, uSpin; varying vec3 vWP, vWN, vLP;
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
}`,transparent:!0,blending:oi,depthWrite:!1,side:mn})}function sg(){return new dn({uniforms:{uTime:Ze.uTime},vertexShader:"varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vL, vWP, vWN;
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
}`,transparent:!0,depthWrite:!1})}function rg(i=.9){return new dn({uniforms:{uTime:Ze.uTime,tRefl:Ze.tRefl,uReflMat:Ze.uReflMat,uReflOn:Ze.uReflOn,uDepth:{value:i}},vertexShader:"uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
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
}`})}var Nt=Math.random,Vn=ut,Te=i=>new pn(i),Bs=(i,t,e)=>new ke({color:new zt(i,t,e)});function je(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function Hb(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function Bi(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let a=(Nt()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function zo(i,t,e,n,s,r){let a=Hb(e);return{map:Tn(t,r,!0),normalMap:Zn(a,i,s,r),roughnessMap:n?Tn(n,r):null}}function Gb(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let u=-20;u<=20;u++){let h=c*128+u*32,d=-c*128+u*32;for(let f of[[h,d,128,32],[h+128,d+32-128,32,128]]){let p=(f[0]%512+512)%512,x=(f[1]%512+512)%512,g=p+","+x+","+f[2];n.has(g)||(n.add(g),s.push([p,x,f[2],f[3]]))}}let r=(c,u)=>{for(let h of s)for(let d of[0,-512])for(let f of[0,-512])u(c,h[0]+d,h[1]+f,h[2],h[3])},a=je(512,512,c=>{for(let u of s)u.c=`hsl(${24+Nt()*9},${38+Nt()*16}%,${25+Nt()*13}%)`;r(c,(u,h,d,f,p)=>{let x=s.find(m=>(m[0]-h)%512===0&&(m[1]-d)%512===0&&m[2]===f);u.fillStyle=x.c,u.fillRect(h,d,f,p),u.save(),u.beginPath(),u.rect(h,d,f,p),u.clip();let g=f>p;for(let m=0;m<7;m++){u.strokeStyle=`rgba(${Nt()<.5?"35,18,8":"120,72,38"},${.12+Nt()*.18})`,u.lineWidth=.6+Nt()*1.4,u.beginPath();let y=Nt()*(g?p:f),_=.02+Nt()*.05,v=1+Nt()*2,w=Nt()*6;for(let M=0;M<=(g?f:p);M+=4)g?u.lineTo(h+M,d+y+Math.sin(M*_+w)*v):u.lineTo(h+y+Math.sin(M*_+w)*v,d+M);u.stroke()}u.restore(),u.strokeStyle="rgba(18,9,4,.75)",u.lineWidth=1.5,u.strokeRect(h+.5,d+.5,f-1,p-1)}),Bi(c,512,512,10)}),o=je(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(u,h,d,f,p)=>{u.fillStyle=`rgb(${215+Nt()*40|0},0,0)`,u.strokeStyle="#000",u.lineWidth=2.5,u.strokeRect(h,d,f,p)})}),l=je(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(u,h,d,f,p)=>{u.strokeStyle="rgb(220,220,220)",u.lineWidth=2,u.strokeRect(h,d,f,p)}),Bi(c,512,512,30)});return zo(512,a,o,l,3,1)}function ad(i="solstice"){let n=i==="matrix",s=(l,c,u)=>{let h=n?6:4;for(let d=0;d<h;d++){let f=c+Nt()*256,p=u+Nt()*256,x=Nt()*6.28,g=[];for(let y=0;y<70;y++)g.push([f,p]),x+=(Nt()-.5)*.5,f+=Math.cos(x)*6,p+=Math.sin(x)*6;let m=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[y,_]of m)l.lineWidth=y*(.5+Nt()),l.strokeStyle=_,l.beginPath(),g.forEach(v=>l.lineTo(v[0],v[1])),l.stroke()}},r=je(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=c*256,d=u*256,f=l.createLinearGradient(h,d,h+256,d+256);if(n){let p=26+Nt()*10;f.addColorStop(0,`rgb(${p},${p+5},${p+7})`),f.addColorStop(1,`rgb(${p-6},${p-1},${p+1})`)}else{let p=222+Nt()*10;f.addColorStop(0,`rgb(${p},${p-8},${p-18})`),f.addColorStop(1,`rgb(${p-12},${p-20},${p-32})`)}l.fillStyle=f,l.fillRect(h,d,256,256),l.save(),l.beginPath(),l.rect(h,d,256,256),l.clip(),l.filter="blur(3px)";for(let p=0;p<4;p++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+Nt()*35|0},${145+Nt()*30|0},${100+Nt()*25|0},0.08)`,l.beginPath(),l.ellipse(h+Nt()*256,d+Nt()*256,28+Nt()*55,16+Nt()*38,Nt()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,h,d),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Bi(l,512,512,4)}),a=je(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),o=je(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=(n?42:32)+(Nt()*(n?16:24)|0);l.fillStyle=`rgb(${h},${h},${h})`,l.fillRect(c*256,u*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(Nt()*512,Nt()*512,30+Nt()*75,16+Nt()*40,Nt()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();Bi(l,512,512,n?12:10)});return zo(512,r,a,o,n?2.6:2,1)}function Vb(){let t=je(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,a,o)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,a),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,o*.55,o*.18,o*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,a,o*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,a,o*.14,0,7),n.fill()};s(128,128,44);for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s(r,a,30);n.fillStyle="#ababab";for(let[r,a]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,a,6,0,7),n.fill();Bi(n,256,256,34)}),e=Qn(256,{blur:0});return{map:Tn(t,2,!0),normalMap:Zn(e,256,2.2,2),roughnessMap:null}}function Wb(){let e=je(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32){let l=228+Nt()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(o+1.5,a+1.5,29,29)}Bi(r,256,256,6)}),n=je(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)}),s=je(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)});return zo(256,e,n,s,2,1)}var bh={};function lg(i="solstice"){if(bh[i])return bh[i];let t=i==="matrix",e=Vb(),n=Gb(),s=ad(i),r=Wb();return bh[i]=[Te({...e,roughness:.97,normalScale:new Vn(.7,.7)}),Te({...n,roughness:1,normalScale:new Vn(.6,.6),envMapIntensity:1.15}),Te({...s,roughness:1,normalScale:new Vn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Te({...r,color:t?new zt(2239534):new zt(16777215),roughness:t?.5:1,normalScale:new Vn(.6,.6),envMapIntensity:t?1.4:.8})],bh[i]}var Mh={};function cg(i="solstice"){if(Mh[i])return Mh[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,a=Math.round(e-1*n),o=a+12,l=e-22,c=(p,x,g)=>{p.save(),p.translate(x,g),p.scale(1,s),p.beginPath();for(let m of[1,-1])p.moveTo(0,-46),p.bezierCurveTo(m*34,-34,m*38,2,m*10,12),p.bezierCurveTo(m*34,20,m*22,44,0,50);p.fill(),p.beginPath(),p.arc(0,-56,6,0,7),p.fill(),p.lineWidth=3;for(let m of[1,-1])p.beginPath(),p.arc(m*30,-6,10,.5,5.6),p.stroke(),p.beginPath(),p.moveTo(m*8,54),p.quadraticCurveTo(m*30,64,m*44,52),p.stroke();p.restore()},u=(p,x,g,m,y,_,v,w)=>{if(p.fillStyle=x,p.fillRect(0,0,e,a),w){p.save(),p.beginPath(),p.rect(0,r,e,a-r),p.clip();for(let M=0;M<8;M++)for(let b=-1;b<5;b++)w(p,b*128+M%2*64+64,r+30+M*128*s);p.restore()}p.fillStyle=g,p.fillRect(0,0,e,r),p.fillStyle=m,p.fillRect(0,a,e,o-a),p.fillStyle=y,p.fillRect(0,o,e,l-o);for(let M of[18,e/2+10])p.fillStyle=_,p.fillRect(M,o+14,e/2-28,l-o-28);p.fillStyle=v,p.fillRect(0,l,e,e-l)},h=je(e,e,p=>{if(t){u(p,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),p.save(),p.beginPath(),p.rect(0,r,e,a-r),p.clip();for(let m=0;m<14;m++){let y=Nt()*e,_=r+Nt()*(a-r),v=Math.PI*.48+(Nt()-.5)*.6;p.strokeStyle=m%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",p.lineWidth=1.2+Nt()*2.8,p.beginPath();for(let w=0;w<45;w++)p.lineTo(y,_),v+=(Nt()-.5)*.4,y+=Math.cos(v)*6,_+=Math.sin(v)*6;p.stroke()}p.restore(),p.fillStyle="rgba(6,10,11,0.55)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,a-r);p.fillStyle="rgba(130,114,78,0.28)",p.fillRect(0,r,e,2),p.fillRect(0,a+2,e,2)}else{u(p,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(m,y,_)=>{m.fillStyle="rgba(155,115,62,.14)",m.strokeStyle="rgba(155,115,62,.14)",c(m,y,_)}),p.fillStyle="rgba(110,82,52,.14)";for(let m=0;m<e;m+=128)p.fillRect(m,r,2,a-r);p.fillStyle="#c89e52",p.fillRect(0,r,e,3),p.fillStyle="#2c180c",p.fillRect(0,a-3,e,3),p.fillRect(0,o-2,e,3),p.fillStyle="rgba(255,220,160,.28)",p.fillRect(0,a+2,e,2)}let x=p.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),p.fillStyle=x,p.fillRect(0,0,e,72);let g=p.createLinearGradient(0,e-56,0,e);g.addColorStop(0,"rgba(8,4,2,0)"),g.addColorStop(1,"rgba(8,4,2,0.5)"),p.fillStyle=g,p.fillRect(0,e-56,e,56),Bi(p,e,e,6)}),d=je(e,e,p=>u(p,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,g,m)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,g,m)})),f=je(e,e,p=>u(p,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Mh[i]=Te({...zo(e,h,d,f,5,1),roughness:1,normalScale:new Vn(.8,.8),envMapIntensity:t?1.25:.9}),Mh[i]}var Sh={};function hg(i="solstice"){if(Sh[i])return Sh[i];let t=i==="matrix",e=256,n=26,s=je(e,e,a=>{a.fillStyle=t?"#131a1c":"#efe5d2",a.fillRect(0,0,e,e);let o=a.createLinearGradient(0,n,0,e-n);t?(o.addColorStop(0,"#0c1113"),o.addColorStop(.2,"#182124"),o.addColorStop(1,"#131a1c")):(o.addColorStop(0,"#bfa98c"),o.addColorStop(.16,"#f2e8d4"),o.addColorStop(1,"#e6dac4")),a.fillStyle=o,a.fillRect(n,n,e-2*n,e-2*n),a.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",a.lineWidth=2.5,a.strokeRect(n,n,e-2*n,e-2*n),a.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),Bi(a,e,e,5)}),r=je(e,e,a=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),a.fillStyle="#555",a.fillRect(n,n,e-2*n,e-2*n),a.fillStyle="#888",a.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return Sh[i]=Te({...zo(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new Vn(.7,.7)}),Sh[i]}var wh=null;function od(){if(wh)return wh;let i=(p,x)=>je(256,256,(g,m,y)=>{g.fillStyle=p,g.fillRect(0,0,m,y);for(let _=0;_<80;_++){let v=Nt()*y,w=2+Nt()*6,M=.01+Nt()*.03,b=Nt()*6;g.strokeStyle=`rgba(${Nt()<.6?x:"160,110,70"},${.12+Nt()*.25})`,g.lineWidth=.6+Nt()*2,g.beginPath();for(let S=0;S<=m;S+=4)g.lineTo(S,v+Math.sin(S*M+b)*w);g.stroke()}Bi(g,m,y,8)}),t=Qn(128,{blur:1}),e=Qn(128,{blur:0}),n=Zn(t,128,1.5,3),s=Zn(e,128,2.5,12),r=Us(t,128,.5,.25,3),a=p=>(p.userData.box=!0,p),o=a(Te({map:Tn(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new Vn(.2,.2),envMapIntensity:1.1})),l=a(Te({map:Tn(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new Vn(.2,.2)})),c=p=>a(Te({color:p,roughness:.95,normalMap:s,normalScale:new Vn(.5,.5)})),u=ad(),h=ad("matrix"),d=Tn(je(512,512,(p,x,g)=>{p.fillStyle="#0b1012",p.fillRect(0,0,x,g);for(let m=0;m<16;m++){let y=m*32+2;p.fillStyle=m%3===0?"#141c1f":"#101618",p.fillRect(8,y,x-16,28),p.strokeStyle="#222e32",p.lineWidth=1,p.strokeRect(8,y,x-16,28),p.fillStyle="#070a0b";for(let _=22;_<x-110;_+=14)p.fillRect(_,y+7,8,14);for(let _=0;_<4;_++){let v=x-92+_*18,w=Nt();p.fillStyle=w<.55?"#4ce8d8":w<.8?"#58e078":"#e8a848",p.fillRect(v,y+11,5,5)}}}),1,!0),f=Tn(je(256,192,(p,x,g)=>{p.fillStyle="#081416",p.fillRect(0,0,x,g),p.strokeStyle="#2b7a74",p.lineWidth=2,p.strokeRect(6,6,x-12,g-12),p.fillStyle="#4ce0cf",p.fillRect(14,14,x-28,18),p.fillStyle="#081416",p.font="bold 11px monospace",p.fillText("MATRIX // NODE_60F",20,27),p.fillStyle="rgba(76,224,207,0.75)";for(let m=0;m<6;m++)p.fillRect(16,44+m*16,80+m*53%110,6);p.strokeStyle="#6cf5e6",p.lineWidth=2,p.beginPath();for(let m=16;m<x-16;m+=6)p.lineTo(m,158+Math.sin(m*.08)*12);p.stroke()}),1,!0);return wh={wood:o,oak:l,dark:a(Te({map:o.map,color:6969938,roughness:.45,normalMap:n,normalScale:new Vn(.2,.2)})),leather:a(Te({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new Vn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:a(Te({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,roughness:1,normalScale:new Vn(.3,.3)})),darkMarble:a(Te({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new Vn(.4,.4),envMapIntensity:1.3})),darkMetal:Te({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new Vn(.18,.18)}),rackFace:Te({map:d,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Te({map:f,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Te({color:13936212,metalness:.95,roughness:.24}),steel:Te({color:9409947,metalness:.85,roughness:.35}),black:Te({color:1908257,metalness:.6,roughness:.45}),ceramic:Te({color:1710620,roughness:.25}),white:Te({color:16052714,roughness:.3}),plant:Te({color:2905128,roughness:.7}),green:Te({color:4147770,roughness:.7}),red:Te({color:9053216,roughness:.5}),amber:Te({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Te({color:1853988,roughness:.08,emissive:666128}),bottleC:Te({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:Jm(Te({color:12577023,transparent:!0,opacity:.14,roughness:.04,metalness:.3})),shade:Bs(2.2,1.45,.8),bulb:Bs(3.6,2.6,1.6),led:Bs(2.1,1.4,.85),cyanLed:Bs(.45,2.05,1.95),whiteLed:Bs(1.85,2.15,2.2),back:Bs(1.1,.62,.32),candle:Bs(3,1.6,.6),screen:Bs(.4,1.4,2.6)},wh}var We=(i,t,e,n=.04)=>new Fs(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),yt=(i,t,e)=>new hn(i,t,e),ge=(i,t,e=16,n=i,s=!1)=>new Yn(n,i,t,e,1,s),Bo=(i,t=20)=>new nr(i.map(e=>new Vn(e[0],e[1])),t);function X(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,u=1,h=1){let d=new Kt(t,e);return d.position.set(n,s,r),d.rotation.set(a,o,l),d.scale.set(c,u,h),i.add(d),d}function xr(i,t,e,n){let s=new Ae;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function Xb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s));n[s*2]=r>=a&&r>=o?t.getZ(s):t.getX(s),n[s*2+1]=a>r&&a>o?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Ne(n,2))}function ld(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[],r=[],a=new Set;i.traverse(o=>{o.userData.dyn&&(r.push(o),o.traverse(l=>a.add(l)))}),i.traverse(o=>{if(!o.isMesh||a.has(o))return;let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();l.applyMatrix4(o.matrixWorld);for(let c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);(o.material.userData.box||!l.attributes.uv)&&Xb(l),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(l),s.push(o.geometry)});for(let[o,l]of n){let c=pr(l);l.forEach(h=>h.dispose());let u=new Kt(c,o);u.receiveShadow=!0,u.castShadow=e,t.add(u)}s.forEach(o=>o.dispose());for(let o of r)o.matrixWorld.decompose(o.position,o.quaternion,o.scale),t.add(o)}function ag(i,t,e,n,s){let r=xr(i,e,n,s);X(r,We(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[a,o]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])X(r,ge(.018,.44,8),t.wood,a,.22,o);X(r,We(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),X(r,yt(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),X(r,yt(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var qb=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],Th=null;function og(){if(Th)return Th;let i=Oo(4583644,.35,.7);return i.wireframe=!0,Th={wire:i,globe:Oo(4583644,.35,.4,!0),ring:Oo(8059135,-.25,1),cone:Oo(4583644,0,.18),liquid:sg()},Th}var cd={bed:(i,t)=>{X(i,We(1.85,.3,2,.03),t.wood,0,.15,.02),X(i,We(1.74,.24,1.9,.07),t.cloth,0,.42,.02),X(i,We(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])X(i,We(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);X(i,We(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)X(i,new Je(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{X(i,We(1.9,.3,.86,.05),t.leather,0,.25,0),X(i,We(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])X(i,We(.18,.56,.86,.07),t.leather,e*.86,.38,0),X(i,We(.8,.14,.64,.06),t.leather,e*.41,.46,.06),X(i,We(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])X(i,ge(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{X(i,ge(.3,.03,24),t.black,0,.015,0),X(i,ge(.06,.72,12),t.black,0,.37,0),X(i,ge(.55,.04,32),t.oak,0,.74,0),X(i,ge(.585,.02,32),t.cloth,0,.77,0),X(i,ge(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])X(i,ge(.11,.012,20),t.white,e,.787,0),X(i,ge(.025,.1,10,.03),t.glass,e*.6,.83,.25);X(i,ge(.035,.07,10),t.candle,0,.82,0),X(i,Bo([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),ag(i,t,-.74,0,Math.PI/2),ag(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{X(i,ge(.2,.02,20),t.brass,0,.01,0),X(i,ge(.025,.68,10),t.brass,0,.35,0),X(i,new un(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),X(i,We(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{X(i,Bo([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),X(i,ge(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;X(i,new Je(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+Nt()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){X(i,We(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),X(i,yt(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),X(i,We(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])X(i,yt(.045,3.4-.44,.045),t.black,n,3.4/2,s),X(i,yt(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}X(i,We(1.52,.14,1.52,.025),t.dark,0,.07,0),X(i,We(1.42,.22,1.42,.02),t.brass,0,.24,0),X(i,yt(1.22,3.4-.56,1.22),t.wood,0,3.4/2,0),X(i,We(1.42,.22,1.42,.02),t.brass,0,3.4-.22,0),X(i,We(1.5,.12,1.5,.02),t.dark,0,3.4-.06,0);for(let n of[.38,1.15,3.4-.36])X(i,yt(1.27,.032,1.27),t.brass,0,n,0)},shelf:(i,t)=>{for(let s of[-1,1])X(i,yt(.06,2.3,.46),t.wood,s*.9,1.15,-.74);X(i,yt(1.76,2.3,.03),t.back,0,1.15,-.96),X(i,yt(1.84,.5,.46),t.wood,0,.25,-.74),X(i,yt(1.9,.08,.5),t.wood,0,2.34,-.74);let e=Bo(qb,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){X(i,yt(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+Nt()*.08)if(Nt()<.8){let a=.8+Nt()*.45;X(i,e,n[Nt()*3|0],r,s+.013,-.74+(Nt()-.5)*.12,0,0,0,a,a,a)}}X(i,yt(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{X(i,yt(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])X(i,yt(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)X(i,yt(.3,.012,.012),t.black,e,1.78+n*.05,-.345);X(i,yt(.02,.14,.03),t.black,e+.18,1.1,-.34)}X(i,yt(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{X(i,yt(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])X(i,We(.54,.62,.04,.015),t.wood,e,.52,-.06);X(i,We(2,.06,.86,.02),t.marble,0,1.01,-.4),X(i,yt(1.9,.015,.02),t.led,0,.975,.01),X(i,ge(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])X(i,yt(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])X(i,Bo([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{X(i,We(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){X(i,yt(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)X(i,yt(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}X(i,ge(.08,.02,14),t.brass,.55,.785,-.62),X(i,ge(.01,.36,6),t.brass,.55,.96,-.62),X(i,ge(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),X(i,yt(.34,.015,.24),t.black,-.15,.785,-.36),X(i,yt(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){X(i,yt(.9,.92,.9),t.darkMarble,0,.46,0),X(i,yt(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])X(i,yt(.025,.88,.025),t.darkMetal,n,1.38,s);X(i,yt(.84,.88,.84),t.glass,0,1.38,0),X(i,yt(.9,.06,.9),t.darkMetal,0,1.82,0),X(i,yt(.72,.02,.72),t.whiteLed,0,1.78,0),X(i,new Jr(.14,.04,80,10),t.steel,0,1.26,0,.4,Nt()*3,0),X(i,new ir(.09),t.cyanLed,0,1.26,0);return}X(i,yt(.9,1.1,.9),t.marble,0,.55,0),X(i,yt(.96,.03,.96),t.brass,0,1.115,0),X(i,new Jr(.15,.045,80,10),t.brass,0,1.42,0,.4,Nt()*3,0)},bench:(i,t)=>{X(i,We(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])X(i,yt(.08,.3,.56),t.darkMetal,e,.15,0);X(i,yt(1.6,.03,.06),t.steel,0,.28,0)},holo:(i,t)=>{let e=og();X(i,ge(.34,.1,8),t.darkMetal,0,.05,0),X(i,ge(.2,.82,8,.17),t.darkMetal,0,.5,0);for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8;X(i,yt(.03,.7,.04),t.steel,Math.cos(r)*.19,.5,Math.sin(r)*.19,0,-r)}X(i,ge(.27,.1,8),t.darkMetal,0,.96,0),X(i,new un(.235,.012,6,40),t.cyanLed,0,1.012,0,Math.PI/2),X(i,new un(.205,.008,6,40),t.cyanLed,0,.3,0,Math.PI/2),X(i,ge(.08,.04,16),t.whiteLed,0,1.03,0);let n=new Ae;n.userData.dyn=!0,i.add(n),X(n,ge(.06,.42,28,.42,!0),e.cone,0,1.24,0),X(n,new Je(.44,28,18),e.wire,0,1.82,0),X(n,new Je(.42,32,20),e.globe,0,1.82,0);for(let[s,r,a]of[[1.35,.2,.62],[1.1,-.5,.68],[1.7,.7,.58]])X(n,new un(a,.005,4,72),e.ring,0,1.82,0,s,0,r)},coolpod:(i,t)=>{let e=og(),n=-.45,s=2.35;X(i,ge(.64,.24,8),t.darkMetal,0,.12,n,0,Math.PI/8),X(i,ge(.64,.26,8),t.darkMetal,0,s+.13,n,0,Math.PI/8);for(let a of[.27,s-.02])X(i,ge(.62,.05,8),t.steel,0,a,n,0,Math.PI/8);X(i,yt(.62,s-.3,.5),t.darkMetal,0,s/2+.12,n),X(i,yt(.56,s-.45,.012),t.rackFace,0,s/2+.12,n+.252);for(let a=0;a<9;a++)X(i,yt(.5,.012,.012),t.cyanLed,0,.45+a*.2,n+.26);let r=new Ae;r.userData.dyn=!0,i.add(r),X(r,ge(.55,s-.3,8,.55,!0),e.liquid,0,s/2+.12,n,0,Math.PI/8),X(i,ge(.6,s-.28,8,.6,!0),t.glass,0,s/2+.12,n,0,Math.PI/8);for(let a=0;a<8;a++){let o=a/8*Math.PI*2;X(i,yt(.035,s-.28,.035),t.darkMetal,Math.cos(o)*.6,s/2+.12,n+Math.sin(o)*.6,0,-o)}for(let a of[-.25,.25])X(i,ge(.05,3.4-s-.26,12),t.steel,a,(3.4+s+.26)/2,n-.2);X(i,yt(.2,.05,.02),t.screen,.3,.14,n+.6)},robotarm:(i,t)=>{X(i,We(1.7,.08,.8,.015),t.darkMetal,0,.88,-.55);for(let c of[-1,1])X(i,yt(.08,.84,.7),t.darkMetal,c*.78,.42,-.55);X(i,yt(1.6,.02,.02),t.cyanLed,0,.85,-.16),X(i,We(.3,.12,.22,.02),t.steel,-.35,.98,-.5),X(i,yt(.2,.02,.14),t.screen,-.35,1.045,-.5),X(i,ge(.16,.08,20),t.darkMetal,.42,.96,-.6);let e=new Ae;e.position.set(.42,1,-.6),e.scale.setScalar(1.45),e.userData.dyn=!0,i.add(e),X(e,ge(.11,.16,18),t.steel,0,.08,0);let n=new Ae;n.position.y=.18,e.add(n),X(n,new Je(.075,14,10),t.darkMetal,0,0,0),X(n,We(.09,.5,.09,.02),t.steel,0,.25,0),X(n,yt(.012,.4,.012),t.cyanLed,.047,.25,0);let s=new Ae;s.position.y=.5,n.add(s),X(s,new Je(.06,12,8),t.darkMetal,0,0,0),X(s,We(.07,.42,.07,.015),t.steel,0,.21,0);let r=new Ae;r.position.y=.42,s.add(r),X(r,ge(.045,.08,14),t.darkMetal,0,.02,0),X(r,new un(.046,.008,6,18),t.cyanLed,0,.05,0,Math.PI/2);for(let c of[-1,1])X(r,yt(.015,.09,.03),t.steel,c*.025,.1,0);let a=[],o=new ke({color:new zt(3.2,2.2,1.1),fog:!1});for(let c=0;c<7;c++){let u=X(r,yt(.004,.004,.05),o,0,.16,0);a.push(u)}let l=Nt()*6;gr.push(c=>{let u=Math.sin(c*3.1+l)>.2;for(let h=0;h<a.length;h++){let d=a[h],f=(c*7+h*.37)%1;if(d.visible=u,u){let p=h*2.4+Math.floor(c*7+h*.37)*1.7;d.position.set(Math.cos(p)*f*.14,.16+f*.08-f*f*.2,Math.sin(p)*f*.14),d.rotation.set(p,p*1.3,0),d.scale.setScalar(1-f)}}e.rotation.y=-.5+Math.sin(c*.45+l)*.9,n.rotation.x=.55+Math.sin(c*.6+l)*.3,s.rotation.x=1.45+Math.sin(c*.8+l*1.3)*.35,r.rotation.y=c*1.2})},serverbank:(i,t)=>{X(i,yt(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),X(i,yt(1.12,2.08,.03),t.rackFace,0,1.16,-.095),X(i,yt(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])X(i,yt(.025,.45,.03),t.black,e,1.16,-.055)}};function ug(i,t,e,n){let s=od(),r=new Ae,a=t.theme==="matrix",o=a?s.darkMetal:s.led,l=Te({color:a?1449761:15260872,roughness:.85,emissive:a?198664:1840142}),c=[],u=.32,h=.55,d=3.4-u;for(let _ of t.rooms){let v=_.x*2,w=(_.x+_.w)*2,M=_.y*2,b=(_.y+_.h)*2,S=(v+w)/2,C=(M+b)/2,R=w-v,I=b-M;if(!(R<5||I<5)){for(let[N,O,D,G]of[[S,M+h/2,R,h],[S,b-h/2,R,h],[v+h/2,C,h,I-2*h],[w-h/2,C,h,I-2*h]])X(r,yt(D,u,G),l,N,3.4-u/2,O);for(let[N,O,D,G]of[[S,M+h,R-2*h,.03],[S,b-h,R-2*h,.03],[v+h,C,.03,I-2*h],[w-h,C,.03,I-2*h]])X(r,yt(D,.03,G),o,N,d+.02,O);if(R>=10)for(let N=v+6;N<w-4;N+=6){X(r,yt(.36,u,I-2*h),l,N,3.4-u/2,C);for(let O of[-.19,.19])X(r,yt(.025,.025,I-2*h),o,N+O,d+.02,C)}if(I>=10)for(let N=M+6;N<b-4;N+=6){X(r,yt(R-2*h,u,.36),l,S,3.4-u/2,N);for(let O of[-.19,.19])X(r,yt(R-2*h,.025,.025),o,S,d+.02,N+O)}for(let N=v+1.2;N<w-.6;N+=2.4)c.push([N,d,M+h/2],[N,d,b-h/2]);if(!a&&(_.type==="bar"||_.type==="lobby"||_.type==="suite"||_.type==="gallery")){let N=Math.max(1,Math.floor(R/5));for(let O=0;O<N;O++){let D=v+R*(O+.5)/N,G=2.35;X(r,ge(.006,3.4-G,4),s.black,D,(3.4+G)/2,C),X(r,Bo([[.012,.3],[.08,.27],[.2,.15],[.29,0],[.28,-.01],[.19,.13],[.07,.25],[.01,.28]],24),s.brass,D,G-.3+.01,C),X(r,new Je(.07,10,8),s.bulb,D,G-.27,C)}}else for(let N=v+2;N<w-1;N+=3)for(let O=M+2;O<b-1;O+=3)c.push([N,3.4,O])}}for(let _=0;_<46;_+=2)for(let v=0;v<46;v+=2)t.at(v,_)===0&&!t.rooms.some(w=>v>=w.x&&_>=w.y&&v<w.x+w.w&&_<w.y+w.h)&&c.push([(v+.5)*2,3.4,(_+.5)*2]);let f=ge(.075,.02,14),p=new Un(f,a?s.whiteLed:s.bulb,c.length),x=new jt;c.forEach((_,v)=>{x.makeTranslation(_[0],_[1]-.008,_[2]),p.setMatrixAt(v,x)}),i.add(p);let g=Tn(je(128,96,(_,v,w)=>{let M=_.createLinearGradient(0,0,v,w);a?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),_.fillStyle=M,_.fillRect(0,0,v,w),_.fillStyle=a?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",_.beginPath(),_.arc(v*.65,w*.42,22,0,7),_.fill(),_.fillStyle="rgba(12,14,16,0.65)",_.fillRect(0,w*.66,v,w*.34)}),1,!0),m=Te({map:g,roughness:.45}),y=[];for(let[_,v]of e)for(let[w,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(_+w,v+M))continue;let b=_-w,S=v-M,C=!0;for(;b>=0&&S>=0&&b<46&&S<46;){if(t.at(b,S)!==1){C=!1;break}b-=w,S-=M}let R=(_+.5+w*.5)*2,I=(v+.5+M*.5)*2,N=Math.atan2(w,M);if(a&&(_*3+v*5)%3===0){let O=xr(r,R,I,N),D=2/2-.02;X(O,yt(.14,3.4-.1,C?.1:.05),s.darkMetal,D,3.4/2,C?.04:.02),X(O,yt(.028,3.4-.5,.03),s.cyanLed,D,3.4/2,C?.1:.05)}if(!C){{let O=xr(r,R,I,N);if(a){for(let[D,G]of[[.26,.028],[.36,.02]])X(O,ge(G,2,8),s.darkMetal,0,D,.05,0,0,Math.PI/2);X(O,yt(.05,.2,.09),s.black,-2/2+.3,.31,.045),X(O,yt(2,.012,.012),s.cyanLed,0,.06,.012)}else X(O,yt(2,.15,.026),s.wood,0,.075,.013),X(O,yt(2,.012,.032),s.brass,0,.152,.016),X(O,yt(2,.045,.03),s.wood,0,.99,.015),X(O,yt(2,.008,.034),s.brass,0,1.016,.017)}if((_*7+v*3)%4===0){let O=xr(r,R,I,N);a?(X(O,yt(.08,.65,.03),s.darkMetal,0,1.85,.015),X(O,yt(.022,.54,.02),s.cyanLed,0,1.85,.03)):(X(O,yt(.1,.22,.03),s.brass,0,1.85,.015),X(O,ge(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),X(O,ge(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let D=new Ve;D.position.set(R+w*.025,1.88,I+M*.025),D.rotation.y=N,D.updateMatrix(),y.push(D.matrix)}else if((_*5+v*11)%6===0&&t.at(_+w,v+M)===0){let O=xr(r,R,I,N);X(O,yt(1.15,.85,.04),a?s.ceramic:s.wood,0,1.88,.02),X(O,yt(1.06,.76,.045),a?s.steel:s.brass,0,1.88,.022),X(O,yt(1,.7,.05),m,0,1.88,.025)}else if((_*3+v*7)%5===0){let O=xr(r,R,I,N);if(a)X(O,yt(1.14,.7,.05),s.darkMetal,0,1.75,.025),X(O,yt(1.04,.6,.052),$b(),0,1.75,.027),X(O,yt(.9,.014,.02),s.cyanLed,0,1.38,.05);else{X(O,yt(.36,3.4-.5,.07),s.wood,0,(3.4-.5)/2,.035);for(let D of[-.09,0,.09])X(O,yt(.025,3.4-1.3,.074),s.dark,D,(3.4-.5)/2+.1,.036);X(O,yt(.44,.1,.1),s.brass,0,3.4-.5,.05),X(O,yt(.4,.05,.09),s.brass,0,3.4-.43,.045),X(O,yt(.42,.2,.09),s.wood,0,.1,.045),X(O,yt(.43,.015,.095),s.brass,0,.205,.047)}}}}if(y.length){let _=Tn(je(64,128,(w,M,b)=>{let S=w.createRadialGradient(M/2,b/2,2,M/2,b/2,b*.5);a?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),w.fillStyle=S,w.fillRect(0,0,M,b)}),1,!0),v=new Un(new Be(1.1,2.1),new ke({map:_,transparent:!0,opacity:a?.22:.36,blending:oi,depthWrite:!1,fog:!1}),y.length);y.forEach((w,M)=>v.setMatrixAt(M,w)),i.add(v)}a?Kb(i,r,t,s):Yb(i,t,s),a&&Zb(i,t,s),ld(r,i)}var Eh=null,Ah=null;function $b(){if(Eh)return gr.includes(Ah)||gr.push(Ah),Eh;let i=Tn(je(256,256,(t,e,n)=>{t.fillStyle="#061214",t.fillRect(0,0,e,n),t.font="bold 10px monospace";for(let s=8;s<n;s+=12){let r=Nt();t.fillStyle=r<.15?"rgba(232,168,72,0.85)":r<.6?"rgba(76,232,216,0.75)":"rgba(76,232,216,0.35)";let a="";for(let o=0;o<30;o++)a+=Nt()<.2?" ":"0123456789ABCDEF"[Nt()*16|0];t.fillText(a,8,s)}t.strokeStyle="rgba(108,245,230,0.9)",t.lineWidth=2,t.beginPath();for(let s=140;s<e-8;s+=4)t.lineTo(s,200+Math.sin(s*.11)*14+(Nt()-.5)*8);t.stroke()}),1,!0);return Eh=Te({map:i,emissiveMap:i,emissive:8059114,emissiveIntensity:.9,roughness:.2,metalness:.2}),Ah=t=>{i.offset.y=t*.035%1},gr.push(Ah),Eh}function Yb(i,t,e){let n=(h,d)=>t.rooms.find(f=>h>=f.x&&d>=f.y&&h<f.x+f.w&&d<f.y+f.h),s=Tn(je(512,512,(h,d,f)=>{h.fillStyle="#5a1418",h.fillRect(0,0,d,f);let p=(x,g,m)=>{h.strokeStyle=m,h.lineWidth=g,h.strokeRect(x,x,d-2*x,f-2*x)};p(10,10,"#9a7440"),p(24,6,"#2a0b0c"),p(42,22,"#6a2219"),p(58,3,"#b8915a"),h.fillStyle="rgba(190,150,90,0.7)";for(let x=0;x<16;x++){let g=(x+.5)/16*(d-88)+44;for(let[m,y]of[[g,44],[g,f-44],[44,g],[d-44,g]])h.beginPath(),h.moveTo(m,y-7),h.lineTo(m+7,y),h.lineTo(m,y+7),h.lineTo(m-7,y),h.fill()}h.save(),h.translate(d/2,f/2);for(let x=0;x<3;x++){h.strokeStyle=x===1?"#2a0b0c":"#c9a05a",h.lineWidth=6-x*1.5,h.beginPath();for(let g=0;g<=64;g++){let m=g/64*Math.PI*2,y=(110-x*28)*(1+.12*Math.cos(m*8));h.lineTo(Math.cos(m)*y,Math.sin(m)*y*.7)}h.stroke()}h.fillStyle="#d9b46a",h.beginPath(),h.arc(0,0,16,0,7),h.fill(),h.restore(),h.fillStyle="rgba(217,180,106,0.35)";for(let x=0;x<60;x++){let g=90+Nt()*(d-180),m=90+Nt()*(f-180);Math.hypot(g-d/2,(m-f/2)/.7)<130||(h.beginPath(),h.arc(g,m,3,0,7),h.fill())}Bi(h,d,f,18)}),1,!0),r=Tn(je(128,256,(h,d,f)=>{h.fillStyle="#4a1216",h.fillRect(0,0,d,f),h.fillStyle="#93703f",h.fillRect(6,0,6,f),h.fillRect(d-12,0,6,f),h.fillStyle="#2a0b0c",h.fillRect(18,0,4,f),h.fillRect(d-22,0,4,f),h.strokeStyle="rgba(160,122,70,0.7)",h.lineWidth=2;for(let p=32;p<f;p+=64)h.beginPath(),h.moveTo(d/2,p-13),h.lineTo(d/2+11,p),h.lineTo(d/2,p+13),h.lineTo(d/2-11,p),h.closePath(),h.stroke();h.fillStyle="rgba(160,122,70,0.6)";for(let p=32;p<f;p+=64)h.beginPath(),h.arc(d/2,p,3,0,7),h.fill(),h.fillRect(30,p-1,12,2),h.fillRect(d-42,p-1,12,2);Bi(h,d,f,16)}),1,!0),a=h=>{let d=Te({map:h,roughness:.96,normalMap:e.fabric.normalMap,normalScale:new Vn(.5,.5)});return d.polygonOffset=!0,d.polygonOffsetFactor=-2,d},o=a(s),l=a(r);for(let h of t.rooms){if(!["lobby","gallery","bar","vault"].includes(h.type)||h.w<3||h.h<3)continue;let d=h.w*2,f=h.h*2,p=Math.max(1,Math.round(d/11)),x=Math.max(1,Math.round(f/11)),g=Math.min(d/p-2.4,7.5),m=Math.min(f/x-2.4,6);if(!(g<2||m<2))for(let y=0;y<p;y++)for(let _=0;_<x;_++){let v=new Kt(new Be(g,m),o);v.rotation.x=-Math.PI/2,v.position.set(h.x*2+d*(y+.5)/p,.006,h.y*2+f*(_+.5)/x),i.add(v),Uo(v)}}let c=[],u=new Ve;for(let h=1;h<45;h++)for(let d=1;d<45;d++){if(t.at(d,h)===1||n(d,h))continue;let f=t.at(d-1,h)!==1&&t.at(d+1,h)!==1,p=t.at(d,h-1)!==1&&t.at(d,h+1)!==1;f!==p&&(u.position.set((d+.5)*2,.005,(h+.5)*2),u.rotation.set(-Math.PI/2,0,f?Math.PI/2:0),u.updateMatrix(),c.push(u.matrix.clone()))}if(c.length){let h=new Un(new Be(1.1,2),l,c.length);c.forEach((d,f)=>h.setMatrixAt(f,d)),i.add(h),Uo(h)}}function Zb(i,t,e){let n=Tn(je(128,64,(o,l,c)=>{o.fillStyle="#0d1214",o.fillRect(0,0,l,c);for(let u=8;u<l-8;u+=8){let h=o.createLinearGradient(0,8,0,c-8);h.addColorStop(0,"#0a3a38"),h.addColorStop(.5,"#38d8c8"),h.addColorStop(1,"#0a3a38"),o.fillStyle=h,o.fillRect(u,8,4,c-16)}o.strokeStyle="#2a3236",o.lineWidth=3,o.strokeRect(2,2,l-4,c-4)}),1,!0),s=Te({map:n,emissiveMap:n,emissive:10485744,emissiveIntensity:.6,roughness:.4,metalness:.6});s.polygonOffset=!0,s.polygonOffsetFactor=-2;let r=[],a=new Ve;for(let o of t.rooms)for(let l=o.y+1;l<o.y+o.h-1;l++)for(let c=o.x+1;c<o.x+o.w-1;c++)t.at(c,l)!==0||(c*13+l*7)%9!==0||(a.position.set((c+.5)*2,.005,(l+.5)*2),a.rotation.set(-Math.PI/2,0,(c+l)%2?Math.PI/2:0),a.updateMatrix(),r.push(a.matrix.clone()));if(r.length){let o=new Un(new Be(1.2,.6),s,r.length);r.forEach((l,c)=>o.setMatrixAt(c,l)),i.add(o),Uo(o)}}function Kb(i,t,e,n){let s=(l,c)=>e.rooms.find(u=>l>=u.x&&c>=u.y&&l<u.x+u.w&&c<u.y+u.h),r=Te({color:790032,roughness:.7}),a=(l,c,u,h,d)=>{let f=xr(t,l,c,h==="x"?0:Math.PI/2);X(f,yt(u,.012,.34),n.darkMetal,0,d,0);for(let p of[-.17,.17])X(f,yt(u,.07,.012),n.darkMetal,0,d+.035,p);for(let p=-u/2+.06;p<u/2;p+=.12)X(f,yt(.012,.014,.34),n.black,p,d+.008,0);for(let p of[-u/2+.2,u/2-.2])for(let x of[-.16,.16])X(f,ge(.007,3.4-d,5),n.steel,p,(3.4+d)/2,x);for(let[p,x]of[[-.09,.032],[0,.026],[.08,.036]])X(f,ge(x,u,8),r,0,d+.012+x,p,0,0,Math.PI/2)};for(let l=0;l<46;l++)for(let c=0;c<46;c++){if(e.at(c,l)===1||s(c,l))continue;let u=e.at(c-1,l)!==1||e.at(c+1,l)!==1,h=(c+.5)*2,d=(l+.5)*2;u?a(h,d+.55,2,"x",3.4-.2):a(h+.55,d,2,"z",3.4-.2)}let o=(l,c,u,h,d,f)=>{let p=[];for(let x=0;x<=12;x++){let g=x/12;p.push(new L(l+(u-l)*g,d-Math.sin(g*Math.PI)*f,c+(h-c)*g))}X(t,new Qa(new Yr(p),16,.022,6),r)};for(let l of e.rooms){if(l.w<4||l.h<4)continue;let c=l.w>=l.h,u=l.x*2,h=l.y*2,d=l.w*2,f=l.h*2,p=3.4-.34,x=(c?d:f)-1.6,g=Math.max(1,Math.floor((c?f:d)/4));for(let m=0;m<g;m++){let y=(c?f:d)*(m+.5)/g,_=c?u+d/2:u+y,v=c?h+y:h+f/2;if(a(_,v,x,c?"x":"z",p),Nt()<.7){let w=(Nt()-.5)*x*.6,M=1.4+Nt()*1.2;c?o(_+w,v+.12,_+w+M,v+.12,p,.35+Nt()*.5):o(_+.12,v+w,_+.12,v+w+M,p,.35+Nt()*.5)}}}for(let l of e.rooms){if(l.type!=="dome"&&l.type!=="lab"&&l.type!=="server")continue;let c=null;for(let x=0;x<40&&!c;x++){let g=l.x+1+Math.floor(Nt()*Math.max(1,l.w-4)),m=l.y+1+Math.floor(Nt()*Math.max(1,l.h-3)),y=g+3<=l.x+l.w-1&&m+2<=l.y+l.h-1;for(let _=m-1;y&&_<m+3;_++)for(let v=g-1;v<g+4;v++)e.at(v,_)!==0&&(y=!1);y&&(c={x:g,y:m})}if(!c)continue;let u=c.x*2+.15,h=c.y*2+.15,d=6-.3,f=4-.3,p=new Kt(new Be(d,f),rg());p.rotation.x=-Math.PI/2,p.position.set(u+d/2,.004,h+f/2),p.material.polygonOffset=!0,p.material.polygonOffsetFactor=-2,i.add(p),Uo(p);for(let[x,g,m,y]of[[u+d/2,h,d+.12,.08],[u+d/2,h+f,d+.12,.08],[u,h+f/2,.08,f],[u+d,h+f/2,.08,f]])X(t,yt(m,.022,y),n.darkMetal,x,.011,g),X(t,yt(m>y?m:.012,.006,m>y?.012:y),n.cyanLed,x+(m>y?0:x<u+d/2?.03:-.03),.024,g+(m>y?g<h+f/2?.03:-.03:0));if(l.type!=="dome")break}}var Jb=-.62,Rh={};function ra(i,t="solstice"){if(Rh[t])return Rh[t];let e=t==="matrix",n=new mi,s=(l,c=1)=>new ke({color:new zt(l).multiplyScalar(c),side:Sn}),r=new Kt(new hn(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let a=(l,c,u,h,d,f,p,x=0,g=0)=>{let m=new Kt(new Be(l,c),new ke({color:new zt(u).multiplyScalar(h),side:mn}));m.position.set(d,f,p),m.rotation.set(g,x,0),n.add(m)};if(e){for(let l of[-6,-2,2,6])a(3.4,4.4,6191744,1.2,l,3.2,-9.9);a(18,.25,10273992,1.6,0,1.2,-9.85),a(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])a(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])a(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);a(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{a(18,4,16761976,4.2,0,3,-9.9),a(18,1.2,16770744,6,0,1.2,-9.85),a(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])a(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);a(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let o=new na(i);return Rh[t]=o.fromScene(n,.03).texture,o.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),Rh[t]}var Ch=null;function jb(){if(Ch)return Ch;let i=128,t=Qn(i,{blur:2}),e=Qn(i,{blur:0});return Ch={nFine:Zn(t,i,1.2,2),rHard:Us(t,i,.38,.3,2),nFib:Zn(e,i,2.5,3),rWall:Us(t,i,.82,.2,2)},Ch}function dg(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Jn(s);return r.wrapS=r.wrapT=ws,r.repeat.set(n,n),r.colorSpace=en,r.anisotropy=4,r}function Ph(i,t){ig();let e=i.theme||"solstice",n=e==="matrix",s=new mi;s.background=new zt(n?857367:2628114),s.fog=n?new ka(3953238,.03):new Vr(3810584,18,74);let r=92;s.environment=ra(t,e),s.environmentIntensity=n?1.1:.9;let a=new ss(n?10796224:16769202,n?3426380:1708300,n?1.05:.65);s.add(a);let o=new Li(n?11718354:16756312,n?1.55:1.75);o.position.set(r/2-58,12,r/2-34),o.target.position.set(r/2,0,r/2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(o,o.target),s.add(new so(n?2900036:4862500,n?.65:.16));let l=jb(),c=[],u=new _h,h={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:a,hemiBase:a.intensity,refl:u};i.colliders=[],i.colGrid=Array.from({length:2116},()=>null);let d=[],f=(V,U,K,tt,ct,it)=>{let pt={x0:V,z0:U,x1:K,z1:tt,y1:ct,tall:it};i.colliders.push(pt);let oe=Math.max(0,Math.floor(V/2)),Ut=Math.min(45,Math.floor(K/2)),le=Math.max(0,Math.floor(U/2)),fe=Math.min(45,Math.floor(tt/2));for(let xt=le;xt<=fe;xt++)for(let mt=oe;mt<=Ut;mt++){let Lt=xt*46+mt;i.colGrid[Lt]||(i.colGrid[Lt]=[]),i.colGrid[Lt].push(pt)}let ot=new jt;ot.compose(new L((V+K)*.5,.006,(U+tt)*.5),new Rn().setFromEuler(new kn(-Math.PI/2,0,0)),new L(Math.max(.4,(K-V)*1.28),Math.max(.4,(tt-U)*1.28),1)),d.push(ot)},p=new Be(2,2);p.rotateX(-Math.PI/2);let x=new jt,g=new zt,m=new zt(1,1,1),y=lg(e);for(let V=0;V<4;V++){let U=pt=>i.floorHard?i.floorHard[pt]:0,K=0;for(let pt=0;pt<2116;pt++)i.g[pt]!==1&&U(pt)===V&&K++;if(!K)continue;let tt=n?[[0,0],[.3,0],[1,.6],[.65,.35]]:[[0,0],[.3,.1],[.75,.25],[.5,.15]];Zm(y[V],tt[V][0],tt[V][1],n&&V===2?1:0);let ct=new Un(p,y[V],K);u.hide.push(ct),ct.receiveShadow=!0;let it=0;for(let pt=0;pt<46;pt++)for(let oe=0;oe<46;oe++){let Ut=pt*46+oe;i.g[Ut]===1||U(Ut)!==V||(x.makeTranslation((oe+.5)*2,0,(pt+.5)*2),ct.setMatrixAt(it,x),g.setHex(i.floorCol[Ut]),V===0?g.multiplyScalar(1.15):V===1||n&&V===2?g.copy(m):n&&V===3?g.setHex(14213346):g.lerp(m,.3).multiplyScalar(.85),g.multiplyScalar(.95+(oe*7+pt*13)%5*.012),ct.setColorAt(it,g),it++)}s.add(ct)}let _=new Kt(new Be(r,r),hg(e));_.rotation.x=Math.PI/2,_.position.set(r/2,3.4,r/2),_.receiveShadow=!0,_.castShadow=!0,s.add(_);let v=(V,U)=>i.at(V,U)!==1,w=[];for(let V=0;V<46;V++)for(let U=0;U<46;U++)i.at(U,V)===1&&(v(U+1,V)||v(U-1,V)||v(U,V+1)||v(U,V-1))&&w.push([U,V]);let M=(V,U,K,tt)=>{let ct=V,it=U;for(;ct>=0&&it>=0&&ct<46&&it<46;){if(i.at(ct,it)!==1)return!1;ct+=K,it+=tt}return!0},b=Qm(e),S=new Be(2,3.4-.75),C=[],R=[],I=[],N=new Set;for(let[V,U]of w)for(let[K,tt,ct]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!v(V+K,U+tt)||!M(V-K,U-tt,-K,-tt))continue;N.add(U*46+V);let it=new Ve;it.position.set((V+.5+K*.502)*2,.4+(3.4-.75)/2,(U+.5+tt*.502)*2),it.rotation.y=ct,it.updateMatrix(),C.push(it.matrix);let pt=new Ve;if(pt.position.set((V+.5+K*.505-tt*.5)*2,(3.4-.35)/2+.2,(U+.5+tt*.505+K*.5)*2),pt.updateMatrix(),I.push(pt.matrix),(V*3+U)%5===0&&c.push({x:(V+.5+K*1.2)*2,y:2.2,z:(U+.5+tt*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(V+U)%2===0){let oe=new Ve;if(oe.position.set((V+.5+K*1.45)*2,1.55,(U+.5+tt*1.45)*2),oe.rotation.set(0,ct,0),oe.rotateX(-.62),oe.updateMatrix(),R.push(oe.matrix),n){let Ut=new Ve;Ut.position.set((V+.5+K*1.2)*2,1.6,(U+.5+tt*1.2)*2),Ut.rotation.set(0,ct+Math.PI/2,0),Ut.rotateZ(Jb),Ut.updateMatrix(),R.push(Ut.matrix)}}}let O=w.filter(([V,U])=>!N.has(U*46+V)),D=w.filter(([V,U])=>N.has(U*46+V)),G=new hn(2,3.4,2);G.translate(0,3.4/2,0);let J=Km(cg(e),n);if(O.length){let V=new Un(G,J,O.length);V.castShadow=!0,V.receiveShadow=!0,O.forEach(([U,K],tt)=>{x.makeTranslation((U+.5)*2,0,(K+.5)*2),V.setMatrixAt(tt,x)}),s.add(V)}if(D.length){let V=new Un(G,J,D.length);V.castShadow=!1,V.receiveShadow=!0,D.forEach(([U,K],tt)=>{x.makeTranslation((U+.5)*2,0,(K+.5)*2),V.setMatrixAt(tt,x)}),s.add(V)}if(I.length){let V=new Un(new hn(.14,3.4-.35,.14),new pn({color:1446416,roughness:.4,metalness:.65}),I.length);V.castShadow=!0,V.receiveShadow=!0,I.forEach((U,K)=>V.setMatrixAt(K,U)),s.add(V)}if(C.length){let V=new Un(S,b,C.length);C.forEach((U,K)=>V.setMatrixAt(K,U)),s.add(V)}if(R.length){let V=dg(64,128,(K,tt,ct)=>{let it=K.createLinearGradient(0,0,0,ct);n?(it.addColorStop(0,"rgba(175,212,216,0)"),it.addColorStop(.22,"rgba(175,212,216,0.82)"),it.addColorStop(.7,"rgba(120,168,174,0.32)"),it.addColorStop(1,"rgba(80,125,130,0)")):(it.addColorStop(0,"rgba(255,214,138,0)"),it.addColorStop(.22,"rgba(255,214,138,0.85)"),it.addColorStop(.7,"rgba(255,196,112,0.35)"),it.addColorStop(1,"rgba(255,180,96,0)")),K.fillStyle=it,K.fillRect(0,0,tt,ct),K.globalCompositeOperation="destination-in";let pt=K.createLinearGradient(0,0,tt,0);pt.addColorStop(0,"rgba(0,0,0,0)"),pt.addColorStop(.3,"rgba(0,0,0,1)"),pt.addColorStop(.7,"rgba(0,0,0,1)"),pt.addColorStop(1,"rgba(0,0,0,0)"),K.fillStyle=pt,K.fillRect(0,0,tt,ct),K.globalCompositeOperation="source-over"}),U=new Un(new Be(1.75,3.8),eg(new ke({map:V,transparent:!0,opacity:n?.16:.12,blending:oi,depthWrite:!1,side:mn,fog:!1})),R.length);R.forEach((K,tt)=>U.setMatrixAt(tt,K)),s.add(U)}for(let V of i.rooms){let U=Math.max(1,Math.floor(V.w*V.h/30));for(let K=0;K<U;K++){let tt=(V.x+V.w*(K+.5)/U)*2,ct=(V.y+V.h/2)*2;c.push({x:tt,y:3,z:ct,c:n?12769500:16763024,i:n?2.1:3.2,d:n?17:14,k:n?1.4:1.15})}}ug(s,i,w,v);for(let V of ng())u.hide.push(V);let A=od(),W=(V,U=.8,K=0)=>new pn({color:V,roughness:U,metalness:K}),k=(V,U,K,tt,ct=0,it=0,pt=0)=>{let oe=new Kt(new hn(V,U,K),tt);return oe.position.set(ct,it+U/2,pt),oe},q=new Ae;for(let V of i.props){let U=new Ae;(cd[V.kind]||cd.table)(U,A,e);let K=(V.x+.5)*2,tt=(V.y+.5)*2;U.position.set(K,0,tt),U.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][V.face]??0,U.updateMatrixWorld(!0);let ct=new Fn().setFromObject(U);if(V.kind==="planter")f(K-.36,tt-.36,K+.36,tt+.36,ct.max.y,!!V.tall);else{let it=ct.max.x-ct.min.x>.4?.02:0,pt=ct.max.z-ct.min.z>.4?.02:0;f(ct.min.x+it,ct.min.z+pt,ct.max.x-it,ct.max.z-pt,ct.max.y,!!V.tall)}q.add(U)}ld(q,s,!0);let j={drawer:()=>[k(1.3,.9,.7,A.wood,0,0,-.55),k(1.1,.04,.02,A.brass,0,.6,-.19)],suitcase:()=>[k(.9,.35,.6,A.red,0,0,-.3),k(.3,.06,.06,A.dark,0,.35,-.3)],minibar:()=>[k(.8,1,.7,A.dark,0,0,-.55),k(.7,.85,.02,W(4872796),0,.08,-.19)],medbox:()=>[k(.9,.6,.5,A.cream,0,.6,-.7),k(.3,.1,.02,A.red,0,.85,-.44)],weaponcase:()=>[k(1.5,.45,.7,W(4147770),0,0,-.45),k(1.5,.04,.72,A.steel,0,.45,-.45)],pc:()=>[k(.5,.9,.9,A.dark,0,0,-.45),k(.04,.5,.6,W(2797823),.26,.2,-.45)],safe:()=>[k(1,1.1,.9,W(3815996),0,0,-.45),k(.18,.18,.04,A.brass,.15,.6,0)],gallery:()=>[k(1,.9,1,A.marble,0,0,-.3),k(.9,.8,.9,A.glass,0,.9,-.3)],serverrack:()=>[k(1.25,2.25,.72,A.darkMetal,0,0,-.46),k(1.08,2.02,.03,A.rackFace,0,.11,-.095),k(1.12,2.08,.025,A.glass,0,.1,-.075),k(.025,.42,.03,A.black,-.5,.95,-.055),k(.025,.42,.03,A.black,.5,.95,-.055)],cybercase:()=>[k(.96,.88,.96,A.darkMarble,0,0,-.32),k(.86,.9,.86,A.glass,0,.88,-.32),k(.9,.06,.9,A.darkMetal,0,1.78,-.32),k(.78,.02,.78,A.whiteLed,0,1.75,-.32),k(.32,.24,.32,A.steel,0,1.18,-.32),k(.14,.14,.14,A.cyanLed,0,1.23,-.32)],terminal:()=>[k(.68,1.05,.56,A.darkMetal,0,0,-.42),k(.56,.4,.03,A.termScreen,0,1.05,-.3)]},ht=new ir(.16);for(let V of i.containers){let U=new Ae;(j[V.kind]||j.drawer)().forEach(it=>U.add(it)),U.position.set((V.x+.5)*2,0,(V.y+.5)*2),U.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][V.face]??0,U.traverse(it=>{it.isMesh&&(it.castShadow=!0,it.receiveShadow=!0)}),s.add(U),U.updateMatrixWorld(!0);let K=new Fn().setFromObject(U),tt=V.kind==="serverrack"||V.kind==="cybercase";tt&&(i.g[V.y*46+V.x]=2),f(K.min.x,K.min.z,K.max.x,K.max.z,K.max.y,tt);let ct=new Kt(ht,new ke({color:n?6092768:16757596,fog:!1}));ct.position.set((V.x+.5)*2,tt?2.45:1.9,(V.y+.5)*2),s.add(ct),V.mesh=U,V.marker=ct}if(d.length){let V=dg(64,64,(K,tt,ct)=>{let it=K.createRadialGradient(tt/2,ct/2,tt*.12,tt/2,ct/2,tt*.5);it.addColorStop(0,"rgba(14,8,4,0.52)"),it.addColorStop(.55,"rgba(14,8,4,0.24)"),it.addColorStop(1,"rgba(14,8,4,0)"),K.fillStyle=it,K.fillRect(0,0,tt,ct)}),U=new Un(new Be(1,1),new ke({map:V,transparent:!0,depthWrite:!1}),d.length);d.forEach((K,tt)=>U.setMatrixAt(tt,K)),s.add(U)}for(let V of i.extracts){if(!V.active)continue;let U=V.x*2,K=V.y*2,tt=new Kt(new ja(2.3,2.6,48),new ke({color:8380559,transparent:!0,opacity:.8,side:mn,fog:!1}));tt.rotation.x=-Math.PI/2,tt.position.set(U,.03,K),s.add(tt);let ct=new Kt(new Yn(2.5,2.5,3.4,40,1,!0),new ke({color:8380559,transparent:!0,opacity:.09,side:mn,depthWrite:!1,fog:!1}));ct.position.set(U,3.4/2,K),s.add(ct),c.push({x:U,y:1.5,z:K,c:8380559,i:8,d:8,k:1.4}),V.ring=tt,V.col=ct}return jm(i),t.shadowMap.needsUpdate=!0,h}function Ih(i,t,e){let n=[];for(let a=0;a<e;a++){let o=new rs(16763024,0,10,1.2);i.add(o),n.push(o)}let s=t.map(()=>0),r=t.map((a,o)=>o);return{pool:n,update(a,o){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-a,t[c].z-o);r.sort((c,u)=>s[c]-s[u]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,u)=>{let h=t[r[u]];if(!h){c.intensity=0;return}c.position.set(h.x,h.y,h.z),c.color.setHex(h.c),c.distance=h.d,c.decay=h.k,c.intensity=h.i*Math.min(1,(l-s[r[u]])/3)})},dispose(){n.forEach(a=>i.remove(a))}}}var Nh={},Dh=new Uint8Array(256);for(let i=0;i<256;i++)Dh[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function pg(i){if(Nh.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new mi;e.environment=ra(i),e.environmentIntensity=1.3,e.add(new ss(16771276,2501174,1));let n=new Li(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new Li(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),a=i.getClearColor(new zt),o=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let u=Rt[c],h=u.w*112,d=u.h*112,f=Wm(c);f.rotation.set(.08,Math.PI/2-.14,-.04),f.updateMatrixWorld(!0);let p=new Fn().setFromObject(f),x=p.getCenter(new L),g=p.getSize(new L);f.position.sub(x),e.add(f);let m=h/d,y=Math.max(g.y*.5,g.x*.5/m)*1.14,_=y*m,v=new Ii(-_,_,y,-y,.05,10);v.position.set(0,0,3),v.lookAt(0,0,0);let w=new Ke(h,d,{format:jn,type:an,depthBuffer:!0});i.setRenderTarget(w),i.clear(!0,!0,!0),i.render(e,v);let M=new Uint8Array(h*d*4);i.readRenderTargetPixels(w,0,0,h,d,M);let b=document.createElement("canvas");b.width=h,b.height=d;let S=b.getContext("2d"),C=S.createImageData(h,d),R=C.data;for(let I=0;I<d;I++){let N=d-1-I;for(let O=0;O<h;O++){let D=(N*h+O)*4,G=(I*h+O)*4;R[G]=Dh[M[D]],R[G+1]=Dh[M[D+1]],R[G+2]=Dh[M[D+2]],R[G+3]=M[D+3]}}S.putImageData(C,0,0),Nh[c]=b.toDataURL("image/png"),e.remove(f),gh(f),w.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(a,o),i.shadowMap.enabled=l}}var re=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,Jt=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([a,o])=>`<stop offset="${a}" stop-color="${o}"/>`).join("")}</linearGradient>`,Lh=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,a])=>`<stop offset="${r}" stop-color="${a}"/>`).join("")}</radialGradient>`,yr={a9:re("0 0 64 64",Jt("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+Jt("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:re("0 0 64 64",Jt("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+Jt("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:re("0 0 64 64",Jt("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+Jt("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:re("0 0 64 64",Jt("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+Jt("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:re("0 0 64 64",Jt("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:re("0 0 64 64",Jt("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:re("0 0 64 64",Jt("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+Jt("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:re("0 0 64 64",Jt("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:re("0 0 64 64",Jt("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:re("0 0 64 84",Jt("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:re("0 0 64 64",Jt("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:re("0 0 64 112",Jt("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:re("0 0 64 64",Jt("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:re("0 0 64 64",Jt("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:re("0 0 64 64",Jt("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:re("0 0 64 64",Jt("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:re("0 0 64 112",Jt("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:re("0 0 64 112",Jt("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+Jt("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:re("0 0 112 64",Jt("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:re("0 0 64 64",Jt("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:re("0 0 64 64",Jt("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:re("0 0 64 64",Jt("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:re("0 0 64 64",Jt("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:re("0 0 112 64",Jt("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:re("0 0 64 64",Jt("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+Lh("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:re("0 0 64 64",Jt("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:re("0 0 64 168",Jt("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:re("0 0 64 96",Jt("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:re("0 0 64 64",Jt("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+Jt("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:re("0 0 64 64",Lh("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:re("0 0 64 64",Jt("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+Jt("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:re("0 0 64 64",Jt("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+Jt("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:re("0 0 64 64",Jt("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+Lh("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:re("0 0 64 64",Lh("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)},hd=(i,t,e,n,s)=>re("0 0 64 64",Jt(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M10 40 Q10 12 32 11 Q54 12 54 40 L54 46 L44 46 L42 40 L22 40 L20 46 L10 46 Z" fill="url(#${i})" stroke="${n}" stroke-width="1.5"/>
   <path d="M14 30 Q32 22 50 30" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>${s}`);Object.assign(yr,{helm1:hd("h1","#4a5366","#262b36","#6f7a92",'<rect x="16" y="40" width="32" height="12" rx="2" fill="rgba(160,200,255,0.25)" stroke="#8ea2c4" stroke-width="1"/>'),helm2:hd("h2","#5c6448","#30361f","#7e8a62",'<rect x="27" y="11" width="10" height="7" rx="1" fill="#1d2115" stroke="#5c6745"/><rect x="7" y="30" width="5" height="12" rx="1" fill="#1d2115"/><rect x="52" y="30" width="5" height="12" rx="1" fill="#1d2115"/>'),helm3:hd("h3","#3c3f48","#18191e","#707482",`<rect x="14" y="36" width="36" height="16" rx="3" fill="#24262d" stroke="#5c606e" stroke-width="1.2"/>${[19,25,31,37,43].map(i=>`<rect x="${i}" y="40" width="3" height="8" fill="#0e0f12"/>`).join("")}`),vest4:re("0 0 64 64",Jt("v4","0","0","0","1",[["0%","#2f3a33"],["100%","#141a16"]])+Jt("v4p","0","0","1","1",[["0%","#5d6b60"],["100%","#222a24"]]),`<path d="M11 6 L23 6 L25 13 L39 13 L41 6 L53 6 L57 22 L59 34 L56 58 L8 58 L5 34 L7 22 Z" fill="url(#v4)" stroke="#71806f" stroke-width="1.5"/>
     <path d="M5 14 L17 14 L17 30 L3 30 Z M47 14 L59 14 L61 30 L47 30 Z" fill="#1c231e" stroke="#56645a" stroke-width="1"/>
     <rect x="15" y="17" width="34" height="36" rx="3" fill="url(#v4p)" stroke="#8a9a8a" stroke-width="1.3"/>
     <rect x="18" y="45" width="28" height="10" rx="1" fill="#2a332c" stroke="#56645a" stroke-width="0.8"/>
     <rect x="19" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/><rect x="33" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/>`)});var ud=(i,t,e,n,s)=>re("0 0 64 64",Jt(i,"0","0","0","1",[["0%",t],["100%",e]]),`<path d="M18 6 L24 6 L26 18 L38 18 L40 6 L46 6 L48 20 L48 28 L16 28 L16 20 Z" fill="none" stroke="${t}" stroke-width="3"/>
   <rect x="8" y="26" width="48" height="${s*13+6}" rx="3" fill="url(#${i})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
   ${Array.from({length:s},(r,a)=>Array.from({length:n},(o,l)=>{let c=44/n;return`<rect x="${10+l*c}" y="${29+a*13}" width="${c-2}" height="11" rx="1.5" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><rect x="${11+l*c}" y="${30+a*13}" width="${c-4}" height="3" fill="rgba(255,255,255,0.12)"/>`}).join("")).join("")}`);Object.assign(yr,{rig1:ud("r1","#6d6350","#3e3729",3,1),rig2:ud("r2","#56604a","#2e3426",4,2),rig3:ud("r3","#4a4e57","#24262c",5,2)});var mg=i=>Jt(i,"0","0","0","1",[["0%","#6a707a"],["45%","#2c3036"],["100%","#15171a"]]),fg=(i,t,e,n)=>re("0 0 64 64",mg(i),`<g transform="rotate(-30 32 32)"><rect x="${t}" y="${32-n}" width="${e-t}" height="${n*2}" rx="3" fill="url(#${i})" stroke="#7a808c" stroke-width="1"/>${Array.from({length:Math.floor((e-t-12)/3)},(s,r)=>`<line x1="${t+6+r*3}" y1="${32-n+1}" x2="${t+6+r*3}" y2="${32+n-1}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>`).join("")}<rect x="${t-3}" y="${32-n*.45}" width="3" height="${n*.9}" fill="#3a3e45"/></g>`);Object.assign(yr,{sup9:fg("s9",10,54,7),supR:fg("sR",6,58,9),comp:re("0 0 64 64",mg("cp"),`<g transform="rotate(-30 32 32)"><rect x="16" y="24" width="32" height="16" rx="2" fill="url(#cp)" stroke="#7a808c"/>${[22,30,38].map(i=>`<rect x="${i}" y="27" width="4" height="10" rx="1" fill="#0b0c0e"/>`).join("")}<rect x="12" y="28" width="4" height="8" fill="#3a3e45"/></g>`),vgrip:re("0 0 64 64",Jt("vg","0","0","1","0",[["0%","#1a1c20"],["50%","#3c4048"],["100%","#16171a"]]),`<rect x="14" y="10" width="36" height="8" rx="1.5" fill="#2b2e34" stroke="#5c616c"/><rect x="24" y="16" width="16" height="40" rx="4" fill="url(#vg)" stroke="#5c616c"/>${[24,30,36,42,48].map(i=>`<line x1="25" y1="${i}" x2="39" y2="${i}" stroke="#0d0e10" stroke-width="1.5"/>`).join("")}`),agrip:re("0 0 64 64",Jt("ag","0","0","1","1",[["0%","#3c4048"],["100%","#16171a"]]),'<path d="M8 22 L56 22 L56 28 L50 30 L18 44 L12 40 Z" fill="url(#ag)" stroke="#5c616c" stroke-width="1.2"/><rect x="8" y="18" width="48" height="6" rx="1" fill="#2b2e34"/>'),stockT:re("0 0 64 64",Jt("st","0","0","0","1",[["0%","#40444c"],["100%","#18191d"]]),'<path d="M4 26 L40 22 L58 20 L60 46 L48 46 L42 36 L4 34 Z" fill="url(#st)" stroke="#646a76" stroke-width="1.2"/><rect x="56" y="18" width="5" height="30" rx="1.5" fill="#0e0f11"/><rect x="26" y="18" width="16" height="5" rx="1" fill="#2a2d33"/>'),stockL:re("0 0 64 64",Jt("sl","0","0","0","1",[["0%","#5b616b"],["100%","#25282d"]]),'<path d="M4 28 L56 22 L58 44 L50 44 L50 32 L4 34 Z" fill="none" stroke="url(#sl)" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="20" width="5" height="26" rx="1.5" fill="#121315"/>')});var dd=(i,t,e,n,s)=>re("0 0 64 64",Jt(i,"0","0","1","0",[["0%","#16171a"],["50%","#3a3d44"],["100%","#121315"]]),s?`<rect x="22" y="6" width="14" height="16" rx="1" fill="url(#${i})" stroke="#5c616c"/><circle cx="29" cy="38" r="20" fill="url(#${i})" stroke="#5c616c" stroke-width="1.3"/><circle cx="29" cy="38" r="7" fill="#24262b" stroke="#707582"/><text x="29" y="41" font-size="7" fill="#e0a030" text-anchor="middle" font-family="sans-serif" font-weight="700">60</text>`:`<path d="M${32-e/2} 6 L${32+e/2} 6 L${32+e/2+n} ${6+t} L${32-e/2+n} ${6+t} Z" fill="url(#${i})" stroke="#5c616c" stroke-width="1.2"/>${Array.from({length:5},(r,a)=>`<circle cx="${32+n*(.2+a*.15)}" cy="${14+a*(t-14)/5}" r="1.4" fill="#0b0c0e"/>`).join("")}<rect x="${32-e/2+n-1}" y="${4+t}" width="${e+2}" height="5" rx="1" fill="#25272c"/>`);Object.assign(yr,{mag9x:dd("m9",50,10,0,!1),drum556:dd("md",54,16,6,!1),mag762x:dd("m7",48,14,8,!1)});var Qb={a9ap:["a9","#3a8a4a","AP"],a556ap:["a556","#2f6fbf","AP"],a762ap:["a762","#b02a24","AP"],a12slug:["a12","#e0a030","SLUG"]};for(let[i,[t,e,n]]of Object.entries(Qb))yr[i]=yr[t].replace("</svg>",`<rect x="4" y="2" width="56" height="5" rx="1" fill="${e}"/><rect x="${n.length>2?30:40}" y="50" width="${n.length>2?32:22}" height="12" rx="2" fill="${e}"/><text x="${n.length>2?46:51}" y="59.5" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="800">${n}</text></svg>`);function gg(i){return Nh[i]?`<img src="${Nh[i]}" alt="" draggable="false">`:yr[i]||""}var Go=new Map,kh=()=>{},pd=()=>[],aa=()=>{},md=null;function yg(i){i.refresh&&(kh=i.refresh),i.menu&&(pd=i.menu),i.toast&&(aa=i.toast),i.install&&(md=i.install)}var fd={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},xg=i=>Object.values(i.mods||{}).reduce((t,e)=>t+(e&&Rt[e.key]?_i(e):0),0);function xd(){Go.clear()}var fn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function la(i,t){let e=ye(i),n=os[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${qi(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Ns(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${ks(i).mag}`:e.type==="armor"?r=`${e.armor.cls}\u7EA7 ${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}`:(e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let a=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${a}>${gg(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function vr(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",Go.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=la(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||bg(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function vg(i,t,e,n,s,r){i.innerHTML="";let a=document.createElement("div");a.className="slot-box",a.dataset.drop="1";let o=e();if(a.innerHTML=`<span class="sl-k">${t}</span>`,o){let l=la(o);l.classList.add("in-slot"),l.style.width="",l.style.height="",bg(l,o,{kind:"slot",get:e,set:n,owner:r}),a.appendChild(l)}Go.set(a,{kind:"slot",get:e,set:n,accept:s,owner:r,el:a}),i.appendChild(a)}function _g(i,t){Go.set(i,{kind:"eater",fn:t,el:i})}var ie=null;function bg(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),zs();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/qi(t);ie={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),zs(),iM(n.clientX,n.clientY,pd(t,e))}),i.addEventListener("pointerenter",n=>sM(t,i)),i.addEventListener("pointerleave",zs),i.addEventListener("dblclick",()=>{zs();let n=pd(t,e);n[0]&&(n[0].fn(),kh())})}addEventListener("pointermove",i=>{if(ie&&!(!ie.moved&&Math.hypot(i.clientX-ie.sx,i.clientY-ie.sy)<5)){if(!ie.moved){ie.moved=!0,ie.ghost=la(ie.item),ie.ghost.classList.add("drag-ghost"),document.body.appendChild(ie.ghost),ie.el.classList.add("dragging");let t=ie.el.getBoundingClientRect();ie.cellPx=t.width/qi(ie.item)}ie.ghost.style.left=i.clientX-ie.ox+"px",ie.ghost.style.top=i.clientY-ie.oy+"px",tM(i)}});addEventListener("keydown",i=>{if(ie&&ie.moved&&i.code==="KeyR"){let t=ye(ie.item);if(t.w===t.h)return;ie.item.rot=!ie.item.rot;let e=la(ie.item);e.classList.add("drag-ghost"),e.style.left=ie.ghost.style.left,e.style.top=ie.ghost.style.top,ie.ghost.replaceWith(e),ie.ghost=e,[ie.ox,ie.oy]=[ie.oy,ie.ox]}});function Mg(i,t=ie){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?Go.get(e):null}function gd(i,t,e=ie){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var di=null;function tM(i){di&&(di.remove(),di=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=Mg(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(ie.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=gd(t,i),s=!t.readonly&&To(t.grid,qi(ie.item),Ns(ie.item),e,n,ie.item)&&Sg(ie.item,t);di=document.createElement("div"),di.className="drop-hl "+(s?"ok":"no"),di.style.left=`calc(${e} * var(--cell))`,di.style.top=`calc(${n} * var(--cell))`,di.style.width=`calc(${qi(ie.item)} * var(--cell))`,di.style.height=`calc(${Ns(ie.item)} * var(--cell))`,t.el.appendChild(di)}function Sg(i,t){let e=ye(i);return!((e.type==="backpack"||e.type==="rig")&&i.grid&&i.grid.items.length||i.grid===t.grid)}addEventListener("pointerup",i=>{if(!ie)return;let t=ie;if(ie=null,di&&(di.remove(),di=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=Mg(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&eM(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),kh()});function Ho(i,t){if(t.kind==="grid"){let n=Am(t.grid,i);return hi(t.grid,i),()=>Eo(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function eM(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Ho(i,t),!0):!1;if(ye(i).type==="mod"&&md){let l=null;if(e.kind==="slot")l=e.get();else{let[c,u]=gd(e,n,s),h=e.grid.items.find(d=>c>=d.x&&u>=d.y&&c<d.x+qi(d.item)&&u<d.y+Ns(d.item));h&&(l=h.item)}if(l&&ye(l).type==="weapon")return md(i,l,()=>Ho(i,t))}if(e.kind==="slot"){if(!e.accept(i))return aa("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Ho(i,t);if(l){if(l.grid&&l.grid.items.length)return c(),aa("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305/\u80F8\u6302"),!1;if(t.kind==="grid"){let u={x:0,y:0},h=nM(t.grid,l);if(!h)return c(),aa("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=h.rot,Eo(t.grid,l,h.x,h.y)}else if(t.accept?t.accept(l):ye(l).slot===ye(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!Sg(i,e))return aa("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1;if(e.grid.only&&!e.grid.only.includes(ye(i).type))return aa("\u80F8\u6302\u53EA\u80FD\u653E\u5F39\u836F\u548C\u836F\u54C1"),!1;let[r,a]=gd(e,n,s),o=ye(i);if(o.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&a>=l.y&&r<l.x+qi(l.item)&&a<l.y+Ns(l.item)){let c=o.stack-l.item.qty;if(c<=0)return!1;let u=Math.min(c,i.qty);return l.item.qty+=u,i.qty-=u,i.qty<=0&&Ho(i,t),!0}}return To(e.grid,qi(i),Ns(i),r,a,i)?(Ho(i,t),Eo(e.grid,i,r,a),!0):!1}function nM(i,t){for(let e of[!1,!0]){let n=ye(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(To(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}var Si=null;function iM(i,t,e){if(oa(),!e.length)return;Si=document.createElement("div"),Si.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{oa(),s.fn(),kh()},Si.appendChild(r)}document.body.appendChild(Si);let n=Si.getBoundingClientRect();Si.style.left=Math.min(i,innerWidth-n.width-8)+"px",Si.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function oa(){Si&&(Si.remove(),Si=null)}addEventListener("pointerdown",i=>{Si&&!Si.contains(i.target)&&oa()},!0);var $i=null;function sM(i,t){if(ie)return;zs();let e=ye(i),n=os[e.rarity],s="";if(e.type==="weapon"){let l=ks(i),c=zn[e.weapon],u=Rt[i.ammo],h=Math.round((l.recoil/c.recoil-1)*100),d=Math.round((l.adsTime/c.adsTime-1)*100);s=`<div class="tl">\u4F24\u5BB3 <b>${Math.round(l.dmg)}${l.pellets>1?"\xD7"+l.pellets:""}</b> \xB7 \u7A7F\u900F <b>${l.pen}</b> \u7EA7</div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 ${u?u.name:""}</div>`,(h||d)&&(s+=`<div class="tl">\u540E\u5750 <b>${h>0?"+":""}${h}%</b> \xB7 \u5F00\u955C <b>${d>0?"+":""}${d}%</b></div>`);let f=Object.keys(fd).filter(p=>Object.values(Rt).some(x=>x.type==="mod"&&x.mod.kind===p&&x.mod.fits.includes(i.key)));f.length&&(s+=`<div class="tmods">${f.map(p=>{let x=i.mods&&i.mods[p];return`<span class="${x?"on":""}"><i>${fd[p]}</i>${x?Rt[x.key].short:"\u7A7A"}</span>`}).join("")}</div>`)}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 ${e.slot==="helmet"?"\u53EA\u9632\u5934\u90E8":"\u53EA\u9632\u8EAB\u4F53"}</div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${Math.round(i.max||e.armor.dur)}</b>${i.max&&i.max<e.armor.dur?` <i>\uFF08\u51FA\u5382 ${e.armor.dur}\uFF09</i>`:""}</div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="rig"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b> \xB7 \u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</div>`),e.type==="mod"&&(s=`<div class="tl">${fd[e.mod.kind]} \xB7 <b>${ch(e.mod)}</b></div><div class="tl">\u9002\u7528 ${e.mod.fits.map(l=>Rt[l].short).join(" / ")}</div><div class="tl">\u5728\u4ED3\u5E93\u91CC\u62D6\u5230\u67AA\u4E0A\u5B89\u88C5</div>`),e.type==="ammo"&&(s=`<div class="tl">\u7A7F\u900F\u7B49\u7EA7 <b>${e.pen}</b>${e.slug?" \xB7 \u72EC\u5934\u5F39":""}${e.dmgK?` \xB7 \u4F24\u5BB3 ${Math.round(e.dmgK*100)}%`:""}</div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),$i=document.createElement("div"),$i.className="tip",$i.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${fn(_i(i))}</b>${xg(i)?` <i>\u542B\u914D\u4EF6 ${fn(xg(i))}</i>`:""}</div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild($i);let r=t.getBoundingClientRect(),a=$i.getBoundingClientRect(),o=r.right+8;o+a.width>innerWidth-8&&(o=r.left-a.width-8),$i.style.left=Math.max(8,o)+"px",$i.style.top=Math.max(8,Math.min(r.top,innerHeight-a.height-8))+"px"}function zs(){$i&&($i.remove(),$i=null)}var yd=(i,t=document)=>t.querySelector(i),rM={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},Fh=class{constructor(t){this.root=t,t.innerHTML=`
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
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=yd("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=yd("#h-mm canvas",t),this.big=yd("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let a=t.at(r,s);if(a===0)n.fillStyle="rgba(200,180,150,.42)";else if(a===3)n.fillStyle="rgba(200,180,150,.26)";else if(a===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,a,o)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,u=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=u);let h=r.getContext("2d");h.clearRect(0,0,c,u),h.save();let d=o?c/96:Math.min(c,u)/184;o?(h.translate(c/2,u/2),h.rotate(e.yaw),h.scale(d,d),h.translate(-e.x/2*4,-e.z/2*4)):(h.translate((c-184*d)/2,(u-184*d)/2),h.scale(d,d)),h.drawImage(this.base,0,0);for(let p of t.containers)p.opened||(h.fillStyle="#ffb35c",h.fillRect(p.x*4+1,p.y*4+1,2,2));for(let p of n.extracts)h.beginPath(),h.arc(p.x*4,p.y*4,o?5:6,0,7),h.strokeStyle=p.active?"#7fe08f":"rgba(255,90,60,.7)",h.lineWidth=2,h.stroke(),o||(h.fillStyle=p.active?"#7fe08f":"rgba(255,120,90,.8)",h.font="bold 8px sans-serif",h.textAlign="center",h.fillText(p.name+(p.active?"":"\uFF08\u5173\u95ED\uFF09"),p.x*4,p.y*4-9));for(let p of t.enemies)!p.dead&&p.spotted>0&&(h.fillStyle=`rgba(255,67,38,${Math.min(1,p.spotted)})`,h.beginPath(),h.arc(p.x/2*4,p.z/2*4,2.2,0,7),h.fill());h.restore(),h.save(),o?h.translate(c/2,u/2):(h.translate((c-184*d)/2+e.x/2*4*d,(u-184*d)/2+e.z/2*4*d),h.rotate(-e.yaw));let f=o?7*l:8*l;h.fillStyle="#fff",h.strokeStyle="#000",h.lineWidth=1.5,h.beginPath(),h.moveTo(0,-f),h.lineTo(f*.7,f*.8),h.lineTo(0,f*.35),h.lineTo(-f*.7,f*.8),h.closePath(),h.fill(),h.stroke(),h.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let a=t.zoneName();s["h-zone"].textContent=a;let o=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(o+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor,u=t.lo.helmet,h=c?Math.ceil(c.dur):"",d=u?Math.ceil(u.dur):"";h+"|"+d!==this.arKey&&(this.arKey=h+"|"+d,s["h-armor"].innerHTML=(u?`<span class="${u.dur<=0?"brk":""}">\u76D4${Rt[u.key].armor.cls} ${Math.ceil(u.dur)}</span>`:"")+(c?`<span class="${c.dur<=0?"brk":""}">\u7532${Rt[c.key].armor.cls} ${Math.ceil(c.dur)}</span>`:"")),s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let f=t.curWeapon(),p=f?f.item.key:"";p!==this.silKey&&(this.silKey=p,this.sil.setAttribute("d",rM[f?Rt[p].weapon:""]||"")),f?(s["h-wname"].textContent=t.itemName(f.item)+" \xB7 "+(f.W.ammoName||""),s["h-mag"].textContent=f.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=f.item.mag===0?"empty":f.item.mag<=f.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let x=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,x)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=fn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let g=this.dmgInds.length-1;g>=0;g--){let m=this.dmgInds[g];if(m.t+=e,m.t>=m.dur){m.el.remove(),this.dmgInds.splice(g,1);continue}let y=-Math.atan2(m.x-n.x,m.z-n.z)+n.yaw+Math.PI,_=m.t/m.dur,v=_<.35?1:Math.pow(1-(_-.35)/.65,1.4),w=m.t<.12?1.12-m.t/.12*.12:1;m.el.style.transform=`rotate(${y}rad) scale(${w})`,m.el.style.opacity=v.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var ca={high:{name:"\u9AD8",lights:4,samples:0,bloom:!0,scale:1,maxDpr:1.2,refl:.45,ssao:!0},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1,refl:.35,ssao:!1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.85,maxDpr:1,refl:0,ssao:!1}},vd=["low","mid","high"],Vo=i=>ca[i.quality]||ca.mid;var Ce=(i,t=document)=>t.querySelector(i),aM=[["primary","\u4E3B\u6B66\u5668"],["primary2","\u526F\u6B66\u5668"],["sidearm","\u624B\u67AA"],["helmet","\u5934\u76D4"],["armor","\u62A4\u7532"],["rig","\u80F8\u6302"],["backpack","\u80CC\u5305"]],Wo=i=>i.type==="backpack"||i.type==="rig",oM={muzzle:"\u67AA\u53E3",grip:"\u63E1\u628A",mag:"\u5F39\u5323",stock:"\u67AA\u6258"},Uh=class{constructor(t){this.app=t,this.root=Ce("#ui"),this.mode=null,this.tab="stash",yg({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e),install:(e,n,s)=>this.installMod(e,n,s)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,zs(),oa(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),xd(),zs(),oa()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){xd();let t=r=>r.className+"#"+[...this.root.getElementsByClassName(r.className)].indexOf(r),e=new Map,n=this.mode+"/"+this.tab,s=r=>typeof r.className=="string"&&r.className;if(n===this.lastView)for(let r of this.root.querySelectorAll("*"))r.scrollTop>0&&s(r)&&e.set(t(r),r.scrollTop);if(this.lastView=n,this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult(),e.size)for(let r of this.root.querySelectorAll("*")){let a=s(r)&&e.get(t(r));a&&(r.scrollTop=a)}}gearPanel(t,e){t.className+=" gp",t.innerHTML=`<div class="gp-a"><div class="gp-slots"></div><div class="gp-sec gp-secure"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div></div>
      <div class="gp-b"><div class="gp-sec"><div class="sech">\u80F8\u6302 <i>\u53EA\u653E\u5F39\u836F\u548C\u836F\u54C1</i></div><div class="g-rig"></div></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div></div>`;let n=Ce(".gp-slots",t);for(let[a,o]of aM){let l=document.createElement("div");l.className="gp-slot s-"+a,n.appendChild(l),vg(l,o,()=>this.lo[a],c=>{this.lo[a]=c,e==="raid"&&(a==="primary"||a==="primary2"||a==="sidearm")&&this.app.raid?.onGearChanged()},c=>km(a,c),e)}let s=wn(this.lo.rig);s?vr(Ce(".g-rig",t),s,{owner:e}):Ce(".g-rig",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80F8\u6302</div>',vr(Ce(".g-pockets",t),this.lo.pockets,{owner:e});let r=wn(this.lo.backpack);r?(vr(Ce(".g-bag",t),r,{owner:e}),Ce(".bagv",t).textContent=fn(ls(r))):Ce(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',vr(Ce(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${fn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Ce(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(o=>ye(o.item).type==="loot"),r=s.reduce((o,l)=>o+Math.round(_i(l.item)*Mo),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${fn(ls(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${fn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Ce("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Ce(".gear-host",n),"hideout"),vr(Ce(".stash-host",n),t.stash,{owner:"stash"});let a=Ce(".mid",n);this.tab==="trader"?this.drawTrader(a):this.drawSummary(a)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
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
      <div class="map-pick">${Object.values(Ds).map(a=>`<button class="mp-btn ${this.app.selectedMap===a.id?"on":""}" data-map="${a.id}"><b>${a.name}</b><span>${a.tag} \xB7 ${a.diff}</span></button>`).join("")}</div>
      <button class="btn go" id="go">\u5F00\u59CB\u884C\u52A8</button>
      ${s.primary||s.primary2||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Ce("#go",t).onclick=()=>this.tryDeploy(),Ce("#kit",t)&&(Ce("#kit",t).onclick=()=>{Nm(this.p),Ui(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.primary2&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","primary2","sidearm"])if(t[s]){let r=ks(t[s]);Rm(Fi(t),r.caliber)+t[s].mag<r.mag&&e.push(`${Rt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.helmet||e.push("\u6CA1\u6709\u5934\u76D4\uFF0C\u7206\u5934\u6CA1\u6709\u9632\u62A4"),t.rig||e.push("\u6CA1\u6709\u80F8\u6302\uFF0C\u5F39\u836F\u836F\u54C1\u53EA\u80FD\u653E\u53E3\u888B\u548C\u80CC\u5305"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F");for(let s of["helmet","armor"])t[s]&&t[s].dur<(t[s].max||Rt[t[s].key].armor.dur)*.5&&e.push(`${Rt[t[s].key].short} \u8010\u4E45\u4E0D\u8DB3\u4E00\u534A\uFF0C\u5EFA\u8BAE\u7EF4\u4FEE`);return Fi(t).some(s=>s.items.some(r=>Rt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.primary2&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Ce(".shop",t);for(let s of bm){let r=Rt[s],a=this.p.money>=r.price,o=document.createElement("div");o.className="sh-row"+(a?"":" poor");let l=la(Ye(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",o.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${os[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1 \xB7 \u7A7F\u900F ${r.pen} \u7EA7`:r.type==="weapon"?`${zn[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${zn[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u8010\u4E45 ${r.armor.dur}`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="rig"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]} \xB7 \u5F39\u836F\u836F\u54C1`:r.type==="mod"?`${oM[r.mod.kind]} \xB7 ${ch(r.mod)}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${fn(r.price)}</button>`,Ce(".sh-ic",o).appendChild(l),Ce("button",o).onclick=()=>this.buy(s),e.appendChild(o)}let n=Ce(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){lM(t,e=>this.sell(e))}buy(t){let e=Rt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=Ye(t);if(!he(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,Ui(this.p),this.refresh()}sell(t){let e=Math.round(_i(t)*Mo);return Wo(ye(t))&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F"),!1):(this.p.money+=e,Ui(this.p),this.toast(`\u5356\u51FA ${ye(t).name}  +${fn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])ye(n.item).type==="loot"&&(e+=Math.round(_i(n.item)*Mo),hi(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,Ui(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${fn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=Ds[this.app.selectedMap]||Ds.solstice,r=sa.map(a=>e[a]).filter(Boolean).reduce((a,o)=>a+_i(o),0)+Fi(e).reduce((a,o)=>a+ls(o),0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(Ds).map(a=>`<button class="dp-card ${a.id===s.id?"on":""}" data-map="${a.id}"><span class="kicker">${a.tag} \xB7 ${a.diff}</span><b>${a.name}</b><p>${a.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${a.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${fn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.app.music?.setTheme(this.app.selectedMap),this.refresh()}),Ce("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${fn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Ce(".gear-host",this.root),"raid"),t&&vr(Ce(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Ce(".lp-bar i",this.root),n=Ce(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=ye(t),s=[],r=this.mode==="loot"?this.app.raid:null,a=this.lo,o=e.kind==="grid"?e.grid:null,l=()=>{o?hi(o,t):e.set(null)},c=()=>{o?he(o,t):e.set(t)},u=d=>{l();for(let f of d)if(f&&he(f,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},h=Fi(a);if(!r&&n.type==="mod"){let d=[...["primary","primary2","sidearm"].map(f=>a[f]),...this.p.stash.items.map(f=>f.item)].filter(f=>f&&ye(f).type==="weapon"&&n.mod.fits.includes(f.key));for(let f of d.slice(0,4))s.push({label:`\u5B89\u88C5\u5230 ${ye(f).short}${f.mods&&f.mods[n.mod.kind]?"\uFF08\u66FF\u6362\uFF09":""}`,fn:()=>this.installMod(t,f,l)})}if(n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,o)}),!r&&n.type==="weapon"&&t.mods)for(let[d,f]of Object.entries(t.mods))f&&s.push({label:`\u62C6\u4E0B${ye(f).short}`,fn:()=>this.detachMod(t,d)});if(!r&&n.type==="armor"){let d=Em(t);d&&s.push({label:`\u7EF4\u4FEE <i>${fn(d.cost)}</i>`,fn:()=>this.repair(t,d)})}return r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>u(h)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>u([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==a.secure&&a.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>u([a.secure])}),n.type==="med"&&e.owner==="raid"&&o&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,o),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(Wo(n)){this.toast("\u80CC\u5305\u548C\u80F8\u6302\u4E0D\u80FD\u5378\u4E0B\u5230\u8EAB\u4E0A");return}u([a.pockets,wn(a.backpack)].filter(Boolean)),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(Wo(n)&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u91CC\u9762\u7684\u4E1C\u897F");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(Wo(n)&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag(n.slot);return}u([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>u(h)}),s.push({label:`\u51FA\u552E <i>${fn(_i(t)*Mo)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=ye(t),s=n.slot;s==="primary"&&this.lo.primary&&!this.lo.primary2&&(s="primary2");let r=this.lo[s];if(hi(e,t),r){if(Wo(n)&&r.grid&&r.grid.items.length){let a=wn(t),o=[];for(let l of[...r.grid.items])hi(r.grid,l.item),he(a,l.item)||o.push(l.item);for(let l of o)he(e,l)||he(r.grid,l)}if(!he(e,r)){he(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[s]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(t="backpack"){let e=this.lo[t];if(e){for(let n of[...e.grid.items])he(this.p.stash,n.item)&&hi(e.grid,n.item);if(e.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u91CC\u9762\u7684\u4E1C\u897F");return}he(this.p.stash,e)?this.lo[t]=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}installMod(t,e,n){if(this.mode!=="hideout")return this.toast("\u53EA\u80FD\u5728\u5C40\u5916\u6539\u88C5"),!1;let s=ye(t).mod;if(!s.fits.includes(e.key))return this.toast(`${ye(t).short} \u88C5\u4E0D\u4E0A ${ye(e).short}`),!1;e.mods||(e.mods={});let r=e.mods[s.kind];return n(),e.mods[s.kind]=t,t.rot=!1,r&&!he(this.p.stash,r)?(e.mods[s.kind]=r,he(this.p.stash,t),this.toast("\u4ED3\u5E93\u6EE1\u4E86\uFF0C\u6362\u4E0B\u7684\u914D\u4EF6\u653E\u4E0D\u4E0B"),!1):(this.clampMag(e),Ui(this.p),this.toast(`${ye(e).short} \u5DF2\u5B89\u88C5 ${ye(t).name}`),this.refresh(),!0)}detachMod(t,e){let n=t.mods[e];if(n){if(!he(this.p.stash,n)){this.toast("\u4ED3\u5E93\u6EE1\u4E86");return}delete t.mods[e],this.clampMag(t),Ui(this.p),this.refresh()}}clampMag(t){let e=ks(t).mag;if(t.mag<=e)return;let n=Ye(t.ammo);n.qty=t.mag-e,t.mag=e,he(this.p.stash,n)}repair(t,e){if(this.p.money<e.cost){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}this.p.money-=e.cost,t.max=e.newMax,t.dur=e.newMax,Ui(this.p),this.toast(`\u5DF2\u7EF4\u4FEE\uFF0C\u8010\u4E45\u4E0A\u9650 ${e.newMax}`),this.refresh()}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(ca[t.quality]||ca.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Ce("#sens",this.root),n=Ce("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Ce("#resume",this.root).onclick=()=>this.app.resume();let s=Ce("#t-q",this.root);s.onclick=()=>{let a=vd.indexOf(t.quality||"mid");t.quality=vd[(a+1)%3],s.textContent=ca[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[a,o,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Ce("#"+a,this.root);c.onclick=()=>{let u=!(t[o]??l);t[o]=u,c.classList.toggle("on",u),c.textContent=u?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Ce("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?fn(t.value):fn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${fn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${os[Rt[r].rarity].color}">${Rt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Ce("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function lM(i,t){_g(i,t)}var hs=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},_d=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Yi=(i,t,e)=>_d((i-t)/(e-t)),_r=(i,t)=>Math.max(-t,Math.min(t,i)),Oh=class{constructor(t){this.renderer=t,this.scene=new mi,this.scene.environment=ra(t),this.scene.environmentIntensity=1.05,this.hemi=new ss(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new Li(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new Li(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new nn(52,innerWidth/innerHeight,.01,10),this.root=new Ae,this.scene.add(this.root),this.sp={px:new hs(260,30),py:new hs(260,30),pz:new hs(420,40),rx:new hs(300,24),ry:new hs(220,24),rz:new hs(200,20),spr:new hs(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=ra(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=2.6,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1713705),this.hemi.intensity=.9,this.keyL.color.setHex(14478320),this.keyL.intensity=2.4,this.fillL.color.setHex(5232844),this.fillL.intensity=1.1):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t,e=null){if(this.gun&&(this.root.remove(this.gun.group),gh(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?zn[t]:null,!t)return;let n=Xm(t,e);this.gun=n,this.meta=n.meta,this.root.add(n.group),this.rest={};for(let[r,a]of Object.entries(n.parts))this.rest[r]=a.position.clone();let s=-n.meta.muzzleU-.03;this.flash=new Kt(new Je(.035,8,6),new ke({color:16765834})),this.flash.position.set(0,0,s),this.flash.visible=!1,this.light=new rs(16756832,0,3,1.5),this.light.position.set(0,.02,s),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&n.parts.lens&&(this.lens=n.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new Ke(512,512),this.scopeCam=new nn(20,1,.05,140),this.lensMat=new ke({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let o=1;o<=4;o++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*o*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*o*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new Jn(t);n.colorSpace=en;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),a=r.createRadialGradient(128,128,70,128,128,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.72,"rgba(0,0,0,.25)"),a.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=a,r.fillRect(0,0,256,256),this.retScene=new mi,this.retCam=new Ii(-1,1,1,-1,0,2),this.ret=new Kt(new Be(2,2),new ke({map:n,transparent:!0,toneMapped:!1})),this.vig=new Kt(new Be(2.6,2.6),new ke({map:new Jn(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=3)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,a=this.gun.parts;this.t+=t;let o=_d(e.adsK);this.e=o;let l=1-o,c=1-o*.75;s.ry.step(t,_r(e.mdx*.0011,.09)*c),s.rx.step(t,_r(e.mdy*8e-4,.07)*c),s.rz.step(t,(_r(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,_r(-e.mdx*12e-5,.012)*c),s.py.step(t,_r(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let u=s.spr.step(t,e.sprinting?1:0),h=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-o*.8),d=Math.cos(e.bob)*h*.7,f=-Math.abs(Math.sin(e.bob))*h,p=Math.sin(this.t*1.6)*.0012*(1-o*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-_d(this.drawT),g=e.reloadP,m=g==null?0:Yi(g,.04,.16)-Yi(g,.84,.97),y=e.healing?1:0,_=!n.fore,v=n.hip,w=n.ads,M=this.root;M.position.set(v[0]*l+w[0]*o+d+s.px.x-.045*u-.02*m,v[1]*l+w[1]*o+f+p+s.py.x-.012*u-.2*x+.012*m-.25*y,v[2]*l+w[2]*o+s.pz.x-.015*u+.02*m),M.rotation.set(s.rx.x-(_?.18:.08)*u-.7*x+(_?.3:.1)*m,s.ry.x+(_?.28:.62)*u+(_?.22:.045)*l,s.rz.x+(_?.18:.32)*u+(_?.25:.42)*m+(_?.08:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let b=Math.sin(Math.PI*this.cycT);if(a.slide&&(a.slide.position.z=this.rest.slide.z+(e.empty&&(g==null||g<.86)?.026:b*.028)),a.bolt&&(a.bolt.position.z=this.rest.bolt.z+b*.03),a.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let C=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;g!=null&&e.reloadEmpty&&(C=Math.max(C,Yi(g,.8,.86)-Yi(g,.88,.95))),a.pump.position.z=this.rest.pump.z+C*.075,a.lh&&(a.lh.position.z=this.rest.lh.z+C*.075)}if(a.mag||a.lh&&n.magAt){let C=0,R=0;if(g!=null&&(C=Yi(g,.08,.22)-Yi(g,.74,.9),R=Yi(g,.22,.36)-Yi(g,.5,.68)),a.mag&&(a.mag.position.y=this.rest.mag.y-.24*R,a.mag.visible=!(g!=null&&g>.36&&g<.44),a.mag.rotation.x=-.25*R),a.lh&&n.magAt&&!a.pump){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1];a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*C-.24*R,this.rest.lh.z-I*C)}else if(a.lh&&_&&g!=null)a.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*R,this.rest.lh.z+.03*R);else if(a.lh&&a.pump&&g!=null){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1],O=Math.max(0,Math.sin(g*Math.PI*10))*Yi(g,.2,.25)*(1-Yi(g,.7,.74));a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*C-.03*O,this.rest.lh.z-I*C-.02*O)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*o;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let a=this.e>.35;if(a){let o=this.scopeCam;o.fov=s/this.W.scope,o.updateProjectionMatrix(),o.position.copy(n.position),o.quaternion.copy(n.quaternion).multiply(new Rn().setFromEuler(new kn(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(_r(l,.6),_r(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,o),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=a?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Bh(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Jn(e);return n.colorSpace=en,n}var zh=null;function wg(){return zh||(zh={soft:Bh(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Bh(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,a=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let o=i.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,240,200,1)"),o.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(a,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Bh(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Bh(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},zh)}var cM=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,hM="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",Xo=class{constructor(t,e,n){this.max=e,this.i=0;let s=new qe;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Ne(this.pos,3)),s.setAttribute("tint",new Ne(this.col,3)),s.setAttribute("alpha",new Ne(this.al,1)),s.setAttribute("size",new Ne(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new dn({vertexShader:cM,fragmentShader:hM,uniforms:{map:{value:wg().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?oi:Is}),this.pts=new za(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:a=[1,1,1],a:o=1,grav:l=0,drag:c=0}={}){let u=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],u*3),this.vel.set([e.x,e.y,e.z],u*3),this.col.set(a,u*3),this.life[u]=n,this.age[u]=0,this.s0[u]=s,this.s1[u]=r,this.a0[u]=o,this.grav[u]=l,this.drag[u]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),a=s*3,o=Math.max(0,1-this.drag[s]*t);this.vel[a]*=o,this.vel[a+1]=this.vel[a+1]*o-this.grav[s]*t,this.vel[a+2]*=o,this.pos[a]+=this.vel[a]*t,this.pos[a+1]+=this.vel[a+1]*t,this.pos[a+2]+=this.vel[a+2]*t,this.pos[a+1]<.01&&(this.pos[a+1]=.01,this.vel[a+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},Hh=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new Be(1,1),this.mat=new ke({map:wg().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new Kt(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},bd={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},Gh=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new pn({color:13145662,metalness:1,roughness:.3}),this.hull=new pn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,a]]of Object.entries(bd)){let o=new Yn(r,r,a,8);o.rotateZ(Math.PI/2),this.geo[s]=o}}spawn(t,e,n){let s=new Kt(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new L((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:bd[t]?bd[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,a=s.z+e.v.z*t;ui(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,ui(this.map.at(Math.floor(s.x/2),Math.floor(a/2)))&&s.y<1.2?e.v.z*=-.4:s.z=a,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function qo(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let a=Math.floor((t.x-s)/2),o=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),u=[],h=new Set;for(let d=l;d<=c;d++)for(let f=a;f<=o;f++){let p=i.at(f,d);if(p===1||!i.colGrid&&ui(p)){let x=f*2,g=d*2;u.push([x,g,x+2,g+2])}if(i.colGrid&&f>=0&&d>=0&&f<46&&d<46){let x=i.colGrid[d*46+f];if(x)for(let g of x)h.has(g)||(h.add(g),u.push([g.x0,g.z0,g.x1,g.z1]))}}for(let[d,f,p,x]of u)(t.x>=d&&t.x<=p||t.z>=f&&t.z<=x)&&Tg(t,s,d,f,p,x);for(let[d,f,p,x]of u)t.x>=d&&t.x<=p||t.z>=f&&t.z<=x||Tg(t,s,d,f,p,x)}}function Tg(i,t,e,n,s,r){let a=Math.max(e,Math.min(i.x,s)),o=Math.max(n,Math.min(i.z,r)),l=i.x-a,c=i.z-o,u=l*l+c*c;if(!(u>=t*t))if(u>1e-8){let h=Math.sqrt(u),d=(t-h)/h;i.x+=l*d,i.z+=c*d}else{let h=i.x-e,d=s-i.x,f=i.z-n,p=r-i.z,x=Math.min(h,d,f,p);x===h?i.x=e-t:x===d?i.x=s+t:x===f?i.z=n-t:i.z=r+t}}function Md(i,t,e,n,s,r,a,o,l,c,u,h){let d=-1/0,f=1/0;for(let[p,x,g,m]of[[i,n,a,c],[t,s,o,u],[e,r,l,h]]){if(Math.abs(x)<1e-9){if(p<g||p>m)return-1;continue}let y=(g-p)/x,_=(m-p)/x;if(y>_&&([y,_]=[_,y]),d=Math.max(d,y),f=Math.min(f,_),d>f)return-1}return f<0?-1:Math.max(0,d)}var Se=L,Cg=new Se,uM=new Se,Pg=new Se,dM=new Se,Eg=new Rn,wd=new jt,Ag={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},fM=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],pM=.29,mM=.26,gM=.44,xM=.43,Vh=null;function yM(){if(Vh)return Vh;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,a=10+Math.random()*24;for(let o=0;o<9;o++){let l=o/9*6.283,c=a*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=Qn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,a=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+a))}});return Vh={camo:Tn(i,3,!0),weave:Zn(Qn(128,{blur:0}),128,2.2,14),molle:Zn(e,128,2.4,10)},Vh}function Rg(i,t,e,n,s,r){let a=dM.subVectors(t,i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,a.length()));a.normalize();let l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),u=Pg.copy(s).addScaledVector(a,-s.dot(a)).normalize();return r.copy(i).addScaledVector(a,l).addScaledVector(u,c)}function us(i,t,e){let n=Cg.copy(t).normalize(),s=uM.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=Pg.crossVectors(s,n);wd.makeBasis(s,n,r),Eg.setFromRotationMatrix(wd),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(Eg),i.updateMatrixWorld(!0)}var Wh=(i,t=new Se)=>i.getWorldPosition(t),Xh=class{constructor(t,e,n="solstice"){let s=Ag[t]||Ag.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,a=yM();this.root=new Ae,this.b={};let o=[];for(let[f,p,x]of fM){let g=new Xr;g.name=f,g.position.set(...x),this.b[f]=g,o.push(g),(p?this.b[p]:this.root).add(g)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(f,p,x,g=.02)=>new Fs(f,p,x,2,Math.min(g,f/2.01,p/2.01,x/2.01)),u=(f,p)=>new Js(f,p,3,10),h=(f,p,x,g,m=0,y=0,_=0,v=0,w=0,M=0,b=1,S=1,C=1,R=0)=>{let I=p.index?p.toNonIndexed():p;p!==I&&p.dispose(),I.applyMatrix4(wd.compose(new Se(m,y,_),new Rn().setFromEuler(new kn(v,w,M)),new Se(b,S,C)));let N=o.indexOf(this.b[f]),O=o.indexOf(this.b[f].parent),D=I.attributes.position.count,G=new Uint16Array(D*4),J=new Float32Array(D*4),A=new Float32Array(D*3),W=new zt(g);x==="emissive"&&W.multiplyScalar(2.4);for(let k=0;k<D;k++){let q=I.attributes.position.getY(k),j=R&&q>-R?.5*(1+q/R)*.5:0;G[k*4]=N,G[k*4+1]=O<0?N:O,J[k*4]=1-j,J[k*4+1]=j,A.set([W.r,W.g,W.b],k*3)}I.applyMatrix4(this.b[f].matrixWorld),I.setAttribute("skinIndex",new Ne(G,4)),I.setAttribute("skinWeight",new Ne(J,4)),I.setAttribute("color",new Ne(A,3)),I.attributes.uv||I.setAttribute("uv",new Ne(new Float32Array(D*2),2));for(let k of Object.keys(I.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(k)||I.deleteAttribute(k);l[x==="camo"&&!r.camo?"cloth":x].push(I)};h("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),h("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let f of[-.16,.16])h("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,f,0,.02);for(let f of[1,-1]){let p=f>0?"hipL":"hipR",x=f>0?"knL":"knR",g=f>0?"ftL":"ftR";h(p,u(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),h(p,c(.055,.14,.125,.018),"cloth",r.gear,f*.078,-.22,0),f<0&&h(p,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),h(x,u(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),h(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),h(g,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),h(g,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),h(g,u(.068,.1),"cloth",2235416,0,.05,0)}if(h("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),h("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let f=r.lightVest?.34:.36,p=r.lightVest?.31:.34;h("chest",c(f,p,.072,.025),"vest",r.gear,0,.045,.128),h("chest",c(f,p,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])h("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),h("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)h("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);h("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}h("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),h("chest",Sd(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),h("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),h("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&h("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||h("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),h("neck",u(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)h("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{h("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let f of[1,-1])h("head",new Je(.028,8,6),"cloth",r.skin,f*.1,.1,0,0,0,0,.45,1,.8);h("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),h("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(h("head",new Je(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){h("head",new Je(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),h("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let f of[1,-1])h("head",Sd(.044,.036),"hard",1447706,f*.112,.09,0,0,0,Math.PI/2),h("head",c(.018,.022,.175,.006),"hard",1250327,f*.124,.15,-.005),h("head",c(.014,.016,.046,.004),"emissive",r.iff,f*.132,.155,-.04);h("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),h("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let f of[1,-1])h("head",c(.032,.014,.014,.004),"emissive",r.iff,f*.036,.118,.122)}else h("head",Sd(.115,.07,18),"cloth",r.gear,0,.19,0),h("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),h("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let f of[1,-1]){let p=f>0?"shL":"shR",x=f>0?"elL":"elR",g=f>0?"haL":"haR";h(p,u(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),h(p,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),h(x,u(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),h(x,u(.048,.04),"cloth",1710618,0,-.23,0),h(g,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let d=Vm(e);this.meta=d.meta;{let f=d.geo.clone(),p=f.attributes.position.count,x=o.indexOf(this.b.gun);f.applyMatrix4(this.b.gun.matrixWorld);let g=new Uint16Array(p*4),m=new Float32Array(p*4);for(let y=0;y<p;y++)g[y*4]=x,m[y*4]=1;f.setAttribute("skinIndex",new Ne(g,4)),f.setAttribute("skinWeight",new Ne(m,4)),l.hard.push(f)}this.skel=new Ba(o),this.mats={camo:new pn({map:a.camo,vertexColors:!0,roughness:.9,normalMap:a.weave,normalScale:new ut(.6,.6)}),cloth:new pn({vertexColors:!0,roughness:.85,normalMap:a.weave,normalScale:new ut(.5,.5)}),vest:new pn({vertexColors:!0,roughness:.78,normalMap:a.molle,normalScale:new ut(1.1,1.1)}),hard:new pn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new ke({vertexColors:!0,toneMapped:!1})};for(let f of["camo","cloth","vest","hard","emissive"]){if(!l[f].length)continue;let p=pr(l[f]);if(l[f].forEach(g=>g.dispose()),f==="camo"||f==="vest"){let g=p.attributes.position,m=p.attributes.normal,y=p.attributes.uv;for(let _=0;_<g.count;_++){let v=Math.abs(m.getX(_))>Math.abs(m.getZ(_));y.setXY(_,v?g.getZ(_):g.getX(_),g.getY(_))}}let x=new Oa(p,this.mats[f]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new Kt(new Je(.07,6,4),new ke({color:new zt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,b]of[["px","pv"],["rx","rv"],["hx","hv"]])r[b]+=(-r[M]*220-r[b]*18)*t,r[M]+=r[b]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let a=Math.hypot(e.vx,e.vz),o=new Se(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,u=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*u)*.03*Math.min(1,a/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,a*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let h=this.aimK,d=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),f=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*h-.12*(1-h),f-.02-.32*(1-h),.48*h+.22*(1-h)),n.gun.rotation.set(-e.pitch*h+1*(1-h)+.4*d+r.px*.5,.05*h,0);else{let M=-e.pitch*h+.6*(1-h)+.25*d+r.px*.4;n.gun.rotation.set(M,.06*h+.55*(1-h),-.5*d);let b=new Se(-.15,f+.01,.1),S=new Se(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(b).add(S).add(new Se(.05*(1-h),-.08*(1-h),-.05*(1-h)))}s.updateMatrixWorld(!0);let p=this.meta,x=new Se(0,1,0),g=n.gun.localToWorld(new Se(0,p.grip[1]+.03,p.grip[0]-.05)),m=this.pistol?n.gun.localToWorld(new Se(.03,p.grip[1]-.01,p.grip[0]-.02)):n.gun.localToWorld(new Se(0,p.fore[1]-.05,p.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,b=n.gun.localToWorld(new Se(0,(p.magAt||p.fore)[1]-.06,(p.magAt||p.fore)[0])),S=s.localToWorld(new Se(0,f-.25,.25)),C=Math.min(1,M/.25),R=Math.min(1,Math.max(0,(M-.3)/.2)),I=Math.min(1,Math.max(0,(M-.55)/.2)),N=Math.min(1,Math.max(0,(M-.82)/.15));m=m.clone().lerp(b,C).lerp(S,R).lerp(b,I).lerp(m,N)}for(let[M,b,S,C,R]of[["shR","elR","haR",g,-1],["shL","elL","haL",m,1]]){let I=Wh(n[M]),N=new Se(R*.7,-1,-.3).applyQuaternion(s.quaternion),O=Rg(I,C,pM,mM,N,new Se);us(n[M],I.clone().sub(O),N),us(n[b],O.clone().sub(C),N),us(n[S],x.clone().lerp(O.clone().sub(C).normalize(),.7),o)}let y=M=>s.localToWorld(new Se(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:y(M),from:new Se,to:new Se,s:0,step:!1})));let _=new Se(e.vx,0,e.vz),v=a>.2?.2+a*.06:.09,w=Math.max(.17,.34-a*.045);for(let M of this.feet){let b=this.feet[M.side>0?1:0],S=y(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/w),M.to.copy(S).addScaledVector(_,w*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+a*.025),M.s>=1&&(M.step=!1,M.s=0)):!b.step&&M.p.distanceTo(S)>v&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(_,w*.6),M.to.y=.08)}for(let[M,b,S,C]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let R=Wh(n[M]),I=o.clone().addScaledVector(new Se(Math.cos(e.yaw),0,-Math.sin(e.yaw)),C.side*.15),N=Rg(R,C.p,gM,xM,I,new Se);us(n[M],R.clone().sub(N),o),us(n[b],N.clone().sub(C.p),o),us(n[S],x,o)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let a=r.map(h=>Wh(s[h]));a[2].y+=.16,a[5].add(new Se(0,-.08,0)),a[8].add(new Se(0,-.08,0));let o=a.map((h,d)=>new Se(t,0,e).multiplyScalar(d<9?2.6:.8).add(new Se((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=a.map((h,d)=>h.clone().addScaledVector(o[d],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:a,prev:l,c:c.map(([h,d])=>[h,d,a[h].distanceTo(a[d])]),t:0,map:n};let u=Wh(s.gun);this.gunDrop={y:u.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,a=e.map;for(let g=0;g<s;g++){e.p.forEach((m,y)=>{let _=e.prev[y],v=(m.x-_.x)*.99,w=(m.y-_.y)*.99,M=(m.z-_.z)*.99;_.copy(m),m.x+=v,m.y+=w-9.8*r*r,m.z+=M;let b=y===2?.12:.07;if(m.y<b){m.y=b;let S=.6;m.x=_.x+(m.x-_.x)*S,m.z=_.z+(m.z-_.z)*S}ui(a.at(Math.floor(m.x/2),Math.floor(_.z/2)))&&m.y<1.2&&(m.x=_.x),ui(a.at(Math.floor(m.x/2),Math.floor(m.z/2)))&&m.y<1.2&&(m.z=_.z)});for(let m=0;m<4;m++)for(let[y,_,v]of e.c){let w=e.p[y],M=e.p[_],b=Cg.subVectors(M,w),S=b.length()||1e-4,C=(S-v)/S*.5;w.addScaledVector(b,C),M.addScaledVector(b,-C)}}let o=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new Se().subVectors(o[3],o[6]),u=new Se().subVectors(o[1],o[0]),h=new Se().crossVectors(c,u).normalize();n.pelvis.position.copy(l.worldToLocal(o[0].clone()));let d=new Se().subVectors(o[9],o[12]),f=new Se().crossVectors(d,u).normalize();us(n.pelvis,u,f),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),us(n.neck,new Se().subVectors(o[2],o[1]),h),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[g,m,y]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])us(n[g],new Se().subVectors(o[m],o[y]),h);let p=this.gunDrop,x=Math.min(1,t*6);p.y>.04&&(p.v+=9.8*t,p.y=Math.max(.04,p.y-p.v*t),n.gun.position.y=p.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},Sd=(i,t,e=10)=>new Yn(i,i,t,e);var Ig=.36,vM=0,qh=class{constructor(t,e,n,s,r="solstice"){this.id=++vM,this.raid=t,this.type=e,this.T=_m[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=zn[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?Ye(this.T.armor):null,this.helmet=this.T.helmet&&Math.random()<(this.T.helmetChance??1)?Ye(this.T.helmet):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new Xh(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=Ro(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,a=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:a},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s,r=1){if(this.dead)return{killed:!1,dmg:0};let a=hh(e?this.helmet:this.armor,t*(e?2.2:1),r);this.hp-=a,this.hitFlash=.12;let o=this.x-n,l=this.z-s,c=Math.hypot(o,l)||1,u=Math.cos(this.yaw),h=Math.sin(this.yaw);return this.hitDir=[o/c,l/c],this.m.hit((o*u-l*h)/c,(o*h+l*u)/c,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:a}):{killed:!1,dmg:a}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=ki(6,5),e=Ye(this.T.weapon);e.mag=this.mag,he(t,e),this.armor&&he(t,this.armor),this.helmet&&he(t,this.helmet);for(let n of Im(this.T.loot,1+Math.floor(Math.random()*3)))he(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!Ao(this.raid.map,this.x,this.z,t.x,t.z))return 0;let o=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(o*=.6),t.sprinting&&(o*=1.3),o}goTo(t,e){let n=Fm(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,a=s-this.z,o=Math.hypot(r,a);if(o<.35)return this.path.shift(),!this.path.length;let l=Math.min(o,e*t),c=this.x,u=this.z;if(qo(this.raid.map,this,r/o*l,a/o*l,Ig),this.turnTo(Math.atan2(r,a),t*6),this.walk+=Math.hypot(this.x-c,this.z-u)*3.2,Math.hypot(this.x-c,this.z-u)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let d=e.map.rooms,f=d.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),p=this.homeRoom&&(Math.random()<.75||!f.length)?this.homeRoom:f.length?f[Math.floor(Math.random()*f.length)]:d[0];p&&this.goTo((p.x+1+Math.random()*Math.max(1,p.w-2))*2,(p.y+1+Math.random()*Math.max(1,p.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let d=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,d&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let d=n.x-this.x,f=n.z-this.z,p=Math.hypot(d,f);this.turnTo(Math.atan2(d,f),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,g=0,m=0;if(p>x?(g+=d/p,m+=f/p):p<4&&(g-=d/p,m-=f/p),g+=-f/p*this.strafe*.8,m+=d/p*this.strafe*.8,g||m){let y=this.x,_=this.z;qo(e.map,this,g*1.9*t,m*1.9*t,Ig),this.walk+=Math.hypot(this.x-y,this.z-_)*3.2,r=!0}this.shoot(t,p);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,_o.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let a=t>0?(this.x-this.px)/t:0,o=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),u=-Math.cos(n.yaw),h=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*u>-2.5);if(this.m.root.visible=h,h){let d=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:a,vz:o,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:d,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=vm,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let a=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?a*1.15:a+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let o=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*o*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let u=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,u,e)}};var Qe=null,Hs=null,ds=null,$h=null,Yh=null,br=null,Ng=.6;function kg(i){br=i}function _M(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++)o=o*.6+(Math.random()*2-1)*.4,a[l]=o*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));a[c]+=(Math.random()-.5)*.9}}return s}function Cn(){if(Qe)return Qe;try{Qe=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=Qe.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,ds=Qe.createBiquadFilter(),ds.type="lowpass",ds.frequency.value=2e4,ds.Q.value=.5,Hs=Qe.createGain(),Hs.gain.value=Ng,Hs.connect(ds),ds.connect(i),i.connect(Qe.destination);let t=Qe.createConvolver();t.buffer=_M(Qe,1.7,3.2),$h=Qe.createGain(),$h.gain.value=.32,$h.connect(t),t.connect(Hs),Yh=Qe.createBuffer(1,Qe.sampleRate*1.2,Qe.sampleRate);let e=Yh.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return Qe}function Td(){let i=Cn();i&&i.state==="suspended"&&i.resume()}function Fg(){return Cn()}function Ug(){return Cn(),Yh}function Ed(i){Ng=i,Hs&&(Hs.gain.value=i)}function ti(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=Qe.createGain();r.gain.value=t;let a=Qe.createBiquadFilter();a.type="lowpass",a.frequency.value=n,r.connect(a);let o=Qe.createStereoPanner?Qe.createStereoPanner():null;if(o?(o.pan.value=Math.max(-1,Math.min(1,e)),a.connect(o),o.connect(Hs)):a.connect(Hs),s>0){let l=Qe.createGain();l.gain.value=s,a.connect(l),l.connect($h)}return r}function ze(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:a=.8,gain:o=1,att:l=.001,rate:c=1}={}){let u=Qe.createBufferSource();u.buffer=Yh,u.playbackRate.value=c;let h=Qe.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,t),r&&h.frequency.exponentialRampToValueAtTime(r,t+e),h.Q.value=a;let d=Qe.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(o,t+l),d.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(h),h.connect(d),d.connect(i),u.start(t,Math.random()*.8,e+.05)}function Wn(i,t,e,n,s,r,a="sine",o=.002){let l=Qe.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=Qe.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var Zh=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},Lg={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function Ad(i,t=0,e=0){let n=Cn();if(!n)return;e<18&&br&&br(e<3?.42:.65,.06,.35);let s=Lg[i]||Lg.pistol,r=n.currentTime+e/343,a=Math.min(1,e/50),o=.94+Math.random()*.12,l=ti(r,Zh(e,t,{send:s.tail*(.5+a*.9)}));ze(l,r,.014,{type:"highpass",f:s.cf*o,q:.5,gain:s.crack*(1-a*.7)}),ze(l,r,s.bd,{f:s.bf*o,f2:s.bf*.45,q:.7,gain:s.bg}),Wn(l,r,s.td,s.tf*1.7*o,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&ze(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-a)})}var Dg={magOut:i=>{ze(i.out,i.t,.05,{f:1900,q:3,gain:.35}),ze(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{ze(i.out,i.t,.03,{f:2800,q:5,gain:.35}),ze(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),Wn(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{Wn(i.out,i.t,.07,220,90,.35),ze(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{ze(i.out,i.t,.035,{f:3300,q:8,gain:.5}),Wn(i.out,i.t,.12,1850,1700,.06),ze(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{ze(i.out,i.t,.05,{f:1400,q:3,gain:.35}),Wn(i.out,i.t,.05,520,300,.2)},pumpBack:i=>ze(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{ze(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),ze(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>ze(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{ze(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),ze(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function ha(i){let t=Cn();!t||!Dg[i]||Dg[i]({out:ti(t.currentTime,{send:.08}),t:t.currentTime})}function Og(i,t=0,e=0){let n=Cn();if(!n||t>22)return;let s=n.currentTime,r=ti(s,Zh(t,e,{send:.15}));if(i==="12g"){Wn(r,s,.06,420,260,.2),ze(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let a=.9+Math.random()*.25;for(let[o,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])Wn(r,s,c,o*a,0,l)}function Rd(i,t=0,e=0){let n=Cn();if(!n)return;let s=n.currentTime,r=ti(s,Zh(t,e,{send:.2}));i==="flesh"?(ze(r,s,.09,{type:"lowpass",f:700,gain:.5}),Wn(r,s,.08,140,70,.35)):(ze(r,s,.07,{type:"lowpass",f:1600,gain:.35}),ze(r,s,.02,{f:2900,q:2,gain:.25}))}function Bg(i=0){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{pan:i,send:.1});ze(n,e,.012,{type:"highpass",f:3500,gain:.45}),ze(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function zg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{});Wn(n,e,.08,880,0,.12,"triangle"),Wn(n,e+.06,.14,1320,0,.12,"triangle"),i&&Wn(n,e,.25,2400,2300,.07)}function Hg(i=1){let t=Cn();if(!t)return;let e=t.currentTime;br&&br(.32,.12,.6),Wn(ti(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),ds.frequency.cancelScheduledValues(e),ds.frequency.setValueAtTime(700,e),ds.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function Cd(){let i=Cn();i&&ze(ti(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function Gg(){ha("cloth")}function Vg(i){let t=Cn();if(!t)return;let e=t.currentTime,n=ti(e,{});ze(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&Wn(n,e,.12,2600,0,.06)}function Wg(){let i=Cn();if(!i)return;br&&br(.32,.12,.6);let t=i.currentTime,e=ti(t,{});ze(e,t,.18,{type:"lowpass",f:500,gain:.7}),Wn(e,t,.14,95,45,.6)}function Pd(i=0,t=0){let e=Cn();if(!e)return;let n=e.currentTime;ze(ti(n,Zh(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function Xg(){let i=Cn();i&&ze(ti(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function qg(i){let t=Cn();if(!t)return;let e=t.currentTime;Wn(ti(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function Id(i=880,t=.08){let e=Cn();if(!e)return;let n=e.currentTime;Wn(ti(n,{}),n,t,i,0,.12,"square",.002)}var t0={};x1(t0,{duck:()=>s1,getNowPlaying:()=>IM,nextTrack:()=>PM,onUnlock:()=>Vd,renderOffline:()=>DM,setMuffled:()=>ms,setRaidTime:()=>Hd,setState:()=>fa,setTheme:()=>Gd,setVolume:()=>Qh,start:()=>Yo,stop:()=>LM});var da=i=>440*Math.pow(2,(i-69)/12),ua={hideout:{chords:.8,pad:.72,bass:.5,drums:.3,perc:.65,stab:.25,lead:.35},calm:{chords:.78,pad:.75,bass:.48,drums:.22,perc:.6,stab:.15,lead:0},alert:{chords:.72,pad:.8,bass:.78,drums:.62,perc:.78,stab:.55,lead:.35},combat:{chords:.7,pad:.88,bass:.98,drums:1,perc:.75,stab:.85,lead:.92},extract:{chords:.78,pad:.95,bass:1,drums:1,perc:.88,stab:.95,lead:1}};function t1(i){return i<4?"intro":i<8?"groove":i<14?"climax":"breathe"}var bM=[{name:"Pacific Slow Lane",bpm:94,swing:.019,chords:[[53,56,60,63,67],[53,56,62,67,70],[51,55,58,62,67],[48,52,55,58,63],[49,53,56,60,63],[48,51,55,58,62],[46,49,53,56,60],[48,52,55,58,63]],bass:[[29,0,0,41,0,0,29,0,0,0,36,0,29,0,34,0],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,36,39],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[25,0,0,37,0,0,25,0,0,0,32,0,25,0,29,32],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,39,43],[34,0,0,46,0,0,34,0,0,0,41,0,34,0,31,29],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31]],lead:[[65,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[67,0,0,0,65,0,63,0,65,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,72,75,0,0,72,70,0,68,0],[67,0,0,0,63,0,65,0,0,0,0,0,0,0,0,0],[68,0,0,0,72,0,73,0,72,0,0,68,65,0,63,0],[67,0,0,70,72,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,70,0,72,0,0,70,68,0,65,0],[63,0,0,67,70,0,0,72,70,0,67,0,65,0,0,0]]},{name:"Sunset Strip 1986",bpm:98,swing:.015,chords:[[48,51,55,58,62],[56,60,63,67,70],[51,55,58,62,67],[58,62,65,68,72],[53,56,60,63,67],[55,58,62,65,69],[56,60,63,67,70],[55,59,62,65,70]],bass:[[36,0,36,0,48,0,36,0,39,0,43,0,36,0,43,46],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,43],[27,0,27,0,39,0,27,0,31,0,34,0,27,0,34,39],[34,0,34,0,46,0,34,0,38,0,41,0,34,0,38,41],[29,0,29,0,41,0,29,0,32,0,36,0,29,0,36,39],[31,0,31,0,43,0,31,0,34,0,38,0,31,0,38,41],[32,0,32,0,44,0,32,0,36,0,39,0,32,0,39,44],[31,0,31,0,43,0,31,0,35,0,38,0,31,0,34,35]],lead:[[67,0,0,70,72,0,0,74,72,0,70,0,67,0,63,0],[68,0,0,72,75,0,0,72,70,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,75,0,74,0,70,0,67,0],[65,0,0,70,72,0,70,0,67,0,0,0,0,0,0,0],[68,0,0,72,75,0,0,72,68,0,67,0,63,0,65,0],[67,0,0,70,74,0,0,70,67,0,0,0,0,0,0,0],[0,0,0,0,68,0,72,0,75,0,79,0,75,0,72,0],[67,0,0,71,74,0,0,77,74,0,71,0,67,0,0,0]]},{name:"Rooftop Velvet Jazz",bpm:90,swing:.02,chords:[[55,58,62,65,69],[48,52,55,58,62],[53,57,60,64,67],[50,53,57,60,64],[51,55,58,62,67],[50,54,57,60,65],[55,58,62,65,69],[57,61,64,67,72]],bass:[[31,0,0,43,0,0,31,0,0,0,38,0,31,0,36,0],[36,0,0,48,0,0,36,0,0,0,43,0,36,0,34,31],[29,0,0,41,0,0,29,0,0,0,36,0,29,0,33,36],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,33],[27,0,0,39,0,0,27,0,0,0,34,0,27,0,31,34],[26,0,0,38,0,0,26,0,0,0,33,0,26,0,29,30],[31,0,0,43,0,0,31,0,0,0,38,0,31,0,34,38],[33,0,0,45,0,0,33,0,0,0,40,0,33,0,36,38]],lead:[[67,0,0,0,70,0,72,0,74,0,0,72,70,0,67,0],[69,0,0,0,67,0,65,0,67,0,0,0,0,0,0,0],[0,0,0,0,69,0,72,0,74,0,77,0,74,0,72,0],[69,0,0,0,65,0,67,0,69,0,0,0,0,0,0,0],[70,0,0,0,74,0,75,0,74,0,0,70,67,0,65,0],[69,0,0,72,74,0,0,72,69,0,0,0,0,0,0,0],[0,0,0,0,67,0,70,0,72,0,74,0,70,0,67,0],[64,0,0,67,69,0,0,72,69,0,67,0,64,0,0,0]]}],MM=[{name:"Obsidian Vault",bpm:112,swing:0,chords:[[50,53,57,60,64],[46,53,57,60,65],[43,50,53,58,62],[45,52,55,61,64],[50,53,57,60,67],[48,55,58,62,65],[46,53,57,60,65],[45,52,57,61,64]],bass:[[38,38,38,38,38,38,50,38,38,38,38,38,45,38,48,38],[34,34,34,34,34,34,46,34,34,34,34,34,41,34,46,34],[31,31,31,31,31,31,43,31,31,31,31,31,38,31,41,31],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,45],[38,38,38,38,38,38,50,38,38,38,45,38,50,38,48,38],[36,36,36,36,36,36,48,36,36,36,43,36,48,36,46,36],[34,34,34,34,34,34,46,34,34,34,41,34,46,34,45,34],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,49,45]],arp:[[62,65,69,72,74,72,69,65,62,65,69,76,74,72,69,65],[58,62,65,69,74,69,65,62,58,62,65,72,70,69,65,62],[55,58,62,67,70,67,62,58,55,58,62,69,67,65,62,58],[57,61,64,67,73,69,67,64,57,61,64,71,69,67,64,61],[62,65,69,74,77,74,69,65,62,65,69,79,77,74,69,65],[60,63,67,70,74,70,67,63,60,63,67,75,74,70,67,63],[58,62,65,69,74,69,65,62,58,62,65,74,72,69,65,62],[57,61,64,69,73,69,64,61,57,61,64,76,73,69,64,61]]},{name:"Neural Cascade",bpm:116,swing:0,chords:[[45,48,52,55,59],[41,48,52,55,60],[43,47,50,55,59],[40,44,47,50,55],[45,48,52,55,62],[43,47,50,55,59],[41,48,52,55,60],[40,44,47,52,56]],bass:[[33,33,33,33,33,33,45,33,33,33,40,33,45,33,43,33],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,40,29],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,41,31],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,40],[33,33,33,33,33,33,45,33,33,33,40,33,45,33,48,33],[31,31,31,31,31,31,43,31,31,31,38,31,43,31,45,31],[29,29,29,29,29,29,41,29,29,29,36,29,41,29,43,29],[28,28,28,28,28,28,40,28,28,28,35,28,40,28,44,47]],arp:[[57,60,64,67,71,67,64,60,57,60,64,72,71,67,64,60],[53,57,60,64,69,64,60,57,53,57,60,67,65,64,60,57],[55,59,62,67,71,67,62,59,55,59,62,69,67,62,59,55],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56],[57,60,64,69,74,69,64,60,57,60,64,76,74,69,64,60],[55,59,62,67,71,67,62,59,55,59,62,74,71,67,62,59],[53,57,60,64,69,64,60,57,53,57,60,72,69,64,60,57],[52,56,59,64,68,64,59,56,52,56,59,71,68,64,59,56]]}],Jh=i=>i==="matrix"?MM:bM,Gs=(i,t)=>{let e=Jh(i);return e[t%e.length]};function SM(i,t=1.1){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),a=0;for(let o=0;o<e;o++)a=a*.65+(Math.random()*2-1)*.35,r[o]=a*Math.pow(1-o/e,3)*.55}return n}function e1(i){let t=i.createBuffer(1,i.sampleRate*1.2,i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}function wM(){let t=new Float32Array(256),e=Math.tanh(1.45);for(let n=0;n<256;n++){let s=n*2/255-1;t[n]=Math.tanh(s*1.45)/e}return t}function n1(i,t,e,n=.6){let s=i.createDynamicsCompressor();s.threshold.value=-15,s.knee.value=12,s.ratio.value=4,s.attack.value=.004,s.release.value=.22;let r=i.createWaveShaper();r.curve=wM(),r.oversample="none";let a=i.createBiquadFilter();a.type="peaking",a.frequency.value=2200,a.Q.value=.9,a.gain.value=-4;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=18e3,o.Q.value=.6;let l=i.createGain();l.gain.value=1;let c=i.createGain();c.gain.value=.27*n,c.connect(r),r.connect(l),l.connect(a),a.connect(o),o.connect(s),s.connect(i.destination);let u=i.createConvolver();u.buffer=SM(i,1.1);let h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=4e3;let d=i.createGain();d.gain.value=1,d.connect(u),u.connect(h),h.connect(l);let f=i.createDelay(1.5),p=i.createDelay(1.5),x=.75*60/e;f.delayTime.value=x,p.delayTime.value=x*.666;let g=i.createGain(),m=i.createGain();g.gain.value=.3,m.gain.value=.26;let y=i.createBiquadFilter();y.type="lowpass",y.frequency.value=2e3;let _=i.createGain();_.gain.value=.24;let v=i.createGain();v.gain.value=1,v.connect(f),v.connect(p),f.connect(g),g.connect(y),y.connect(p),p.connect(m),m.connect(f),f.connect(_),p.connect(_),_.connect(l);let w=()=>{let j=i.createGain();return j.gain.value=0,j.connect(c),j},M=w(),b=w(),S=w(),C=w(),R=w(),I=w(),N=w(),O=i.createBiquadFilter();O.type="lowpass",O.frequency.value=2300,O.Q.value=.5;let D=i.createGain();D.gain.value=1;let G=i.createGain();G.gain.value=.36,D.connect(O),O.connect(M),O.connect(G),G.connect(d);let J=i.createGain();J.gain.value=.48,b.connect(J),J.connect(d);let A=i.createGain();A.gain.value=.16,C.connect(A),A.connect(d);let W=i.createGain();W.gain.value=.22,I.connect(W),W.connect(d);let k=i.createGain();k.gain.value=.34,N.connect(k),k.connect(d);let q=i.createGain();return q.gain.value=.32,N.connect(q),q.connect(v),{ctx:i,noiseBuf:t,master:c,duckGain:l,muffle:o,reverbSend:d,delaySend:v,delayL:f,delayR:p,chordsIn:D,layers:{chords:M,pad:b,bass:S,drums:C,perc:R,stab:I,lead:N},prevLeadFreq:0}}function Dd(i,t,e,n){let s=i.ctx,r=i.chordsIn;e.forEach((a,o)=>{let l=t+o*.016,c=da(a),u=s.createOscillator();u.type="sine",u.frequency.setValueAtTime(c,l);let h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(c*3,l);let d=s.createGain();d.gain.setValueAtTime(c*1.35,l),d.gain.exponentialRampToValueAtTime(c*.04,l+.14),h.connect(d),d.connect(u.frequency);let f=s.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.105/Math.sqrt(e.length),l+.014),f.gain.exponentialRampToValueAtTime(.032/Math.sqrt(e.length),l+n*.45),f.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(f),f.connect(r),u.start(l),h.start(l),u.stop(l+n+.04),h.stop(l+n+.04)})}function $g(i,t,e,n,s=1){let r=i.ctx,a=r.createBiquadFilter();a.type="lowpass",a.Q.value=.7,a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(980*s,t+n*.35),a.frequency.exponentialRampToValueAtTime(520,t+n),a.connect(i.layers.pad),e.slice(0,4).forEach((o,l)=>{let c=da(o),u=r.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(c,t),u.detune.value=l%2===0?-7:7;let h=r.createOscillator();h.type="triangle",h.frequency.setValueAtTime(c*.5,t);let d=r.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(.038,t+Math.min(.45,n*.25)),d.gain.exponentialRampToValueAtTime(.026,t+n*.75),d.gain.exponentialRampToValueAtTime(1e-4,t+n);let f=r.createGain();f.gain.value=.45,u.connect(d),h.connect(f),f.connect(d),d.connect(a),u.start(t),h.start(t),u.stop(t+n+.06),h.stop(t+n+.06)})}function TM(i,t,e){let n=i.ctx,s=n.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(1650,t),s.frequency.exponentialRampToValueAtTime(520,t+.085);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.09,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.11),s.connect(r),r.connect(i.layers.stab),e.slice(1,4).forEach(a=>{let o=n.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(da(a+12),t),o.connect(s),o.start(t),o.stop(t+.13)})}function Nd(i,t,e,n,s=!1){let r=i.ctx,a=da(e),o=r.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(a,t);let l=r.createOscillator();l.type="sine",l.frequency.setValueAtTime(a,t);let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=s?1.2:2.5,c.frequency.setValueAtTime(130,t),c.frequency.exponentialRampToValueAtTime(s?380:880,t+.025),c.frequency.exponentialRampToValueAtTime(190,t+Math.min(n,.28));let u=r.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(s?.22:.28,t+.01),u.gain.exponentialRampToValueAtTime(.16,t+n*.5),u.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(c),c.connect(u),l.connect(u),u.connect(i.layers.bass),o.start(t),l.start(t),o.stop(t+n+.03),l.stop(t+n+.03)}function EM(i,t,e,n){let s=i.ctx,r=da(e),a=i.prevLeadFreq||r;i.prevLeadFreq=r;let o=s.createOscillator();o.type="triangle";let l=s.createOscillator();l.type="sine",o.frequency.setValueAtTime(a,t),o.frequency.exponentialRampToValueAtTime(r,t+.075),l.frequency.setValueAtTime(a,t),l.frequency.exponentialRampToValueAtTime(r,t+.075);let c=s.createOscillator();c.frequency.value=5.2;let u=s.createGain();u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(2.6,t+.16),c.connect(u),u.connect(o.frequency),u.connect(l.frequency);let h=s.createGain();h.gain.value=.65;let d=s.createBiquadFilter();d.type="lowpass",d.frequency.value=1950;let f=s.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.15,t+.035),f.gain.exponentialRampToValueAtTime(.1,t+n*.65),f.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(d),l.connect(h),h.connect(d),d.connect(f),f.connect(i.layers.lead),o.start(t),l.start(t),c.start(t),o.stop(t+n+.05),l.stop(t+n+.05),c.stop(t+n+.05)}function kd(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(125,t),s.frequency.exponentialRampToValueAtTime(44,t+.07);let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.45*e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.28),s.connect(r),r.connect(i.layers.drums),s.start(t),s.stop(t+.3)}function Yg(i,t,e=1){let n=i.ctx,s=i.layers.drums,r=n.createOscillator();r.type="triangle",r.frequency.setValueAtTime(195,t),r.frequency.exponentialRampToValueAtTime(110,t+.07);let a=n.createGain();a.gain.setValueAtTime(.18*e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(a),a.connect(s),r.start(t),r.stop(t+.13);let o=n.createBufferSource();o.buffer=i.noiseBuf;let l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1850,l.Q.value=.85;let c=n.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.24*e,t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+.14),o.connect(l),l.connect(c),c.connect(s),o.start(t,Math.random()*.4,.16)}function Zg(i,t,e=!1,n=1){let s=i.ctx,r=s.createBufferSource();r.buffer=i.noiseBuf;let a=s.createBiquadFilter();a.type="highpass",a.frequency.value=7800;let o=e?.18:.042,l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime((e?.075:.058)*n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+o),r.connect(a),a.connect(l),l.connect(i.layers.perc),r.start(t,Math.random()*.5,o+.02)}function Kg(i,t,e=1){let n=i.ctx,s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(840,t),s.frequency.exponentialRampToValueAtTime(410,t+.025);let r=n.createGain();r.gain.setValueAtTime(.1*e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.045);let a=n.createGain();a.gain.value=.22,s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),s.start(t),s.stop(t+.06)}function Jg(i,t,e,n=.85){let s=i.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*1.35,t),r.frequency.exponentialRampToValueAtTime(e,t+.12);let a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.28*n,t+.005),a.gain.exponentialRampToValueAtTime(1e-4,t+.2),r.connect(a),a.connect(i.layers.drums),r.start(t),r.stop(t+.22)}function jg(i,t){let e=i.ctx,n=e.createBufferSource();n.buffer=i.noiseBuf;let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=5200;let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.11,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.95);let a=e.createGain();a.gain.value=.45,n.connect(s),s.connect(r),r.connect(i.layers.perc),r.connect(a),a.connect(i.reverbSend),n.start(t,Math.random()*.2,1)}function Qg(i,t,e){let n=i.ctx,s=n.createBufferSource();s.buffer=i.noiseBuf;let r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(350,t),r.frequency.exponentialRampToValueAtTime(3600,t+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.08,t+e*.9),a.gain.exponentialRampToValueAtTime(1e-4,t+e+.04),s.connect(r),r.connect(a),a.connect(i.layers.perc),s.start(t,Math.random()*.2,e+.08)}function AM(i,t,e,n){let s=i.ctx,r=da(e),a=s.createOscillator();a.type="triangle",a.frequency.setValueAtTime(r,t);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(850,t+n);let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.1,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o),o.connect(l),l.connect(i.layers.lead),a.start(t),a.stop(t+n+.03)}function i1(i,t,e,n,s,r,a=0){let o=v=>r[v]>=.02||i.layers[v].gain.value>=.02,l=n>>4&15,c=l&7,u=n&15,h=t1(l),d=60/e.bpm/4,f=h==="climax"||r.lead>=.6,p=h==="groove"||f||r.drums>=.5||a>=25,x=l===7||l===15;if(t==="matrix"){u===0&&o("pad")&&$g(i,s,e.chords[c],d*16.5,f?1.15:.8);let v=e.bass[c][u];v&&o("bass")&&(h!=="breathe"||u%4===0)&&Nd(i,s,v,d*.85,h==="intro");let w=e.arp[c][u];w&&o("lead")&&p&&(u%2===0||u===7||u===15)&&AM(i,s,w,d*1.4),o("drums")&&h!=="breathe"&&(x&&u>=8?u%2===0&&Jg(i,s,150-(u-8)*9,.85):((u===0||u===6||u===8||u===14)&&kd(i,s,u===0?1:.8),(u===4||u===12)&&Yg(i,s,.9))),x&&u===8&&o("perc")&&Qg(i,s,d*8),l===8&&u===0&&o("perc")&&jg(i,s),u%2===0&&o("perc")&&Zg(i,s,u===10,u%4===0?.9:.55);return}let g=u%2===1?e.swing:0,m=s+g;u===0&&o("pad")&&$g(i,m,e.chords[c],d*16.5,f?1.15:.82),o("chords")&&(u===0?Dd(i,m,e.chords[c],d*6.2):u===6&&h!=="breathe"?Dd(i,m,e.chords[c],d*5.6):u===12&&(p||h==="intro")&&Dd(i,m,e.chords[c],d*3.8)),o("stab")&&p&&h!=="breathe"&&!x&&(u===6||u===14)&&TM(i,m,e.chords[c]);let y=e.bass[c][u];y&&o("bass")&&(h==="intro"||h==="breathe"?(u===0||u===10)&&Nd(i,m,y,d*4.5,!0):Nd(i,m,y,d*(u===0||u===6?2.2:1.4),!1));let _=e.lead[c][u];_&&o("lead")&&f&&h!=="breathe"&&EM(i,m,_,d*(u===0||u===8?3.2:1.9)),o("drums")&&h!=="breathe"&&(x&&u>=8?(u===8||u===10||u===12||u===14||u===15)&&Jg(i,m,155-(u-8)*10,.85):p?((u===0||u===3||u===10)&&kd(i,m,u===0?1:.78),(u===4||u===12)&&Yg(i,m,.92)):(u===0||u===10)&&kd(i,m,.65)),o("perc")&&(l===8&&u===0&&jg(i,m),x&&u===8&&Qg(i,m,d*8),u===4||u===12?Kg(i,m,p?.75:.55):(u===7||u===15)&&p&&Kg(i,m,.42),u%2===0&&h!=="breathe"&&Zg(i,m,u===14&&f,u%4===0?.9:.52))}var Pe=null,$o=null,En="solstice",ps="hideout",ei=0,Fd=0,fs=0,Zi=0,Ud=.6,Kh=!1,Od=!1;function jh(i,t){let e=45/t.bpm;i.delayL.delayTime.value=e,i.delayR.delayTime.value=e*.666}function Bd(i,t,e=!1){let n=ua[t]||ua.calm,s=i.ctx.currentTime;for(let r of Object.keys(i.layers)){let a=i.layers[r].gain;e?a.setValueAtTime(n[r],s):a.setTargetAtTime(n[r],s,.65)}}function zd(i){let t=i.ctx.currentTime;i.muffle.frequency.setTargetAtTime(Kh?680:18e3,t,.08),i.master.gain.setTargetAtTime(.27*Ud*(Kh?.62:1),t,.08)}function RM(){let i=Fg();return i?((!Pe||Pe.ctx!==i)&&(Pe=n1(i,Ug()||e1(i),Gs(En,ei).bpm,Ud),Bd(Pe,ps,!0),zd(Pe)),Pe):null}function CM(){if(!Pe||Pe.ctx.state!=="running")return;let i=Pe.ctx.currentTime;fs<i-.05&&(fs=i+.05);let t=ua[ps]||ua.calm;for(;fs<i+.32;){let e=Gs(En,ei),n=60/e.bpm/4;i1(Pe,En,e,Zi,fs,t,Fd),fs+=n,Zi=Zi+1&255,Zi===0&&(ei=(ei+1)%Jh(En).length,Pe.prevLeadFreq=0,jh(Pe,Gs(En,ei)))}}function s1(i=.45,t=.08,e=.38){if(!Pe||Pe.ctx.state!=="running")return;let n=Pe.ctx.currentTime,s=Pe.duckGain.gain;s.cancelScheduledValues(n),s.setTargetAtTime(i,n,.015),s.setTargetAtTime(1,n+t,e*.35)}function Hd(i){Fd=i||0}function Yo(i=En,t=ps){let e=i!==En;En=i,ps=t,Od=!0,Fd=0,e&&(ei=0,Zi=0),kg(s1);let n=RM();n&&(jh(n,Gs(En,ei)),Bd(n,ps,!1),$o?e&&(n.prevLeadFreq=0,fs=n.ctx.currentTime+.05):(fs=n.ctx.currentTime+.05,Zi=0,$o=setInterval(CM,50)))}function Gd(i){i!==En&&(En=i,ei=0,Zi=0,Pe&&(jh(Pe,Gs(En,ei)),Pe.prevLeadFreq=0,fs=Pe.ctx.currentTime+.05))}function PM(){ei=(ei+1)%Jh(En).length,Zi=0,Pe&&(jh(Pe,Gs(En,ei)),Pe.prevLeadFreq=0,fs=Pe.ctx.currentTime+.05)}function IM(){return{theme:En,state:ps,trackIdx:ei,track:Gs(En,ei).name,total:Jh(En).length,bar:Zi>>4&15,section:t1(Zi>>4&15)}}function fa(i){i!==ps&&(ps=i,Pe&&Bd(Pe,i,!1))}function ms(i){!!i!==Kh&&(Kh=!!i,Pe&&zd(Pe))}function Qh(i){Ud=i,Pe&&zd(Pe)}function LM(){Od=!1,$o&&(clearInterval($o),$o=null),Pe&&Pe.master.gain.setTargetAtTime(1e-4,Pe.ctx.currentTime,.15)}function Vd(){Od&&Yo(En,ps)}async function DM(i="solstice",t=["combat"],e=8,n=0,s=4){let r=Gs(i,n),a=60/r.bpm/4,l=t.length*e*16*a+.8,c=44100,u=new OfflineAudioContext(2,Math.ceil(l*c),c),h=n1(u,e1(u),r.bpm,.85),d=(s&15)*16,f=.05;for(let p=0;p<t.length;p++){let x=ua[t[p]]||ua.combat;for(let g of Object.keys(h.layers))p===0?h.layers[g].gain.setValueAtTime(x[g],0):h.layers[g].gain.setTargetAtTime(x[g],f,.45);for(let g=0;g<e;g++)for(let m=0;m<16;m++)i1(h,i,r,d&255,f,x,30),f+=a,d++}return u.startRendering()}var r1=1.62,NM=1.08,kM=.34,e0=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=Ds[e]||Ds.solstice;this.seed=Math.random()*1e9|0,this.map=uh(this.seed,e),this.objs=Ph(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(Vo(t.settings).lights),this.camera=new nn(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new Oh(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new Xo(this.scene,360,!1),this.glow=new Xo(this.scene,220,!0),this.decals=new Hh(this.scene),this.shells=new Gh(this.scene,this.map,(l,c)=>{let u=this.rel(c.x,c.z);Og(l,u.dist,u.pan)}),this.mLight=new rs(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:r1},this.timeLeft=Mm,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.firstSlot(),this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.combatHoldT=0,this.musicState="calm",this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:bo[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),a=n.enemies||11;for(let l=0;l<a&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],u=Ro(this.map,(c.x+.5)*2,(c.y+.5)*2),h=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";u&&(u.type==="vault"||u.type==="security"||u.type==="suite"||u.type==="dome"||u.type==="server")&&Math.random()<.72&&(h="elite"),this.enemies.push(new qh(this,h,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let o=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${o}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=Ih(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=this.objs.hemiBase*(1+Math.max(0,6-t)*.04),this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return Rt[t.key].name}grids(){return Fi(this.lo)}firstSlot(){return["primary","primary2","sidearm"].find(t=>this.lo[t])||"sidearm"}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:ks(t),slot:this.active}:null}reserve(){let t=this.curWeapon();if(!t)return 0;let e=t.item.ammoNext||Vu(this.grids(),t.item);return e?wo(this.grids(),e):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=ls(e);return t}zoneName(){let t=Ro(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let a=Math.hypot(r.x-t,r.z-e);a>=n||(Ao(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&a<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?Rt[t.item.key].weapon:null,t?t.item.mods:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&ha("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.firstSlot()),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),Cd())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let a=this.recAcc*Math.min(1,t*ym);this.recAcc-=a,n.pitch-=a}for(let a of this.enemies)a.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t),Hd(this.elapsed),this.combatHoldT>0&&(this.combatHoldT=Math.max(0,this.combatHoldT-t));let r="calm";this.extractT>0?r="extract":this.elapsed-this.lastShot<4.5||this.combatHoldT>0||this.enemies.some(a=>!a.dead&&a.state==="engage")?r="combat":this.enemies.some(a=>!a.dead&&(a.state==="investigate"||a.aware>.2))&&(r="alert"),r!==this.musicState&&(this.musicState=r,fa(r))}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=we.dx*n,e.pitch-=we.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),we.dy>0&&(this.recAcc=Math.max(0,this.recAcc-we.dy*n)),this.mdx=we.dx,this.mdy=we.dy,(Bn.has("KeyC")||Bn.has("ControlLeft"))&&(e.crouch=!e.crouch),Bn.has("Digit1")&&this.switchTo("primary"),Bn.has("Digit2")&&this.switchTo("primary2"),Bn.has("Digit3")&&this.switchTo("sidearm"),Bn.has("KeyR")&&this.startReload(),Bn.has("KeyT")&&this.cycleAmmo(),Bn.has("Digit4")&&this.startHeal();let s=0,r=0;ci.has("KeyW")&&(r-=1),ci.has("KeyS")&&(r+=1),ci.has("KeyA")&&(s-=1),ci.has("KeyD")&&(s+=1);let a=Math.hypot(s,r);e.moving=a>0;let l=(ci.has("ShiftLeft")||ci.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),a){s/=a,r/=a;let h=Math.sin(e.yaw),d=Math.cos(e.yaw),f=s*d+r*h,p=-s*h+r*d;qo(this.map,e,f*c*t,p*c*t,kM);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(Pd(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?NM:r1)-e.eye)*Math.min(1,t*10),this.ads=we.right&&!e.sprinting&&this.reloadT<=0;let u=this.curWeapon();u&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(u.W.auto?we.down:we.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),u.item.mag>0?this.fire(u):we.pressed&&(Cd(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Bn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}cycleAmmo(){let t=this.curWeapon();if(!t||this.reloadT>0)return;let e=oh(t.W.caliber).filter(a=>wo(this.grids(),a)>0),n=t.item.ammoNext||t.item.ammo,s=e.filter(a=>a!==n);if(!s.length){this.hud.banner("<b>\u6CA1\u6709\u5176\u4ED6\u5F39\u79CD</b>","warn",1.2);return}let r=e[(e.indexOf(n)+1)%e.length]||s[0];t.item.ammoNext=r===t.item.ammo?null:r,this.hud.banner(`<span>\u5207\u6362\u5F39\u79CD</span><b>${Rt[r].name}</b>`,"",1.2),this.startReload(!0)}startReload(t=!1){let e=this.curWeapon();if(!(!e||this.reloadT>0)&&!(e.item.mag>=e.W.mag&&!(t&&e.item.ammoNext))){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=e.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?e.W.reloadEmpty:e.W.reload,this.relPrev=0,Gg()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,a)=>{n<r&&e>=r&&ha(a)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=this.grids(),n=t.item.ammoNext||Vu(e,t.item);if(t.item.ammoNext=null,!n)return;if(n!==t.item.ammo){if(t.item.mag>0){let r=Ye(t.item.ammo);r.qty=t.item.mag,e.some(a=>he(a,r))||this.dropItem(r)}t.item.mag=0,t.item.ammo=n}let s=Tm(e,n,t.W.mag-t.item.mag);t.item.mag+=s,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,Ad(n.sound,0,n.noise<.7?16:0),this.noise(e.x,e.z,30*n.noise,n.noise>=.7),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=xm,a=r.v.length,o=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<a?r.v[s]:r.v[a-1])*(.93+Math.random()*.14),l=s<a?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=o,e.yaw-=o*l,this.recAcc+=o*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let u=new L;c.getWorldPosition(u);let h=this.spreadNow(),d=null;for(let f=0;f<n.pellets;f++){let p=new L((Math.random()-.5)*2*h,(Math.random()-.5)*2*h,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(u,p,n.range*1.6);if(x.enemy){let g=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),m=x.enemy.damage(n.dmg*g*(.92+Math.random()*.16),x.head,e.x,e.z,n.pen);this.dmgDealt+=m.dmg,this.hits++,(f===0||Math.random()<.3)&&(Vg(x.head),Rd("flesh")),this.blood(x.point,p,x.head),x.enemy.stagger=x.head?_o.head:_o.body,m.killed?(d="kill",this.onKill(x.enemy,x.head,t)):d!=="kill"&&(d=x.head?"head":"body")}else this.impactFx(x.point,x.normal,f===0||Math.random()<.35);f===0&&this.tracer(u.clone().add(new L(0,-.06,0)),x.point,16767392)}d&&this.hud.hitmark(d)}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);r>1e-4&&(s=Math.min(s,$u(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0?s=Math.min(s,t.y/-e.y):e.y>0&&(s=Math.min(s,(3.4-t.y)/e.y));let a=null,o=!1;for(let u of this.enemies){if(u.dead)continue;let h=.3*u.m.ck,d=Md(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.3,0,u.z-.3,u.x+.3,1.58-h,u.z+.3),f=Md(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.17,1.58-h,u.z-.17,u.x+.17,1.98-h,u.z+.17);f>=0&&f<s&&(s=f,a=u,o=!0),d>=0&&d<s&&(s=d,a=u,o=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new L(0,1,0);else if(l.y>3.4-.02)c=new L(0,-1,0);else{let u=l.x/2-Math.round(l.x/2),h=l.z/2-Math.round(l.z/2);c=Math.abs(u)<Math.abs(h)?new L(-Math.sign(e.x),0,0):new L(0,0,-Math.sign(e.z))}return{t:s,enemy:a,head:o,point:l,normal:c}}onKill(t,e,n){zg(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${Rt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;Ad(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let a=new L(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),o=new L(s.x,s.eye-.3,s.z);if(e||(o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.4)*1.2,o.z+=(Math.random()-.5)*2.4),this.tracer(a,o,16746581),this.flashAt(a,.5),!e&&n>4&&Math.random()<.55&&Bg(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let l=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),c=Math.random()<vi.headChance;c&&(l*=1.8),l=hh(c?this.lo.helmet:this.lo.armor,l,t.T.pen||1),s.hp-=l,Wg(),this.cancelHeal(),this.combatHoldT=5,this.shake=Math.min(1.2,this.shake+l/30),l>28&&Hg(Math.min(1,l/50)),this.hud.damageFrom(t.x,t.z,l),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&Pd(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let o=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-o+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&Ao(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let a of this.interactables()){let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>2.5)continue;let u=Math.abs((Math.atan2(o,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(u>.95&&c>1.2)continue;let h=c+u*1.5;h<s&&(s=h,n=a.c)}if(this.focus=n,n&&!e.dead){let a=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${a} <b>${n.name}</b>`),t&&Bn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Bn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=Pm(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,Xg(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(a=>a.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:bo[e.kind].search)*(.55+Rt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,qg(Rt[n.item.key].rarity),Rt[n.item.key].rarity>=3&&this.hud.banner(`<span>${os[Rt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${os[Rt[n.item.key].rarity].color}">${Rt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:ki(8,6),opened:!0};let s=new Kt(new hn(.5,.2,.4),new to({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return he(n.grid,t)||(n.grid.w+=2,he(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=Rt[s.item.key];if(r.type!=="med")continue;let a=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||a>e.s)&&(e={s:a,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=Rt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${Rt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=Rt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),hi(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),Id(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let a=Math.ceil(s-this.extractT);a!==r&&Id(a<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let a=new Kt(new hn(.018,.018,Math.min(r,6)),new ke({color:n,transparent:!0,opacity:.9,blending:oi,depthWrite:!1}));a.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),a.lookAt(e),a.position.copy(t.clone().lerp(e,.55)),this.scene.add(a),this.effects.push({m:a,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new L),r=new L(0,0,-1).applyQuaternion(n),a=new L(1,0,0).applyQuaternion(n),o=new L(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,u=s.clone().addScaledVector(r,c).addScaledVector(a,.1*l).addScaledVector(o,-.07-.04*l);this.flashAt(u,1);let h=t.pellets>1?6:3;for(let f=0;f<h;f++)this.puffs.emit(u,r.clone().multiplyScalar(.4+Math.random()*.9).add(new L((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let d=()=>{let f=s.clone().addScaledVector(r,.3).addScaledVector(a,.08+.05*l).addScaledVector(o,-.06),p=a.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(o,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,f,p)};t.caliber==="12g"?(this.later(.12,()=>ha("pumpBack")),this.later(.2,d),this.later(.33,()=>ha("pumpFwd"))):d()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new L(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);Rd("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new L(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){tg(t);for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,u=this.elapsed*38;n.rotation.x+=Math.sin(u)*c,n.rotation.y+=Math.sin(u*1.3+1)*c,n.rotation.z=Math.sin(u*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),a=r?r.W.zoom:1,o=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(a-1)*o);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.objs.refl.dispose(),this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var FM=new Ii(-1,1,1,-1,0,1),Wd=class extends qe{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},UM=new Wd,n0=class{constructor(t){this._mesh=new Kt(UM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,FM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var pa={bloom:.48,threshold:.78,warm:.55,vignette:.38},OM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xd=`
vec3 safeRGB(vec3 x) {
  return vec3(
    (x.r >= 0.0 && x.r <= 65000.0) ? min(x.r, 16.0) : 0.0,
    (x.g >= 0.0 && x.g <= 65000.0) ? min(x.g, 16.0) : 0.0,
    (x.b >= 0.0 && x.b <= 65000.0) ? min(x.b, 16.0) : 0.0
  );
}`,BM=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
${Xd}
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
}`,zM=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
${Xd}
void main() {
  vec3 c = safeRGB(texture2D(tSrc, vUv).rgb) * 0.227027;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 1.384615).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 1.384615).rgb)) * 0.316216;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 3.230769).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 3.230769).rgb)) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,HM=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${Xd}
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
}`,GM=`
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
}`,VM=`
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`,Zo=(i,t)=>new dn({vertexShader:OM,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),i0=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),a=Math.max(1,s*.25|0);this.sceneRT=new Ke(n,s,{type:an,samples:0}),this.sceneRT.depthTexture=new Pi(n,s),this.aoRT=new Ke(Math.max(1,n>>1),Math.max(1,s>>1),{depthBuffer:!1}),this.aoOn=!1,this.aoMat=Zo(GM,{tDepth:{value:this.sceneRT.depthTexture},uPInv:{value:new jt},uRes:{value:new ut(n,s)},uRad:{value:.55},uPx:{value:1}}),this.aoMul=Zo(VM,{tAO:{value:this.aoRT.texture},uT:{value:new ut(1/n,1/s)},uStr:{value:.85}}),Object.assign(this.aoMul,{blending:fc,blendSrc:pc,blendDst:mc}),this.bloomA=new Ke(r,a,{type:an,depthBuffer:!1}),this.bloomB=new Ke(r,a,{type:an,depthBuffer:!1}),this.brightMat=Zo(BM,{tSrc:{value:null},uTexel:{value:new ut(1/n,1/s)},uThresh:{value:pa.threshold}}),this.blurMat=Zo(zM,{tSrc:{value:null},uDir:{value:new ut}}),this.finalMat=Zo(HM,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:pa.bloom},uWarm:{value:pa.warm},uVig:{value:pa.vignette},uSh:{value:new L(.92,.98,1.06)},uBlack:{value:.01},uLift:{value:new L},uHi:{value:new L(1.08,1,.86)}}),this.quad=new n0(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),e.uBlack.value=0,e.uLift.value.set(.006,.0095,.0105),this.brightMat.uniforms.uThresh.value=.74):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),e.uBlack.value=.01,e.uLift.value.set(0,0,0),this.brightMat.uniforms.uThresh.value=pa.threshold)}setQuality(t){let e=t.ssao?0:t.samples;this.sceneRT.samples!==e&&(this.sceneRT.samples=e,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.aoOn=!!t.ssao,this.finalMat.uniforms.uBloom.value=t.bloom?pa.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),a=Math.max(1,s*.25|0),o=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.aoRT.setSize(Math.max(1,s>>1),Math.max(1,r>>1)),this.aoMat.uniforms.uRes.value.set(s,r),this.aoMul.uniforms.uT.value.set(1/s,1/r),this.bloomA.setSize(a,o),this.bloomB.setSize(a,o),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(t.objs.refl.render(n,t.scene,t.camera),n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),this.aoOn){let s=t.camera,r=this.aoMat.uniforms;r.uPInv.value.copy(s.projectionMatrixInverse),r.uPx.value=s.projectionMatrix.elements[5]*.5*this.sceneRT.height,this.quad.material=this.aoMat,n.setRenderTarget(this.aoRT),this.quad.render(n),this.quad.material=this.aoMul,n.setRenderTarget(this.sceneRT);let a=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=a}if(t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var $d=document.getElementById("c"),Xn=new sh({canvas:$d,antialias:!0,powerPreference:"high-performance"});Xn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));Xn.toneMapping=oo;Xn.toneMappingExposure=1.05;Xn.outputColorSpace=en;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=dc;Xn.shadowMap.autoUpdate=!1;pg(Xn);var ga=new i0(Xn),l1="gh-extract-settings",wi={sens:1,vol:.6};try{Object.assign(wi,JSON.parse(localStorage.getItem(l1)||"{}"))}catch{}var Dt={renderer:Xn,post:ga,settings:wi,profile:Dm(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){jo(),Dt.raid&&Dt.raid.setLights(Vo(wi).lights)},saveSettings(){Ed(wi.vol),Qh(wi.vol);try{localStorage.setItem(l1,JSON.stringify(wi))}catch{}}};Ed(wi.vol);Qh(wi.vol);Dt.hud=new Fh(document.getElementById("hud"));Dt.screens=new Uh(Dt);mm($d);function c1(){let i=uh(20261213),t=Ph(i,Xn);Ih(t.scene,t.anchors,6).update(92/2,92/2);let e=new nn(55,innerWidth/innerHeight,.1,200);Dt.menu={scene:t.scene,cam:e,map:i,t:0,refl:t.refl},jo()}function jo(){let i=Vo(wi);Xn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),ga.setQuality(i),Xn.setSize(innerWidth,innerHeight,!1),ga.setSize(innerWidth,innerHeight);let t=Xn.getPixelRatio();for(let e of[Dt.raid?.objs.refl,Dt.menu?.refl])e&&e.setSize(innerWidth*t,innerHeight*t,i.refl??.5);for(let e of[Dt.raid?.camera,Dt.raid?.vmCam,Dt.menu?.cam])e&&(e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix())}addEventListener("resize",jo);var ma=document.getElementById("loading");Dt.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Dt.menu||c1(),Dt.screens.tab=Dt.screens.tab||"stash",Dt.screens.show("hideout"),Gd(Dt.selectedMap||"solstice"),fa("hideout"),ms(!1)};Dt.startRaid=()=>{Td(),Yo(Dt.selectedMap,"calm"),ms(!1),Ui(Dt.profile),Dt.screens.hide(),ma.classList.remove("hidden"),ma.style.opacity=1,document.getElementById("ltxt").textContent=Dt.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{ga.setTheme(Dt.selectedMap),Dt.raid=new e0(Dt,Dt.selectedMap),jo(),ma.style.opacity=0,setTimeout(()=>ma.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Dt.screens.mode=null,zu(),Jo=0},60)};Dt.openLoot=i=>{!Dt.raid||Dt.raid.ended||(Dt.raid.loot=i,Dt.screens.show("loot",i),ms(!0),Hu())};Dt.closeLoot=()=>{Dt.raid&&(Dt.raid.closeLoot(),Dt.screens.hide(),ms(!1),Yd())};Dt.refreshLoot=()=>{Dt.screens.mode==="loot"&&Dt.screens.refresh()};Dt.lootProgress=i=>{Dt.screens.mode==="loot"&&Dt.screens.lootProgress(i)};Dt.resume=()=>{Dt.screens.hide(),ms(!1),Yd()};var Mr=document.createElement("div");Mr.id="click-hint";Mr.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";Mr.className="hidden";document.body.appendChild(Mr);var Qo=!1;function Yd(){Jo=-.6,zu().then(i=>{!i&&Dt.raid&&!Dt.screens.mode&&(Qo=!0,Mr.classList.remove("hidden"))})}$d.addEventListener("mousedown",()=>{Qo&&Dt.raid&&!Dt.screens.mode&&Yd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(Qo=!1,Mr.classList.add("hidden"))});Dt.endRaid=i=>{Qo=!1,Mr.classList.add("hidden");let t=Dt.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[...Fi(e),e.secure];i.items=[];for(let r of s)for(let a of r.items)a.item.key&&!a.item.hidden&&i.items.push(a.item.key);if(i.items.sort((r,a)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,wn(e.backpack),e.secure].filter(Boolean))for(let a of[...r.items])Rt[a.item.key].type==="loot"&&(delete a.item.hidden,he(t.stash,a.item)&&(hi(r,a.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=sa.map(a=>e[a]).filter(Boolean).reduce((a,o)=>a+_i(o),0)+Fi(e).reduce((a,o)=>a+ls(o),0),i.saved=ls(e.secure),i.items=e.secure.items.map(a=>a.item.key);let r=e.secure;t.loadout=Xu(),t.loadout.secure=r}for(let r of[...Fi(t.loadout),t.loadout.secure])for(let a of r.items)delete a.item.hidden;Ui(t),Hu(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Dt.screens.show("result",i),fa("hideout"),ms(i.result!=="extract"),Dt.raid&&(Dt.raid.dispose(),Dt.raid=null)},i.result==="dead"?1400:300)};pm(i=>{Dt.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Dt.closeLoot())});var s0=performance.now(),Jo=0,a1=!1,Zd=document.createElement("div");Zd.id="fps";document.body.appendChild(Zd);var qd=0,r0=0,a0=0;function h1(i){requestAnimationFrame(h1);let t=Math.min(.05,(i-s0)/1e3);qd++,r0+=i-s0,a0=Math.max(a0,i-s0),s0=i,r0>500&&(Zd.textContent=wi.fps?`${Math.round(qd*1e3/r0)} FPS \xB7 \u6700\u6162 ${a0.toFixed(0)} ms`:"",qd=r0=a0=0);let e=Dt.raid;if(e&&!e.ended){let n=Dt.screens.mode;!we.locked&&!n&&!Qo?(Jo+=t,Jo>.3&&Dt.screens.show("pause")):we.locked&&(Jo=0);let s=Dt.screens.mode==="pause"||!we.locked&&!Dt.screens.mode,r=s||Dt.screens.mode==="loot";r!==a1&&(a1=r,ms(r)),s||e.update(t,we.locked&&!Dt.screens.mode),ga.render(e,wi.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),ga.render(e,wi.post!==!1);else if(Dt.menu){let n=Dt.menu;n.t+=t*.04;let s=92/2,r=92/2,a=92*.18;n.cam.position.set(s+Math.cos(n.t)*a,2.2,r+Math.sin(n.t)*a),n.cam.lookAt(s+Math.cos(n.t+1.2)*a*1.6,1.6,r+Math.sin(n.t+1.2)*a*1.6),n.cam.updateMatrixWorld(),n.refl.render(Xn,n.scene,n.cam),Xn.render(n.scene,n.cam)}gm()}var o1=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=o1[Math.floor(Math.random()*o1.length)];var Ko=0,WM=document.querySelector("#lbar b"),XM=document.getElementById("lpct"),qM=setInterval(()=>{Ko=Math.min(100,Ko+9+Math.random()*14),WM.style.transform=`scaleX(${Ko/100})`,XM.textContent=Math.round(Ko)+"%",Ko>=100&&(clearInterval(qM),$M())},70);function $M(){jo(),c1(),ma.style.opacity=0,setTimeout(()=>ma.classList.add("hidden"),350),Dt.toHideout(),addEventListener("pointerdown",()=>{Td(),Vd(),Yo(Dt.selectedMap||"solstice","hideout")},{once:!0})}requestAnimationFrame(h1);window.__app=Dt;Dt.input={mouse:we,keys:ci,pressed:Bn};Dt.music=t0;})();
