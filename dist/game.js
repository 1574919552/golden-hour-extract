(()=>{var vf=0,Wh=1,_f=2;var La=1,Tl=2,Pr=3,xs=0,an=1,vn=2,Ws=0,ys=1,_i=2,Xh=3,qh=4,bf=5;var Xs=100,Mf=101,Sf=102,wf=103,Ef=104,Tf=200,Af=201,Rf=202,Cf=203,$h=204,Yh=205,Pf=206,If=207,Lf=208,Df=209,Nf=210,Uf=211,Ff=212,kf=213,Of=214,Vo=0,Wo=1,Xo=2,xr=3,qo=4,$o=5,Yo=6,Zo=7,Ir=0,Bf=1,zf=2,Pi=0,Zh=1,Jh=2,Kh=3,Da=4,Qh=5,jh=6,tu=7,Ph="attached",Hf="detached",eu=300,qs=301,vs=302,Al=303,Rl=304,us=1e3,Un=1001,Jo=1002,fn=1003,Gf=1004;var Na=1005;var xn=1006,Cl=1007;var li=1008;var Cn=1009,nu=1010,iu=1011,Lr=1012,Pl=1013,bi=1014,ti=1015,_n=1016,Il=1017,Ll=1018,$s=1020,su=35902,ru=35899,au=1021,ou=1022,Wn=1023,Xi=1026,Zi=1027,Dl=1028,Nl=1029,_s=1030,Ul=1031;var Fl=1033,Ua=33776,Fa=33777,ka=33778,Oa=33779,kl=35840,Ol=35841,Bl=35842,zl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37488,Xl=37489,Ba=37490,ql=37491,$l=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,Ql=37813,jl=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,za=36285,dc=36286;var sa=2300,Ko=2301,Ho=2302,Ih=2303,Lh=2400,Dh=2401,Nh=2402;var Vf=3200;var Ha=0,Wf=1,Ji="",qe="srgb",ra="srgb-linear",aa="linear",Ae="srgb";var Go=7680;var Xf=519,qf=512,$f=513,Yf=514,lu=515,Zf=516,Jf=517,cu=518,hu=519,Kf=35044;var uu="300 es",ai=2e3,yr=2001;function hm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=oa("canvas");return i.style.display="block",i}var Nd={},vr=null;function du(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=jf(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=jf(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ea(...i){let t=i.join(" ");t in Nd||(Nd[t]=!0,Wt(...i))}function t0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var e0={[Vo]:Vo,[Xo]:Yo,[qo]:qo,[xr]:$o,[Wo]:Wo,[Yo]:Xo,[Zo]:Zo,[$o]:xr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,Qo=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function dm(i,t){return(i%t+t)%t}function sh(i,t,e){return(1-e)*i+e*t}function n0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fm(i,t){if(t.constructor===Float32Array)return i;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pm(i,t){if(t.constructor===Float32Array)return i;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vu=class vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var ut=vu,yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],m=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(h!==x||l!==m||c!==p||u!==d){let f=l*m+c*p+u*d+h*x;f<0&&(m=-m,p=-p,d=-d,x=-x,f=-f);let g=1-o;if(f<.9995){let y=Math.acos(f),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+m*o,c=c*g+p*o,u=u*g+d*o,h=h*g+x*o}else{l=l*g+m*o,c=c*g+p*o,u=u*g+d*o,h=h*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],m=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+u*h+l*p-c*m,t[e+1]=l*d+u*m+c*h-o*p,t[e+2]=c*d+u*p+o*m-l*h,t[e+3]=u*d-o*h-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),m=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"YXZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"ZXY":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"ZYX":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"YZX":this._x=m*u*h+c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h-m*p*d;break;case"XZY":this._x=m*u*h-c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h+m*p*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=n+o+h;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var D=_u,rh=new D,Ud=new yn,bu=class bu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],m=n[2],p=n[5],d=n[8],x=s[0],f=s[3],g=s[6],y=s[1],_=s[4],b=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*f+o*_+l*M,r[6]=a*g+o*b+l*v,r[1]=c*x+u*y+h*E,r[4]=c*f+u*_+h*M,r[7]=c*g+u*b+h*v,r[2]=m*x+p*y+d*E,r[5]=m*f+p*_+d*M,r[8]=m*g+p*b+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,m=o*l-u*r,p=c*r-a*l,d=e*h+n*m+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=m*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var Jt=bu,ah=new Jt,Fd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ge=mm();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=oa("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var xm=0,lh=new D,Fn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=xn,a=li,o=Wn,l=Cn,c=i.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ys(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=eu;Fn.DEFAULT_ANISOTROPY=1;var Mu=class Mu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],d=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-x)<.01&&Math.abs(d-f)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+x)<.1&&Math.abs(d+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(p+1)/2,E=(g+1)/2,M=(u+m)/4,v=(h+x)/4,S=(d+f)/4;return _>b&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=v/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-d)*(f-d)+(h-x)*(h-x)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(f-d)/y,this.y=(h-x)/y,this.z=(m-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mu.prototype.isVector4=!0;var Pe=Mu,tl=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var El=class El{constructor(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,f)}set(t,e,n,s,r,a,o,l,c,u,h,m,p,d,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=m,g[3]=p,g[7]=d,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let m=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=m-x*c,e[9]=-o*l,e[2]=x-m*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*u,p=l*h,d=c*u,x=c*h;e[0]=m+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-d,e[6]=x+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*u,p=l*h,d=c*u,x=c*h;e[0]=m-x*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*u,e[9]=x-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=d*c-p,e[8]=m*c+x,e[1]=l*h,e[5]=x*c+m,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=x-m*h,e[8]=d*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+d,e[10]=m-x*h}else if(t.order==="XZY"){let m=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+x,e[5]=a*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*u,e[10]=x*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,vm)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),rs.crossVectors(n,Zn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),rs.crossVectors(n,Zn)),rs.normalize(),mo.crossVectors(Zn,rs),s[0]=rs.x,s[4]=mo.x,s[8]=Zn.x,s[1]=rs.y,s[5]=mo.y,s[9]=Zn.y,s[2]=rs.z,s[6]=mo.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],m=n[9],p=n[13],d=n[2],x=n[6],f=n[10],g=n[14],y=n[3],_=n[7],b=n[11],E=n[15],M=s[0],v=s[4],S=s[8],P=s[12],A=s[1],I=s[5],N=s[9],H=s[13],L=s[2],V=s[6],W=s[10],R=s[14],G=s[3],O=s[7],q=s[11],K=s[15];return r[0]=a*M+o*A+l*L+c*G,r[4]=a*v+o*I+l*V+c*O,r[8]=a*S+o*N+l*W+c*q,r[12]=a*P+o*H+l*R+c*K,r[1]=u*M+h*A+m*L+p*G,r[5]=u*v+h*I+m*V+p*O,r[9]=u*S+h*N+m*W+p*q,r[13]=u*P+h*H+m*R+p*K,r[2]=d*M+x*A+f*L+g*G,r[6]=d*v+x*I+f*V+g*O,r[10]=d*S+x*N+f*W+g*q,r[14]=d*P+x*H+f*R+g*K,r[3]=y*M+_*A+b*L+E*G,r[7]=y*v+_*I+b*V+E*O,r[11]=y*S+_*N+b*W+E*q,r[15]=y*P+_*H+b*R+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],p=t[14],d=t[3],x=t[7],f=t[11],g=t[15],y=l*p-c*m,_=o*p-c*h,b=o*m-l*h,E=a*p-c*u,M=a*m-l*u,v=a*h-o*u;return e*(x*y-f*_+g*b)-n*(d*y-f*E+g*M)+s*(d*_-x*E+g*v)-r*(d*b-x*M+f*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],p=t[11],d=t[12],x=t[13],f=t[14],g=t[15],y=e*o-n*a,_=e*l-s*a,b=e*c-r*a,E=n*l-s*o,M=n*c-r*o,v=s*c-r*l,S=u*x-h*d,P=u*f-m*d,A=u*g-p*d,I=h*f-m*x,N=h*g-p*x,H=m*g-p*f,L=y*H-_*N+b*I+E*A-M*P+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(o*H-l*N+c*I)*V,t[1]=(s*N-n*H-r*I)*V,t[2]=(x*v-f*M+g*E)*V,t[3]=(m*M-h*v-p*E)*V,t[4]=(l*A-a*H-c*P)*V,t[5]=(e*H-s*A+r*P)*V,t[6]=(f*b-d*v-g*_)*V,t[7]=(u*v-m*b+p*_)*V,t[8]=(a*N-o*A+c*S)*V,t[9]=(n*A-e*N-r*S)*V,t[10]=(d*M-x*b+g*y)*V,t[11]=(h*b-u*M-p*y)*V,t[12]=(o*P-a*I-l*S)*V,t[13]=(e*I-n*P+s*S)*V,t[14]=(x*_-d*E-f*y)*V,t[15]=(u*E-h*_+m*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,m=r*c,p=r*u,d=r*h,x=a*u,f=a*h,g=o*h,y=l*c,_=l*u,b=l*h,E=n.x,M=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(p+b)*E,s[2]=(d-_)*E,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(m+g))*M,s[6]=(f+y)*M,s[7]=0,s[8]=(d+_)*v,s[9]=(f-y)*v,s[10]=(1-(m+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,h=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===ai)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===yr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),m=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===ai)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===yr)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};El.prototype.isMatrix4=!0;var Qt=El,ir=new D,fi=new Qt,ym=new D(0,0,0),vm=new D(1,1,1),rs=new D,mo=new D,Zn=new D,Od=new Qt,Bd=new yn,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,zd=new D,sr=new yn,Bi=new Qt,go=new D,$r=new D,bm=new D,Mm=new yn,Hd=new D(1,0,0),Gd=new D(0,1,0),Vd=new D(0,0,1),Wd={type:"added"},Sm={type:"removed"},rr={type:"childadded",child:null},ch={type:"childremoved",child:null},He=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Tn,n=new yn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Jt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt($r,go,this.up):Bi.lookAt(go,$r,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Bi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),rr.child=t,this.dispatchEvent(rr),rr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),m=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new D(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},xo={h:0,s:0,l:0};function hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=dm(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=i0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ge.workingToColorSpace(En.copy(this),t),Math.round(ce(En.r*255,0,255))*65536+Math.round(ce(En.g*255,0,255))*256+Math.round(ce(En.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=qe){ge.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(xo);let n=sh(as.h,xo.h,e),s=sh(as.s,xo.s,e),r=sh(as.l,xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new kt;kt.NAMES=i0;var Fs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kn=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new D,zi=new D,uh=new D,Hi=new D,ar=new D,or=new D,Xd=new D,dh=new D,fh=new D,ph=new D,mh=new Pe,gh=new Pe,xh=new Pe,hs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),zi.subVectors(n,e),uh.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(zi),l=pi.dot(uh),c=zi.dot(zi),u=zi.dot(uh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let m=1/h,p=(c*l-o*u)*m,d=(a*u-o*l)*m;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),zi.subVectors(t,e),pi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),dh.subVectors(t,n);let l=ar.dot(dh),c=or.dot(dh);if(l<=0&&c<=0)return e.copy(n);fh.subVectors(t,s);let u=ar.dot(fh),h=or.dot(fh);if(u>=0&&h<=u)return e.copy(s);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ar,a);ph.subVectors(t,r);let p=ar.dot(ph),d=or.dot(ph);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(or,o);let f=u*d-p*h;if(f<=0&&h-u>=0&&p-d>=0)return Xd.subVectors(r,s),o=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(Xd,o);let g=1/(f+x+m);return a=x*g,o=m*g,e.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),vo.subVectors(this.max,Yr),lr.subVectors(t.a,Yr),cr.subVectors(t.b,Yr),hr.subVectors(t.c,Yr),os.subVectors(cr,lr),ls.subVectors(hr,cr),Is.subVectors(lr,hr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Is.z,Is.y,os.z,0,-os.x,ls.z,0,-ls.x,Is.z,0,-Is.x,-os.y,os.x,0,-ls.y,ls.x,0,-Is.y,Is.x,0];return!yh(e,lr,cr,hr,vo)||(e=[1,0,0,0,1,0,0,0,1],!yh(e,lr,cr,hr,vo))?!1:(_o.crossVectors(os,ls),e=[_o.x,_o.y,_o.z],yh(e,lr,cr,hr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,yo=new An,lr=new D,cr=new D,hr=new D,os=new D,ls=new D,Is=new D,Yr=new D,vo=new D,_o=new D,Ls=new D;function yh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),u=n.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rn=new D,bo=new ut,Em=0,Ee=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pm(t,this.array)}};var ha=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tm=new An,Zr=new D,vh=new D,xi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(vh)),this.expandByPoint(Zr.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Am=0,ri=new Qt,_h=new He,ur=new D,Jn=new An,Jr=new An,dn=new D,ze=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hm(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Jn.min,Jr.min),Jn.expandByPoint(dn),dn.addVectors(Jn.max,Jr.max),Jn.expandByPoint(dn)):(Jn.expandByPoint(Jr.min),Jn.expandByPoint(Jr.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),dn.add(ur)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let u=new D,h=new D,m=new D,p=new ut,d=new ut,x=new ut,f=new D,g=new D;function y(P,A,I){c[P]=c[A]=c[I]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,A),m.fromBufferAttribute(n,I),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),h.sub(u),m.sub(u),d.sub(p),x.sub(p);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(m,-d.y).multiplyScalar(N),g.copy(m).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),o[P].add(f),o[A].add(f),o[I].add(f),l[P].add(g),l[A].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,A=_.length;P<A;++P){let I=_[P],N=I.start,H=I.count;for(let L=N,V=N+H;L<V;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new D,E=new D,M=new D,v=new D;function S(P){M.fromBufferAttribute(s,P),v.copy(M);let A=o[P];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),E.crossVectors(v,A);let N=E.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,N)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let m=0,p=t.count;m<p;m+=3){let d=t.getX(m+0),x=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u),p=0,d=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)m[d++]=c[p++]}return new Ee(m,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let m=c[u],p=t(m,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new D,Rm=new D,Cm=new Jt,gi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bh.subVectors(n,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cm.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,Ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=ys,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Yh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new D,Mh=new D,Mo=new D,So=new D,Mr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),u=Math.abs(1-a*a),h,m,p,d;if(u>0)if(h=a*l-o,m=a*o-l,d=r*u,h>=0)if(m>=-d)if(m<=d){let x=1/u;h*=x,m*=x,p=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m<=-d?(h=Math.max(0,-(-a*r+o)),m=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c):m<=d?(h=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(h=Math.max(0,-(a*r+o)),m=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c);else m=a>0?-r:r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mh).addScaledVector(Mo,m),p}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(o=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,m=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,f=e.z-a.z,g=n.x-a.x,y=n.y-a.y,_=n.z-a.z,b=Math.abs(l),E=Math.abs(c),M=Math.abs(u),v,S,P,A,I,N,H,L,V,W,R,G;if(b>=E&&b>=M?(P=l,N=h,V=d,G=g,l>=0?(v=c,S=u,A=m,I=p,H=x,L=f,W=y,R=_):(v=u,S=c,A=p,I=m,H=f,L=x,W=_,R=y)):E>=M?(P=c,N=m,V=x,G=y,c>=0?(v=u,S=l,A=p,I=h,H=f,L=d,W=_,R=g):(v=l,S=u,A=h,I=p,H=d,L=f,W=g,R=_)):(P=u,N=p,V=f,G=_,u>=0?(v=l,S=c,A=h,I=m,H=d,L=x,W=g,R=y):(v=c,S=l,A=m,I=h,H=x,L=d,W=y,R=g)),P===0)return null;let O=v/P,q=S/P,K=1/P,k=A-O*N,Q=I-q*N,F=H-O*V,Z=L-q*V,tt=W-O*G,ot=R-q*G,lt=tt*Z-ot*F,Ct=k*ot-Q*tt,Ne=F*Q-Z*k;if(s){if(lt<0||Ct<0||Ne<0)return null}else if((lt<0||Ct<0||Ne<0)&&(lt>0||Ct>0||Ne>0))return null;let Gt=lt+Ct+Ne;if(Gt===0)return null;let ne=K*(lt*N+Ct*V+Ne*G);return(Gt>0?ne<0:ne>0)?null:this.at(ne/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qd=new Qt,Ds=new Mr,wo=new xi,$d=new D,Eo=new D,To=new D,Ao=new D,Sh=new D,Ro=new D,Yd=new D,Co=new D,Ht=class extends He{constructor(t=new ze,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Sh.fromBufferAttribute(h,t),a?Ro.addScaledVector(Sh,u):Ro.addScaledVector(Sh.sub(e),u))}e.add(Ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(wo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(wo,$d)===null||Ds.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(qd.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=m.length;d<x;d++){let f=m[d],g=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,E=_;b<E;b+=3){let M=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);s=Po(this,g,t,n,c,u,h,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=d,g=x;f<g;f+=3){let y=o.getX(f),_=o.getX(f+1),b=o.getX(f+2);s=Po(this,a,t,n,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=m.length;d<x;d++){let f=m[d],g=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,E=_;b<E;b+=3){let M=b,v=b+1,S=b+2;s=Po(this,g,t,n,c,u,h,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=d,g=x;f<g;f+=3){let y=f,_=f+1,b=f+2;s=Po(this,a,t,n,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Im(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Eo),i.getVertexPosition(l,To),i.getVertexPosition(c,Ao);let u=Im(i,t,e,n,Eo,To,Ao,Yd);if(u){let h=new D;hs.getBarycoord(Yd,Eo,To,Ao,h),s&&(u.uv=hs.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new D,materialIndex:0};hs.getNormal(Eo,To,Ao,m.normal),u.face=m,u.barycoord=h}return u}var Kr=new Pe,Zd=new Pe,Jd=new Pe,Lm=new Pe,Kd=new Qt,Io=new D,wh=new xi,Qd=new Qt,Eh=new Mr,da=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(s),t.ray.intersectsSphere(wh)!==!1&&(Qd.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(Qd),!(this.boundingBox!==null&&Eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Zd.fromBufferAttribute(s.attributes.skinIndex,t),Jd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Kr.copy(e),e.set(0,0,0,0)):(Kr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jd.getComponent(r);if(a!==0){let o=Zd.getComponent(r);Kd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Lm.copy(Kr).applyMatrix4(Kd),a)}}return e.isVector4&&(e.w=Kr.w),e.applyMatrix4(this.bindMatrixInverse)}},Sr=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fn,u=fn,h,m){super(null,a,o,l,c,u,s,r,h,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new Qt,Dm=new Qt,fa=class i{constructor(t=[],e=[]){this.uuid=Ys(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Dm;jd.multiplyMatrices(o,e[r]),jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wr(e,t,t,Wn,ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new Sr),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Er=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new Qt,tf=new Qt,Lo=[],ef=new An,Nm=new Qt,Qr=new Ht,jr=new xi,Gn=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),ef.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),jr.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),tf.multiplyMatrices(n,dr),Qr.matrixWorld=tf,Qr.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,Dl,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new xi,Um=new ut(.5,.5),Do=new D,ds=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],m=r[6],p=r[7],d=r[8],x=r[9],f=r[10],g=r[11],y=r[12],_=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,g-d,E-y).normalize(),s[1].setComponents(c+a,p+u,g+d,E+y).normalize(),s[2].setComponents(c+o,p+h,g+x,E+_).normalize(),s[3].setComponents(c-o,p-h,g-x,E-_).normalize(),n)s[4].setComponents(l,m,f,b).normalize(),s[5].setComponents(c-l,p-m,g-f,E-b).normalize();else if(s[4].setComponents(c-l,p-m,g-f,E-b).normalize(),e===ai)s[5].setComponents(c+l,p+m,g+f,E+b).normalize();else if(e===yr)s[5].setComponents(l,m,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Um.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new Qt,nl=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var il=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sf=new Qt,Uh=new Mr,No=new xi,Uo=new D,pa=class extends He{constructor(t=new ze,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;sf.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=m,x=p;d<x;d++){let f=c.getX(d);Uo.fromBufferAttribute(h,f),rf(Uo,f,l,s,t,e,this)}}else{let m=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let d=m,x=p;d<x;d++)Uo.fromBufferAttribute(h,d),rf(Uo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(i,t,e,n,s,r,a){let o=Uh.distanceSqToPoint(i);if(o<e){let l=new D;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends Fn{constructor(t=[],e=qs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends Fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Fn{constructor(t,e,n=bi,s,r,a,o=fn,l=fn,c,u=Xi,h=1){if(u!==Xi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:h};super(m,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends qi{constructor(t,e=bi,n=qs,s,r,a=fn,o=fn,l,c=Xi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],m=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function d(x,f,g,y,_,b,E,M,v,S,P){let A=b/v,I=E/S,N=b/2,H=E/2,L=M/2,V=v+1,W=S+1,R=0,G=0,O=new D;for(let q=0;q<W;q++){let K=q*I-H;for(let k=0;k<V;k++){let Q=k*A-N;O[x]=Q*y,O[f]=K*_,O[g]=L,c.push(O.x,O.y,O.z),O[x]=0,O[f]=0,O[g]=M>0?1:-1,u.push(O.x,O.y,O.z),h.push(k/v),h.push(1-q/S),R+=1}}for(let q=0;q<S;q++)for(let K=0;K<v;K++){let k=m+K+V*q,Q=m+K+V*(q+1),F=m+(K+1)+V*(q+1),Z=m+(K+1)+V*q;l.push(k,Q,Z),l.push(Q,F,Z),G+=6}o.addGroup(p,G,P),p+=G,m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ks=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,m=e,p=2*h+m,d=n*2+r,x=s+1,f=new D,g=new D;for(let y=0;y<=d;y++){let _=0,b=0,E=0,M=0;if(y<=n){let P=y/n,A=P*Math.PI/2;b=-u-t*Math.cos(A),E=t*Math.sin(A),M=-t*Math.cos(A),_=P*h}else if(y<=n+r){let P=(y-n)/r;b=-u+P*e,E=t,M=0,_=h+P*m}else{let P=(y-n-r)/n,A=P*Math.PI/2;b=u+t*Math.sin(A),E=t*Math.cos(A),M=t*Math.sin(A),_=h+m+P*h}let v=Math.max(0,Math.min(1,_/p)),S=0;y===0?S=.5/s:y===d&&(S=-.5/s);for(let P=0;P<=s;P++){let A=P/s,I=A*Math.PI*2,N=Math.sin(I),H=Math.cos(I);g.x=-E*H,g.y=b,g.z=E*N,o.push(g.x,g.y,g.z),f.set(-E*H,M,E*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+S,v)}if(y>0){let P=(y-1)*x;for(let A=0;A<s;A++){let I=P+A,N=P+A+1,H=y*x+A,L=y*x+A+1;a.push(I,N,H),a.push(N,L,H)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Os=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=e;h++,m+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/t+1)/2,u.y=(a[m+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],p=[],d=0,x=[],f=n/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(m,3)),this.setAttribute("uv",new Zt(p,2));function y(){let b=new D,E=new D,M=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,I=A*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,L=H*l+o,V=Math.sin(L),W=Math.cos(L);E.x=I*V,E.y=-A*n+f,E.z=I*W,h.push(E.x,E.y,E.z),b.set(V,v,W).normalize(),m.push(b.x,b.y,b.z),p.push(H,1-A),P.push(d++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=x[P][S],I=x[P+1][S],N=x[P+1][S+1],H=x[P][S+1];(t>0||P!==0)&&(u.push(A,I,H),M+=3),(e>0||P!==r-1)&&(u.push(I,N,H),M+=3)}c.addGroup(g,M,0),g+=M}function _(b){let E=d,M=new ut,v=new D,S=0,P=b===!0?t:e,A=b===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,f*A,0),m.push(0,A,0),p.push(.5,.5),d++;let I=d;for(let N=0;N<=s;N++){let L=N/s*l+o,V=Math.cos(L),W=Math.sin(L);v.x=P*W,v.y=f*A,v.z=P*V,h.push(v.x,v.y,v.z),m.push(0,A,0),M.x=V*.5+.5,M.y=W*.5*A+.5,p.push(M.x,M.y),d++}for(let N=0;N<s;N++){let H=E+N,L=I+N;b===!0?u.push(L,L+1,H):u.push(L+1,L,H),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sl=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new D,b=new D,E=new D;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],b),p(e[M+2],E),l(_,b,E,y)}function l(y,_,b,E){let M=E+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let P=y.clone().lerp(b,S/M),A=_.clone().lerp(b,S/M),I=M-S;for(let N=0;N<=I;N++)N===0&&S===M?v[S][N]=P:v[S][N]=P.clone().lerp(A,N/I)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let A=Math.floor(P/2);P%2===0?(m(v[S][A+1]),m(v[S+1][A]),m(v[S][A])):(m(v[S][A+1]),m(v[S+1][A+1]),m(v[S+1][A]))}}function c(y){let _=new D;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function u(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=f(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(b,1-E)}d(),h()}function h(){for(let y=0;y<a.length;y+=6){let _=a[y+0],b=a[y+2],E=a[y+4],M=Math.max(_,b,E),v=Math.min(_,b,E);M>.9&&v<.1&&(_<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function p(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function d(){let y=new D,_=new D,b=new D,E=new D,M=new ut,v=new ut,S=new ut;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(y).add(_).add(b).divideScalar(3);let I=f(E);x(M,A+0,y,I),x(v,A+2,_,I),x(S,A+4,b,I)}}function x(y,_,b,E){E<0&&y.x===1&&(a[_]=y.x-1),b.x===0&&b.z===0&&(a[_]=E/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(a-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Qt;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends Tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let m=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,p*=u,s(a,o,m,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var af=new D,of=new D,Th=new pu,Ah=new pu,Rh=new pu,al=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(of.subVectors(s[0],s[1]).add(s[0]),c=of);let h=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=af),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(m),p),f=Math.pow(m.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),f<1e-4&&(f=x),Th.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,d,x,f),Ah.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,d,x,f),Rh.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,d,x,f)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),Ah.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),Rh.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return n.set(Th.calc(l),Ah.calc(l),Rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Fm(i,t){let e=1-i;return e*e*t}function km(i,t){return 2*(1-i)*i*t}function Om(i,t){return i*i*t}function na(i,t,e,n){return Fm(i,t)+km(i,e)+Om(i,n)}function Bm(i,t){let e=1-i;return e*e*e*t}function zm(i,t){let e=1-i;return 3*e*e*i*t}function Hm(i,t){return 3*(1-i)*i*i*t}function Gm(i,t){return i*i*i*t}function ia(i,t,e,n,s){return Bm(i,t)+zm(i,e)+Hm(i,n)+Gm(i,s)}var ya=class extends Qn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Qn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Qn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Qn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(lf(o,l.x,c.x,u.x,h.x),lf(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:ya,CubicBezierCurve3:ol,EllipseCurve:Tr,LineCurve:va,LineCurve3:ll,QuadraticBezierCurve:_a,QuadraticBezierCurve3:cl,SplineCurve:ba}),hl=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bs=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new va(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ya(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ar=class extends Bs{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bs().fromJSON(s))}return this}};function Vm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=s0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ym(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let m=e;m<s;m+=e){let p=i[m],d=i[m+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ma(r,a,e,o,l,c,0),a}function s0(i,t,e,n,s){let r;if(s===rg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cf(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(wa(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rr(e,e.next)||$e(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xm(i,n,s,r):Wm(i)){t.push(l.i,i.i,c.i),wa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=qm(zs(i),t),Ma(i,t,e,n,s,r,2)):a===2&&$m(i,t,e,n,s,r):Ma(zs(i),t,e,n,s,r,1);break}}}function Wm(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),m=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=m&&d.y>=h&&d.y<=p&&ta(s,o,r,l,a,c,d.x,d.y)&&$e(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Xm(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,m=a.y,p=Math.min(o,l,c),d=Math.min(u,h,m),x=Math.max(o,l,c),f=Math.max(u,h,m),g=kh(p,d,t,e,n),y=kh(x,f,t,e,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=f&&_!==s&&_!==a&&ta(o,u,l,h,c,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=p&&b.x<=x&&b.y>=d&&b.y<=f&&b!==s&&b!==a&&ta(o,u,l,h,c,m,b.x,b.y)&&$e(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=f&&_!==s&&_!==a&&ta(o,u,l,h,c,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=f&&b!==s&&b!==a&&ta(o,u,l,h,c,m,b.x,b.y)&&$e(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rr(n,s)&&a0(n,e,e.next,s)&&Sa(n,s)&&Sa(s,n)&&(t.push(n.i,e.i,s.i),wa(e),wa(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function $m(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ng(a,o)){let l=o0(a,o);a=zs(a,a.next),l=zs(l,l.next),Ma(a,t,e,n,s,r,0),Ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ym(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=s0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort(Zm);for(let r=0;r<s.length;r++)e=Jm(s[r],e);return e}function Zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jm(i,t){let e=Km(i,t);if(!e)return t;let n=o0(e,i);return zs(n,n.next),zs(e,e.next)}function Km(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,e))return e;do{if(Rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&r0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Sa(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Qm(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Qm(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function jm(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function r0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ta(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&r0(i,t,e,n,s,r,a,o)}function ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ig(i,t)&&(Sa(i,t)&&Sa(t,i)&&sg(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Rr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function a0(i,t,e,n){let s=ko($e(i,t,e)),r=ko($e(i,t,n)),a=ko($e(e,n,i)),o=ko($e(e,n,t));return!!(s!==r&&a!==o||s===0&&Fo(i,e,t)||r===0&&Fo(i,n,t)||a===0&&Fo(e,i,n)||o===0&&Fo(e,t,n))}function Fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ko(i){return i>0?1:i<0?-1:0}function ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&a0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function o0(i,t){let e=Oh(i.i,i.x,i.y),n=Oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cf(i,t,e,n){let s=Oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bh=class{static triangulate(t,e,n=2){return Vm(t,e,n)}},Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hf(t),uf(n,t);let a=t.length;e.forEach(hf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,uf(n,e[l]);let o=Bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ea=class i extends ze{constructor(t=new Ar([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ag,_,b=!1,E,M,v,S;if(g){_=g.getSpacedPoints(u),b=!0,m=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,rt),M=new D,v=new D,S=new D}m||(f=0,p=0,d=0,x=0);let P=o.extractPoints(c),A=P.shape,I=P.holes;if(!Us.isClockWise(A)){A=A.reverse();for(let rt=0,gt=I.length;rt<gt;rt++){let pt=I[rt];Us.isClockWise(pt)&&(I[rt]=pt.reverse())}}function H(rt){let pt=10000000000000001e-36,Pt=rt[0];for(let Et=1;Et<=rt.length;Et++){let ee=Et%rt.length,Ot=rt[ee],ue=Ot.x-Pt.x,fe=Ot.y-Pt.y,Se=ue*ue+fe*fe,z=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),nn=pt*z*z;if(Se<=nn){rt.splice(ee,1),Et--;continue}Pt=Ot}}H(A),I.forEach(H);let L=I.length,V=A;for(let rt=0;rt<L;rt++){let gt=I[rt];A=A.concat(gt)}function W(rt,gt,pt){return gt||$t("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(gt,pt)}let R=A.length;function G(rt,gt,pt){let Pt,Et,ee,Ot=rt.x-gt.x,ue=rt.y-gt.y,fe=pt.x-rt.x,Se=pt.y-rt.y,z=Ot*Ot+ue*ue,nn=Ot*Se-ue*fe;if(Math.abs(nn)>Number.EPSILON){let le=Math.sqrt(z),Ue=Math.sqrt(fe*fe+Se*Se),Mt=gt.x-ue/le,Je=gt.y+Ot/le,Vt=pt.x-Se/Ue,Yt=pt.y+fe/Ue,C=((Vt-Mt)*Se-(Yt-Je)*fe)/(Ot*Se-ue*fe);Pt=Mt+Ot*C-rt.x,Et=Je+ue*C-rt.y;let w=Pt*Pt+Et*Et;if(w<=2)return new ut(Pt,Et);ee=Math.sqrt(w/2)}else{let le=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(ue)===Math.sign(Se)&&(le=!0),le?(Pt=-ue,Et=Ot,ee=Math.sqrt(z)):(Pt=Ot,Et=ue,ee=Math.sqrt(z/2))}return new ut(Pt/ee,Et/ee)}let O=[];for(let rt=0,gt=V.length,pt=gt-1,Pt=rt+1;rt<gt;rt++,pt++,Pt++)pt===gt&&(pt=0),Pt===gt&&(Pt=0),O[rt]=G(V[rt],V[pt],V[Pt]);let q=[],K,k=O.concat();for(let rt=0,gt=L;rt<gt;rt++){let pt=I[rt];K=[];for(let Pt=0,Et=pt.length,ee=Et-1,Ot=Pt+1;Pt<Et;Pt++,ee++,Ot++)ee===Et&&(ee=0),Ot===Et&&(Ot=0),K[Pt]=G(pt[Pt],pt[ee],pt[Ot]);q.push(K),k=k.concat(K)}let Q;if(f===0)Q=Us.triangulateShape(V,I);else{let rt=[],gt=[];for(let pt=0;pt<f;pt++){let Pt=pt/f,Et=p*Math.cos(Pt*Math.PI/2),ee=d*Math.sin(Pt*Math.PI/2)+x;for(let Ot=0,ue=V.length;Ot<ue;Ot++){let fe=W(V[Ot],O[Ot],ee);Ct(fe.x,fe.y,-Et),Pt===0&&rt.push(fe)}for(let Ot=0,ue=L;Ot<ue;Ot++){let fe=I[Ot];K=q[Ot];let Se=[];for(let z=0,nn=fe.length;z<nn;z++){let le=W(fe[z],K[z],ee);Ct(le.x,le.y,-Et),Pt===0&&Se.push(le)}Pt===0&&gt.push(Se)}}Q=Us.triangulateShape(rt,gt)}let F=Q.length,Z=d+x;for(let rt=0;rt<R;rt++){let gt=m?W(A[rt],k[rt],Z):A[rt];b?(v.copy(E.normals[0]).multiplyScalar(gt.x),M.copy(E.binormals[0]).multiplyScalar(gt.y),S.copy(_[0]).add(v).add(M),Ct(S.x,S.y,S.z)):Ct(gt.x,gt.y,0)}for(let rt=1;rt<=u;rt++)for(let gt=0;gt<R;gt++){let pt=m?W(A[gt],k[gt],Z):A[gt];b?(v.copy(E.normals[rt]).multiplyScalar(pt.x),M.copy(E.binormals[rt]).multiplyScalar(pt.y),S.copy(_[rt]).add(v).add(M),Ct(S.x,S.y,S.z)):Ct(pt.x,pt.y,h/u*rt)}for(let rt=f-1;rt>=0;rt--){let gt=rt/f,pt=p*Math.cos(gt*Math.PI/2),Pt=d*Math.sin(gt*Math.PI/2)+x;for(let Et=0,ee=V.length;Et<ee;Et++){let Ot=W(V[Et],O[Et],Pt);Ct(Ot.x,Ot.y,h+pt)}for(let Et=0,ee=I.length;Et<ee;Et++){let Ot=I[Et];K=q[Et];for(let ue=0,fe=Ot.length;ue<fe;ue++){let Se=W(Ot[ue],K[ue],Pt);b?Ct(Se.x,Se.y+_[u-1].y,_[u-1].x+pt):Ct(Se.x,Se.y,h+pt)}}}tt(),ot();function tt(){let rt=s.length/3;if(m){let gt=0,pt=R*gt;for(let Pt=0;Pt<F;Pt++){let Et=Q[Pt];Ne(Et[2]+pt,Et[1]+pt,Et[0]+pt)}gt=u+f*2,pt=R*gt;for(let Pt=0;Pt<F;Pt++){let Et=Q[Pt];Ne(Et[0]+pt,Et[1]+pt,Et[2]+pt)}}else{for(let gt=0;gt<F;gt++){let pt=Q[gt];Ne(pt[2],pt[1],pt[0])}for(let gt=0;gt<F;gt++){let pt=Q[gt];Ne(pt[0]+R*u,pt[1]+R*u,pt[2]+R*u)}}n.addGroup(rt,s.length/3-rt,0)}function ot(){let rt=s.length/3,gt=0;lt(V,gt),gt+=V.length;for(let pt=0,Pt=I.length;pt<Pt;pt++){let Et=I[pt];lt(Et,gt),gt+=Et.length}n.addGroup(rt,s.length/3-rt,1)}function lt(rt,gt){let pt=rt.length;for(;--pt>=0;){let Pt=pt,Et=pt-1;Et<0&&(Et=rt.length-1);for(let ee=0,Ot=u+f*2;ee<Ot;ee++){let ue=R*ee,fe=R*(ee+1),Se=gt+Pt+ue,z=gt+Et+ue,nn=gt+Et+fe,le=gt+Pt+fe;Gt(Se,z,nn,le)}}}function Ct(rt,gt,pt){l.push(rt),l.push(gt),l.push(pt)}function Ne(rt,gt,pt){ne(rt),ne(gt),ne(pt);let Pt=s.length/3,Et=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);re(Et[0]),re(Et[1]),re(Et[2])}function Gt(rt,gt,pt,Pt){ne(rt),ne(gt),ne(Pt),ne(gt),ne(pt),ne(Pt);let Et=s.length/3,ee=y.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);re(ee[0]),re(ee[1]),re(ee[3]),re(ee[1]),re(ee[2]),re(ee[3])}function ne(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function re(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return og(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fh[s.type]().fromJSON(s)),new i(n,t.options)}},ag={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],m=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-h),new ut(m,1-d),new ut(x,1-g)]:[new ut(o,1-l),new ut(u,1-h),new ut(p,1-d),new ut(f,1-g)]}};function og(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends ze{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new D,m=new ut,p=new D,d=new D,x=new D,f=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-f,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let y=0;y<=e;y++){let _=n+y*u*s,b=Math.sin(_),E=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*b,h.y=t[M].y,h.z=t[M].x*E,a.push(h.x,h.y,h.z),m.x=y/e,m.y=M/(t.length-1),o.push(m.x,m.y);let v=l[3*M+0]*b,S=l[3*M+1],P=l[3*M+0]*E;c.push(v,S,P)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let b=_+y*t.length,E=b,M=b+t.length,v=b+t.length+1,S=b+1;r.push(E,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Gs=class i extends sl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ye=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,m=e/l,p=[],d=[],x=[],f=[];for(let g=0;g<u;g++){let y=g*m-a;for(let _=0;_<c;_++){let b=_*h-r;d.push(b,-y,0),x.push(0,0,1),f.push(_/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,b=y+c*(g+1),E=y+1+c*(g+1),M=y+1+c*g;p.push(_,b,M),p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ta=class i extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,m=(e-t)/s,p=new D,d=new ut;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=h*Math.cos(g),p.y=h*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,u.push(d.x,d.y)}h+=m}for(let x=0;x<s;x++){let f=x*(n+1);for(let g=0;g<n;g++){let y=g+f,_=y,b=y+n+1,E=y+n+2,M=y+1;o.push(_,b,M),o.push(b,E,M)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var tn=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,m=new D,p=[],d=[],x=[],f=[];for(let g=0;g<=n;g++){let y=[],_=g/n,b=a+_*o,E=t*Math.cos(b),M=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;h.x=-M*Math.cos(A),h.y=E,h.z=M*Math.sin(A),d.push(h.x,h.y,h.z),m.copy(h).normalize(),x.push(m.x,m.y,m.z),f.push(P+v,1-_),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=u[g][y+1],b=u[g][y],E=u[g+1][y],M=u[g+1][y+1];(g!==0||a>0)&&p.push(_,b,M),(g!==n-1||l<Math.PI)&&p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],m=new D,p=new D,d=new D;for(let x=0;x<=n;x++){let f=a+x/n*o;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(y),p.y=(t+e*Math.cos(f))*Math.sin(y),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),m.x=t*Math.cos(y),m.y=t*Math.sin(y),d.subVectors(p,m).normalize(),u.push(d.x,d.y,d.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,y=(s+1)*(x-1)+f-1,_=(s+1)*(x-1)+f,b=(s+1)*x+f;l.push(g,y,b),l.push(y,_,b)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Cr=class i extends ze{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],h=new D,m=new D,p=new D,d=new D,x=new D,f=new D,g=new D;for(let _=0;_<=n;++_){let b=_/n*r*Math.PI*2;y(b,r,a,t,p),y(b+.01,r,a,t,d),f.subVectors(d,p),g.addVectors(d,p),x.crossVectors(f,g),g.crossVectors(x,f),x.normalize(),g.normalize();for(let E=0;E<=s;++E){let M=E/s*Math.PI*2,v=-e*Math.cos(M),S=e*Math.sin(M);h.x=p.x+(v*g.x+S*x.x),h.y=p.y+(v*g.y+S*x.y),h.z=p.z+(v*g.z+S*x.z),l.push(h.x,h.y,h.z),m.subVectors(h,p).normalize(),c.push(m.x,m.y,m.z),u.push(_/n),u.push(E/s)}}for(let _=1;_<=n;_++)for(let b=1;b<=s;b++){let E=(s+1)*(_-1)+(b-1),M=(s+1)*_+(b-1),v=(s+1)*_+b,S=(s+1)*(_-1)+b;o.push(E,M,S),o.push(M,v,S)}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2));function y(_,b,E,M,v){let S=Math.cos(_),P=Math.sin(_),A=E/b*_,I=Math.cos(A);v.x=M*(2+I)*.5*S,v.y=M*(2+I)*P*.5,v.z=M*Math.sin(A)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var l0={clone:Zs,merge:Pn},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dl=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,o=2*e-n;break;case Nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:a=t,l=2*n-e;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,f=x*d,g=-m*f+2*m*x-m*d,y=(1+m)*f+(-1.5-2*m)*x+(-.5+m)*d+1,_=(-1-p)*f+(1.5+p)*x+.5*d,b=p*f-p*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+y*a[c+E]+_*a[l+E]+b*a[h+E];return r}},ml=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*h+a[l+m]*u;return r}},gl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),x=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*d;return r}let m=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],f=a[l+d],g=p*m+d*2,y=h[g],_=h[g+1],b=t*m+d*2,E=u[b],M=u[b+1],v=dg(n,e,y,E,s);r[d]=c0(v,x,_,M,f)}return r}};function c0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=c0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ug(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&um(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,m=h-n,p=h+n;for(let d=0;d!==n;++d){let x=e[h+d];if(x!==e[m+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,m=a*n;for(let p=0;p!==n;++p)e[m+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ko;var ps=class extends jn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=sa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var vl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var _l=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends jn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h0=new Ml,Sl=class{constructor(t){this.manager=t!==void 0?t:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$i=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new Qt,mf=new D,gf=new D,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new D,zo=new yn,Ai=new D,Pa=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Bo,zo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new D,xf=new ut,yf=new ut,Ke=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,xf,yf),e.subVectors(yf,xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zh=class extends Ca{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},yi=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hh=class extends Ca{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ia=class extends Vs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var pr=-90,mr=1,gs=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Ke(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new Ke(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new Ke(pr,mr,t,e);o.layers=this.layers,this.add(o);let l=new Ke(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new Ke(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,m,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},wl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",fg=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",pg="[^"+gu.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",xu),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),vg=new RegExp("^"+mg+gg+xg+yg+"$"),_g=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Gh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);var Su=class Su{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Su.prototype.isMatrix2=!0;var Vh=Su;function yu(i,t,e,n){let s=bg(n);switch(e){case au:return i*t;case Dl:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case _s:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Hl:case Gl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Ba:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case Cn:case nu:return{byteLength:1,components:1};case Lr:case iu:case _n:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case bi:case Pl:case ti:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function L0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,d)=>p.start-d.start);let m=0;for(let p=1;p<h.length;p++){let d=h[m],x=h[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++m,h[m]=x)}h.length=m+1;for(let p=0,d=h.length;p<d;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform float backgroundBlurriness;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Ug,aomap_fragment:Fg,aomap_pars_fragment:kg,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:Hg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Yg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:Qg,common:jg,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:dx,fog_pars_vertex:fx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:vx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ux,map_fragment:Fx,map_pars_fragment:kx,map_particle_fragment:Ox,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:$x,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:Jx,normal_vertex:Kx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:d1,shadowmap_vertex:f1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:x1,skinnormal_vertex:y1,specularmap_fragment:v1,specularmap_pars_fragment:_1,tonemapping_fragment:b1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:k1,distance_frag:O1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:$1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:Q1,meshphysical_vert:j1,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},At={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Li={basic:{uniforms:Pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new kt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Pn([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Pn([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Pn([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Pn([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Pn([At.lights,At.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Li.physical={uniforms:Pn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var fc={r:0,b:0,g:0},cy=new Qt,D0=new Jt;D0.set(-1,0,0,0,1,0,0,0,1);function hy(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,u=null,h=0,m=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let b=y.backgroundBlurriness>0;_=t.get(_,b)}return _}function d(y){let _=!1,b=p(y);b===null?f(a,o):b&&b.isColor&&(f(b,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let b=p(_);b&&b.isCubeTexture?(c===void 0&&(c=new Ht(new je(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Zs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(D0),c.material.toneMapped=ge.getTransfer(b.colorSpace)!==Ae,(u!==b||h!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ht(new Ye(2,2),new Rn({name:"BackgroundMaterial",uniforms:Zs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ge.getTransfer(b.colorSpace)!==Ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,_){y.getRGB(fc,mu(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:d,addToRenderList:x,dispose:g}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(I,N,H,L,V){let W=!1,R=h(I,L,H,N);r!==R&&(r=R,c(r.object)),W=p(I,L,H,V),W&&d(I,L,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(I,N,H,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,H,L){let V=L.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let R=I.isInstancedMesh===!0?I.id:0,G=W[R];G===void 0&&(G={},W[R]=G);let O=G[H.id];O===void 0&&(O={},G[H.id]=O);let q=O[V];return q===void 0&&(q=m(l()),O[V]=q),q}function m(I){let N=[],H=[],L=[];for(let V=0;V<e;V++)N[V]=0,H[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,N,H,L){let V=r.attributes,W=N.attributes,R=0,G=H.getAttributes();for(let O in G)if(G[O].location>=0){let K=V[O],k=W[O];if(k===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),K===void 0||K.attribute!==k||k&&K.data!==k.data)return!0;R++}return r.attributesNum!==R||r.index!==L}function d(I,N,H,L){let V={},W=N.attributes,R=0,G=H.getAttributes();for(let O in G)if(G[O].location>=0){let K=W[O];K===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let k={};k.attribute=K,K&&K.data&&(k.data=K.data),V[O]=k,R++}r.attributes=V,r.attributesNum=R,r.index=L}function x(){let I=r.newAttributes;for(let N=0,H=I.length;N<H;N++)I[N]=0}function f(I){g(I,0)}function g(I,N){let H=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;H[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),V[I]!==N&&(i.vertexAttribDivisor(I,N),V[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let H=0,L=N.length;H<L;H++)N[H]!==I[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function _(I,N,H,L,V,W,R){R===!0?i.vertexAttribIPointer(I,N,H,V,W):i.vertexAttribPointer(I,N,H,L,V,W)}function b(I,N,H,L){x();let V=L.attributes,W=H.getAttributes(),R=N.defaultAttributeValues;for(let G in W){let O=W[G];if(O.location>=0){let q=V[G];if(q===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let K=q.normalized,k=q.itemSize,Q=t.get(q);if(Q===void 0)continue;let F=Q.buffer,Z=Q.type,tt=Q.bytesPerElement,ot=Z===i.INT||Z===i.UNSIGNED_INT||q.gpuType===Pl;if(q.isInterleavedBufferAttribute){let lt=q.data,Ct=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Ne=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Gt=0;Gt<O.locationSize;Gt++)g(O.location+Gt,lt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)f(O.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let Gt=0;Gt<O.locationSize;Gt++)_(O.location+Gt,k/O.locationSize,Z,K,Ct*tt,(Ne+k/O.locationSize*Gt)*tt,ot)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt,q.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<O.locationSize;lt++)f(O.location+lt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let lt=0;lt<O.locationSize;lt++)_(O.location+lt,k/O.locationSize,Z,K,k*tt,k/O.locationSize*lt*tt,ot)}}else if(R!==void 0){let K=R[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}y()}function E(){P();for(let I in n){let N=n[I];for(let H in N){let L=N[H];for(let V in L){let W=L[V];for(let R in W)u(W[R].object),delete W[R];delete L[V]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let H in N){let L=N[H];for(let V in L){let W=L[V];for(let R in W)u(W[R].object),delete W[R];delete L[V]}}delete n[I.id]}function v(I){for(let N in n){let H=n[N];for(let L in H){let V=H[L];if(V[I.id]===void 0)continue;let W=V[I.id];for(let R in W)u(W[R].object),delete W[R];delete V[I.id]}}}function S(I){for(let N in n){let H=n[N],L=I.isInstancedMesh===!0?I.id:0,V=H[L];if(V!==void 0){for(let W in V){let R=V[W];for(let G in R)u(R[G].object),delete R[G];delete V[W]}delete H[L],Object.keys(H).length===0&&delete n[N]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function dy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Wn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==ti&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:E,samples:M}}function py(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let p=h.length!==0||m||n!==0||s;return s=m,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,p){let d=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!f)r?u(null):c();else{let y=r?0:n,_=y*4,b=g.clippingState||null;l.value=b,b=u(d,m,_,p);for(let E=0;E!==_;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,m,p,d){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=l.value,d!==!0||f===null){let g=p+x*4,y=m.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<g)&&(f=new Float32Array(g));for(let _=0,b=p;_!==x;++_,b+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Js=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ws});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=xn),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},u0=256,my=3,gy=20,N0=256,U0=16,xy=3,yy=new D,vy=new kt,Nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Ht(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(vy));let f=new gs(n,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(u0,n0(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===vs?this._setSize(t.image.length===0?u0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=d0(t,!1,!1),n=Math.log2(t)-my;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=d0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_y(),this._integrationMaterial=by());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/U0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(N0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=My());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function d0(i,t,e){return new Js(i,{minFilter:li,generateMipmaps:t,type:_n,colorSpace:ra,depthBuffer:e})}function Wa(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:an,blending:Ws,depthTest:!1,depthWrite:!1})}function _y(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function by(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:U0}},`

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
	`)}function My(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function f0(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,p=!1){return m==null?null:p?a(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===Al||p===Rl)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let x=new Js(d.height);return x.fromEquirectangularTexture(i,m),t.set(m,x),m.addEventListener("dispose",c),o(x.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let p=m.mapping,d=p===Al||p===Rl,x=p===qs||p===vs;if(d||x){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Nr(i)),f=d?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let y=m.image;return d&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Nr(i)),f=d?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",u),f.texture):null}}}return m}function o(m,p){return p===Al?m.mapping=qs:p===Rl&&(m.mapping=vs),m}function l(m){let p=0,d=6;for(let x=0;x<d;x++)m[x]!==void 0&&p++;return p===d}function c(m){let p=m.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(m){let p=m.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ea("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function h(d){let x=d.index,f=d.attributes.position,g=0;if(f===void 0)return;let y=x!==null?x.array.length:f.array.length/3-1,_=f.count>=65535?ua:ha,b=new _(Math.ceil(y/3)*6,1),E=b.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,P=0;S<y;S+=3){let A=v[S+0],I=v[S+1],N=v[S+2];E[P++]=A,E[P++]=I,E[P++]=I,E[P++]=N,E[P++]=N,E[P++]=A}}else{g=f.version;for(let v=0,S=0;v<y;v+=3){let P=v+0,A=v+1,I=v+2;E[S++]=P,E[S++]=A,E[S++]=A,E[S++]=I,E[S++]=I,E[S++]=P}}b.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,b)}function m(d){let x=r.get(d);if(x){let f=d.index;f!==null&&x.version<f.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:m,dispose:p}}function Ty(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,m){i.drawElements(n,m,r,h*a),e.update(m,n,1)}function c(h,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,h*a,p),e.update(m,n,p))}function u(h,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,p);let x=0;for(let f=0;f<p;f++)x+=m[f];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ry(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,m=n.get(o);if(m===void 0||m.count!==h){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),x===!0&&(_=3);let b=o.attributes.position.count*_,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*E*4*h),v=new la(M,b,E,h);v.type=ti,v.needsUpdate=!0;let S=_*4;for(let A=0;A<h;A++){let I=f[A],N=g[A],H=y[A],L=b*E*4*A;for(let V=0;V<I.count;V++){let W=V*S;p===!0&&(s.fromBufferAttribute(I,V),M[L+W+0]=s.x,M[L+W+1]=s.y,M[L+W+2]=s.z,M[L+W+3]=0),d===!0&&(s.fromBufferAttribute(N,V),M[L+W+4]=s.x,M[L+W+5]=s.y,M[L+W+6]=s.z,M[L+W+7]=0),x===!0&&(s.fromBufferAttribute(H,V),M[L+W+8]=s.x,M[L+W+9]=s.y,M[L+W+10]=s.z,M[L+W+11]=H.itemSize===4?s.w:1)}}m={count:h,texture:v,size:new ut(b,E)},n.set(o,m),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Cy(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,m=t.get(c,h);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return m}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Py={[Zh]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function Iy(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ze;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ht(u,h),p=new yi(-1,1,1,-1,0,1),d=null,x=null,f=!1,g,y=null,_=[],b=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){_=E,b=_.length>0&&_[0].isRenderPass===!0;let M=a.width,v=a.height;_.length>0&&o===null&&(o=new Qe(M,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(M,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new qi(M,v),r===!0&&(c.format=Zi,c.type=$s)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<_.length;P++){let A=_[P];A.setSize&&A.setSize(M,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,M){if(f||E.toneMapping===Pi&&_.length===0)return!1;if(y=M,M!==null){let v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Pi,!0},this.hasRenderPass=function(){return b},this.end=function(E,M){E.toneMapping=g,f=!0;let v=a,S=o;for(let P=0;P<_.length;P++){let A=_[P];A.enabled!==!1&&(A.render(E,S,v,M),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(d!==E.outputColorSpace||x!==E.toneMapping){d=E.outputColorSpace,x=E.toneMapping,h.defines={},ge.getTransfer(d)===Ae&&(h.defines.SRGB_TRANSFER="");let P=Py[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(m,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var F0=new Fn,k0=new qi(1,1),O0=new ga(1),B0=new la,z0=new el,H0=new ma,m0=[],g0=[],x0=new Float32Array(16),y0=new Float32Array(9),v0=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gc(i,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;v0.set(n),i.uniformMatrix2fv(this.addr,!1,v0),ln(e,n)}}function ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),ln(e,n)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;x0.set(n),i.uniformMatrix4fv(this.addr,!1,x0),ln(e,n)}}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function xc(i){return i.version===0&&(i.compareFunction=hu,i.needsUpdate=!0),i}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(k0):r=F0,e.setTexture2D(t||r,s)}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||z0,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(O0):r=H0,e.setTextureCube(t||r,s)}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||B0,s)}function Ky(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return ky;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function Qy(i,t){i.uniform1fv(this.addr,t)}function jy(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function dv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xc(k0):a=F0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||z0,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xc(O0):a=H0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||B0,r[a])}function xv(i){switch(i){case 5126:return Qy;case 35664:return jy;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ky(e.type)}},Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function _0(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),a=wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_0(e,c===void 0?new Tu(o,i,t):new Au(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Ru(o),_0(e,h)),e=h}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function b0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vv=37297,_v=0;function bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var M0=new Jt;function Mv(i){ge._getMatrix(M0,ge.workingColorSpace,i);let t=`mat3( ${M0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function S0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bv(i.getShaderSource(t),o)}else return r}function Sv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[Zh]:"Linear",[Jh]:"Reinhard",[Kh]:"Cineon",[Da]:"ACESFilmic",[jh]:"AgX",[tu]:"Neutral",[Qh]:"Custom"};function Ev(i,t){let e=wv[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new D;function Tv(){ge.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function w0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(Pv,Iv)}function Iv(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(i){return i.replace(Lv,Dv)}function Dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nv={[La]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[vs]:"ENVMAP_MODE_REFRACTION"};function kv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[Ir]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function zv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kv(e),h=Bv(e),m=Av(e),p=Rv(r),d=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),f.length>0&&(f+=`
`)):(x=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),f=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=Cu(a),a=w0(a,e),a=E0(a,e),o=Cu(o),o=w0(o,e),o=E0(o,e),a=T0(a),o=T0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+x+a,_=g+f+o,b=b0(s,s.VERTEX_SHADER,y),E=b0(s,s.FRAGMENT_SHADER,_);s.attachShader(d,b),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(E)||"",L=I.trim(),V=N.trim(),W=H.trim(),R=!0,G=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,E);else{let O=S0(s,b,"vertex"),q=S0(s,E,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+O+`
`+q)}else L!==""?Wt("WebGLProgram: Program Info Log:",L):(V===""||W==="")&&(G=!1);G&&(A.diagnostics={runnable:R,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:W,prefix:f}})}s.deleteShader(b),s.deleteShader(E),v=new Dr(s,d),S=Cv(s,d)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,vv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=E,this}var Hv=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Iu(t),e.set(t,n)),n}},Iu=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Gv(i){return i===_s||i===Ba||i===za}function Vv(i,t,e,n,s,r){let a=new ca,o=new Pu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,S,P,A,I,N){let H=A.fog,L=I.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=t.get(v.envMap||V,W),G=m[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=q!==void 0?q.length:0,k=0;L.morphAttributes.position!==void 0&&(k=1),L.morphAttributes.normal!==void 0&&(k=2),L.morphAttributes.color!==void 0&&(k=3);let Q,F,Z,tt;if(G){let Tt=Li[G];Q=Tt.vertexShader,F=Tt.fragmentShader}else{Q=v.vertexShader,F=v.fragmentShader;let Tt=o.getVertexShaderStage(v),Ce=o.getFragmentShaderStage(v);o.update(v,Tt,Ce),Z=Tt.id,tt=Ce.id}let ot=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ct=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,Gt=!!v.map,ne=!!v.matcap,re=!!R,rt=re&&R.isPMREMTexture===!0,gt=!!v.aoMap,pt=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,ee=!!v.displacementMap,Ot=!!v.emissiveMap,ue=!!v.metalnessMap,fe=!!v.roughnessMap,Se=v.anisotropy>0,z=v.clearcoat>0,nn=v.diffuseRoughness>0,le=v.dispersion>0,Ue=v.retroreflectivity>0,Mt=v.iridescence>0,Je=v.sheen>0,Vt=v.transmission>0,Yt=Se&&!!v.anisotropyMap,C=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,$=z&&!!v.clearcoatRoughnessMap,dt=nn&&!!v.diffuseRoughnessMap,at=Mt&&!!v.iridescenceMap,xt=Mt&&!!v.iridescenceThicknessMap,St=Je&&!!v.sheenColorMap,et=Je&&!!v.sheenRoughnessMap,it=!!v.specularMap,vt=!!v.specularColorMap,U=!!v.specularIntensityMap,st=Vt&&!!v.transmissionMap,j=Vt&&!!v.thicknessMap,_t=!!v.gradientMap,mt=!!v.alphaMap,yt=v.alphaTest>0,Bt=!!v.alphaHash,ae=!!v.extensions,ft=Pi;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ft=i.toneMapping);let zt=rt?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ie={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:Q,fragmentShader:F,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&I.instanceColor!==null,instancingMorph:Ct&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:ne,envMap:re,envMapMode:re&&R.mapping,envMapPMREM:rt,envMapMaxLod:rt?zt.length-1:null,envMapSize:rt?zt[0].width:null,aoMap:gt,lightMap:pt,bumpMap:Pt,normalMap:Et,displacementMap:ee,emissiveMap:Ot,normalMapObjectSpace:Et&&v.normalMapType===Wf,normalMapTangentSpace:Et&&v.normalMapType===Ha,packedNormalMap:Et&&v.normalMapType===Ha&&Gv(v.normalMap.format),metalnessMap:ue,roughnessMap:fe,anisotropy:Se,anisotropyMap:Yt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:nn,diffuseRoughnessMap:dt,dispersion:le,retroreflection:Ue,iridescence:Mt,iridescenceMap:at,iridescenceThicknessMap:xt,sheen:Je,sheenColorMap:St,sheenRoughnessMap:et,specularMap:it,specularColorMap:vt,specularIntensityMap:U,transmission:Vt,transmissionMap:st,thicknessMap:j,gradientMap:_t,opaque:v.transparent===!1&&v.blending===ys&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:yt,alphaHash:Bt,combine:v.combine,mapUv:Gt&&p(v.map.channel),aoMapUv:gt&&p(v.aoMap.channel),lightMapUv:pt&&p(v.lightMap.channel),bumpMapUv:Pt&&p(v.bumpMap.channel),normalMapUv:Et&&p(v.normalMap.channel),displacementMapUv:ee&&p(v.displacementMap.channel),emissiveMapUv:Ot&&p(v.emissiveMap.channel),metalnessMapUv:ue&&p(v.metalnessMap.channel),roughnessMapUv:fe&&p(v.roughnessMap.channel),anisotropyMapUv:Yt&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(v.sheenRoughnessMap.channel),specularMapUv:it&&p(v.specularMap.channel),specularColorMapUv:vt&&p(v.specularColorMap.channel),specularIntensityMapUv:U&&p(v.specularIntensityMap.channel),transmissionMapUv:st&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:mt&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Se),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Gt||mt),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:k,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function f(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=m[v.type],P;if(S){let A=Li[S];P=l0.clone(A.uniforms)}else P=v.uniforms;return P}function _(v,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new zv(i,S,v,s),c.push(P),u.set(S,P)),P}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:M}}function Wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function R0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function C0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function o(m,p,d,x,f,g){let y=i[t];return y===void 0?(y={id:m.id,object:m,geometry:p,material:d,materialVariant:a(m),groupOrder:x,renderOrder:m.renderOrder,z:f,group:g},i[t]=y):(y.id=m.id,y.object=m,y.geometry=p,y.material=d,y.materialVariant=a(m),y.groupOrder=x,y.renderOrder=m.renderOrder,y.z=f,y.group=g),t++,y}function l(m,p,d,x,f,g,y){y.reversedDepth===!0&&(f=-f);let _=o(m,p,d,x,f,g);d.transmission>0?n.push(_):d.transparent===!0?s.push(_):e.push(_)}function c(m,p,d,x,f,g){let y=o(m,p,d,x,f,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function u(m,p){e.length>1&&e.sort(m||Xv),n.length>1&&n.sort(p||R0),s.length>1&&s.sort(p||R0)}function h(){for(let m=t,p=i.length;m<p;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new C0,i.set(n,[a])):s>=r.length?(a=new C0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new $v,e=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Qt,a=new Qt;function o(c){let u=0,h=0,m=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,d=0,x=0,f=0,g=0,y=0,_=0,b=0,E=0,M=0,v=0,S=0,P=0,A=0;c.sort(Jv);for(let N=0,H=c.length;N<H;N++){let L=c[N],V=L.color,W=L.intensity,R=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_s?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=V.r*W,h+=V.g*W,m+=V.b*W;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],W);A++}else if(L.isSunLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,K=e.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=G;let k=q.getViewportCount();for(let Q=0;Q<k;Q++)n.sunShadowMatrix[x+Q]=q.getMatrix(Q),n.sunShadowCascade[x+Q]=q._cascadeData[Q];x+=k,d++}n.sun[p]=O,p++}else if(L.isDirectionalLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,K=e.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=O,f++}else if(L.isSpotLight){let O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(V).multiplyScalar(W),O.distance=R,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[y]=O;let q=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,q.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=q.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=G,v++}y++}else if(L.isRectAreaLight){let O=t.get(L);O.color.copy(V).multiplyScalar(W),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=O,_++}else if(L.isPointLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let q=L.shadow,K=e.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=O,g++}else if(L.isHemisphereLight){let O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(W),O.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[b]=O,b++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=m;let I=n.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==b||I.numSunShadows!==d||I.numDirectionalShadows!==E||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=f,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.sunLength=p,I.directionalLength=f,I.pointLength=g,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=b,I.numSunShadows=d,I.numDirectionalShadows=E,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=A,n.version=Zv++)}function l(c,u){let h=0,m=0,p=0,d=0,x=0,f=0,g=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let b=c[y];if(b.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(b.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function P0(i){let t=new Kv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new P0(i),t.set(s,[o])):r>=a.length?(o=new P0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],n_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],I0=new Qt,Ga=new D,Eu=new D;function i_(i,t,e){let n=new ds,s=new ut,r=new ut,a=new Pe,o=new dl,l=new fl,c={},u=e.maxTextureSize,h={[xs]:an,[an]:xs,[vn]:vn},m=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:jv,fragmentShader:t_}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new ze;d.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(d,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let g=this.type;this.render=function(M,v,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Tl&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=g!==this.type;H&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=M.length;L<V;L++){let W=M[L],R=W.shadow;if(R===void 0){Wt("WebGLShadowMap:",W,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let G=R.getFrameExtents();s.multiply(G),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,R.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=O,R.map===null||H===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Pr){if(W.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Qe(s.x,s.y,{format:_s,type:_n,minFilter:xn,magFilter:xn,generateMipmaps:!1}),R.map.texture.name=W.name+".shadowMap",R.map.depthTexture=new qi(s.x,s.y,ti),R.map.depthTexture.name=W.name+".shadowMapDepth",R.map.depthTexture.format=Xi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=fn,R.map.depthTexture.magFilter=fn}else W.isPointLight?(R.map=new Js(s.x),R.map.depthTexture=new ga(s.x,bi)):(R.map=new Qe(s.x,s.y),R.map.depthTexture=new qi(s.x,s.y,bi)),R.map.depthTexture.name=W.name+".shadowMap",R.map.depthTexture.format=Xi,this.type===La?(R.map.depthTexture.compareFunction=O?cu:lu,R.map.depthTexture.minFilter=xn,R.map.depthTexture.magFilter=xn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=fn,R.map.depthTexture.magFilter=fn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let q=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();W.isPointLight!==!0&&R.updateMatrices(W,S);let K=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let k=0;k<q;k++){let Q=R.getCamera(k);if(W.isPointLight){let F=R.camera,Z=R.matrix,tt=W.distance||F.far;tt!==F.far&&(F.far=tt,F.updateProjectionMatrix()),Ga.setFromMatrixPosition(W.matrixWorld),F.position.copy(Ga),Eu.copy(F.position),Eu.add(e_[k]),F.up.copy(n_[k]),F.lookAt(Eu),F.updateMatrixWorld(),Z.makeTranslation(-Ga.x,-Ga.y,-Ga.z),I0.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),R._frustum.setFromProjectionMatrix(I0,F.coordinateSystem,F.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,k),i.clear();else{k===0&&(i.setRenderTarget(R.map),i.clear());let F=R.getViewport(k);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),N.viewport(a)}n=R.getFrustum(k),b(v,S,Q,W,K,this.type)}R.isPointLightShadow!==!0&&this.type===Pr&&y(R,S),R.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(P,A,I)};function y(M,v){let S=t.update(x);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Qe(s.x,s.y,{format:_s,type:_n}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,m,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,p,x,null)}function _(M,v,S,P){let A=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,H=v.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let V=L[H];V===void 0&&(V=A.clone(),L[H]=V,v.addEventListener("dispose",E)),A=V}if(A.visible=v.visible,A.wireframe=v.wireframe,P===Pr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function b(M,v,S,P,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=t.update(M),V=M.material;if(Array.isArray(V)){let W=L.groups;for(let R=0,G=W.length;R<G;R++){let O=W[R],q=V[O.materialIndex];if(q&&q.visible){let K=_(M,q,P,I);M.onBeforeShadow(i,M,v,S,L,K,O),i.renderBufferDirect(S,null,L,K,M,O),M.onAfterShadow(i,M,v,S,L,K,O)}}}else if(V.visible){let W=_(M,V,P,I);M.onBeforeShadow(i,M,v,S,L,W,null),i.renderBufferDirect(S,null,L,W,M,null),M.onAfterShadow(i,M,v,S,L,W,null)}}let H=M.children;for(let L=0,V=H.length;L<V;L++)b(H[L],v,S,P,A,I)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function s_(i,t){function e(){let U=!1,st=new Pe,j=null,_t=new Pe(0,0,0,0);return{setMask:function(mt){j!==mt&&!U&&(i.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){U=mt},setClear:function(mt,yt,Bt,ae,ft){ft===!0&&(mt*=ae,yt*=ae,Bt*=ae),st.set(mt,yt,Bt,ae),_t.equals(st)===!1&&(i.clearColor(mt,yt,Bt,ae),_t.copy(st))},reset:function(){U=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,j=null,_t=null,mt=null;return{setReversed:function(yt){if(st!==yt){let Bt=t.get("EXT_clip_control");yt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=yt;let ae=mt;mt=null,this.setClear(ae)}},getReversed:function(){return st},setTest:function(yt){yt?lt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(yt){j!==yt&&!U&&(i.depthMask(yt),j=yt)},setFunc:function(yt){if(st&&(yt=e0[yt]),_t!==yt){switch(yt){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=yt}},setLocked:function(yt){U=yt},setClear:function(yt){mt!==yt&&(mt=yt,st&&(yt=1-yt),i.clearDepth(yt))},reset:function(){U=!1,j=null,_t=null,mt=null,st=!1}}}function s(){let U=!1,st=null,j=null,_t=null,mt=null,yt=null,Bt=null,ae=null,ft=null;return{setTest:function(zt){U||(zt?lt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(zt){st!==zt&&!U&&(i.stencilMask(zt),st=zt)},setFunc:function(zt,ie,Tt){(j!==zt||_t!==ie||mt!==Tt)&&(i.stencilFunc(zt,ie,Tt),j=zt,_t=ie,mt=Tt)},setOp:function(zt,ie,Tt){(yt!==zt||Bt!==ie||ae!==Tt)&&(i.stencilOp(zt,ie,Tt),yt=zt,Bt=ie,ae=Tt)},setLocked:function(zt){U=zt},setClear:function(zt){ft!==zt&&(i.clearStencil(zt),ft=zt)},reset:function(){U=!1,st=null,j=null,_t=null,mt=null,yt=null,Bt=null,ae=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},m={},p=new WeakMap,d=[],x=null,f=!1,g=null,y=null,_=null,b=null,E=null,M=null,v=null,S=new kt(0,0,0),P=0,A=!1,I=null,N=null,H=null,L=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),R=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),R=G>=2);let q=null,K={},k=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),F=new Pe().fromArray(k),Z=new Pe().fromArray(Q);function tt(U,st,j,_t){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<j;Bt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(st+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let ot={};ot[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(xr),Pt(!1),Et(Wh),lt(i.CULL_FACE),gt(Ws);function lt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ct(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ne(U,st){return m[U]!==st?(i.bindFramebuffer(U,st),m[U]=st,U===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Gt(U,st){let j=d,_t=!1;if(U){j=p.get(st),j===void 0&&(j=[],p.set(st,j));let mt=U.textures;if(j.length!==mt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=mt.length;yt<Bt;yt++)j[yt]=i.COLOR_ATTACHMENT0+yt;j.length=mt.length,_t=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,_t=!0);_t&&i.drawBuffers(j)}function ne(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let re={[Xs]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};re[wf]=i.MIN,re[Ef]=i.MAX;let rt={[Tf]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(U,st,j,_t,mt,yt,Bt,ae,ft,zt){if(U===Ws){f===!0&&(Ct(i.BLEND),f=!1);return}if(f===!1&&(lt(i.BLEND),f=!0),U!==bf){if(U!==g||zt!==A){if((y!==Xs||E!==Xs)&&(i.blendEquation(i.FUNC_ADD),y=Xs,E=Xs),zt)switch(U){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",U);break}else switch(U){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",U);break}_=null,b=null,M=null,v=null,S.set(0,0,0),P=0,g=U,A=zt}return}mt=mt||st,yt=yt||j,Bt=Bt||_t,(st!==y||mt!==E)&&(i.blendEquationSeparate(re[st],re[mt]),y=st,E=mt),(j!==_||_t!==b||yt!==M||Bt!==v)&&(i.blendFuncSeparate(rt[j],rt[_t],rt[yt],rt[Bt]),_=j,b=_t,M=yt,v=Bt),(ae.equals(S)===!1||ft!==P)&&(i.blendColor(ae.r,ae.g,ae.b,ft),S.copy(ae),P=ft),g=U,A=!1}function pt(U,st){U.side===vn?Ct(i.CULL_FACE):lt(i.CULL_FACE);let j=U.side===an;st&&(j=!j),Pt(j),U.blending===ys&&U.transparent===!1?gt(Ws):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Et(U){U!==vf?(lt(i.CULL_FACE),U!==N&&(U===Wh?i.cullFace(i.BACK):U===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),N=U}function ee(U){U!==H&&(R&&i.lineWidth(U),H=U)}function Ot(U,st,j){U?(lt(i.POLYGON_OFFSET_FILL),(L!==st||V!==j)&&(L=st,V=j,a.getReversed()&&(st=-st,j=-j),i.polygonOffset(st,j))):Ct(i.POLYGON_OFFSET_FILL)}function ue(U){U?lt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+W-1),q!==U&&(i.activeTexture(U),q=U)}function Se(U,st,j){j===void 0&&(q===null?j=i.TEXTURE0+W-1:j=q);let _t=K[j];_t===void 0&&(_t={type:void 0,texture:void 0},K[j]=_t),(_t.type!==U||_t.texture!==st)&&(q!==j&&(i.activeTexture(j),q=j),i.bindTexture(U,st||ot[U]),_t.type=U,_t.texture=st)}function z(){let U=K[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Yt(){try{i.texStorage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function dt(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function at(U,st){h[U]!==st&&(i.pixelStorei(U,st),h[U]=st)}function xt(U){F.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),F.copy(U))}function St(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function et(U,st){let j=c.get(st);j===void 0&&(j=new WeakMap,c.set(st,j));let _t=j.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,_t,_t),j.set(U,_t))}function it(U,st,j){let mt=c.get(st).get(U);l[mt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,j),l[mt]=j)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,K={},m={},l={},p=new WeakMap,d=[],x=null,f=!1,g=null,y=null,_=null,b=null,E=null,M=null,v=null,S=new kt(0,0,0),P=0,A=!1,I=null,N=null,H=null,L=null,V=null,F.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ct,bindFramebuffer:Ne,drawBuffers:Gt,useProgram:ne,setBlending:gt,setMaterial:pt,setFlipSided:Pt,setCullFace:Et,setLineWidth:ee,setPolygonOffset:Ot,setScissorTest:ue,activeTexture:fe,bindTexture:Se,unbindTexture:z,compressedTexImage2D:nn,compressedTexImage3D:le,texImage2D:w,texImage3D:$,pixelStorei:at,getParameter:dt,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:Yt,texStorage3D:C,texSubImage2D:Ue,texSubImage3D:Mt,compressedTexSubImage2D:Je,compressedTexSubImage3D:Vt,scissor:xt,viewport:St,reset:vt}}function r_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,m,p=new WeakMap,d=new Set,x=new FinalizationRegistry(C=>d.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return f?new OffscreenCanvas(C,w):oa("canvas")}function y(C,w,$){let dt=1,at=Yt(C);if((at.width>$||at.height>$)&&(dt=$/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xt=Math.floor(dt*at.width),St=Math.floor(dt*at.height);m===void 0&&(m=g(xt,St));let et=w?g(xt,St):m;return et.width=xt,et.height=St,et.getContext("2d").drawImage(C,0,0,xt,St),Wt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+xt+"x"+St+")."),et}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function _(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,$,dt,at,xt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;dt&&(St=t.get("EXT_texture_norm16"),St||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&($===i.FLOAT&&(et=i.R32F),$===i.HALF_FLOAT&&(et=i.R16F),$===i.UNSIGNED_BYTE&&(et=i.R8),$===i.UNSIGNED_SHORT&&St&&(et=St.R16_EXT),$===i.SHORT&&St&&(et=St.R16_SNORM_EXT)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.R8UI),$===i.UNSIGNED_SHORT&&(et=i.R16UI),$===i.UNSIGNED_INT&&(et=i.R32UI),$===i.BYTE&&(et=i.R8I),$===i.SHORT&&(et=i.R16I),$===i.INT&&(et=i.R32I)),w===i.RG&&($===i.FLOAT&&(et=i.RG32F),$===i.HALF_FLOAT&&(et=i.RG16F),$===i.UNSIGNED_BYTE&&(et=i.RG8),$===i.UNSIGNED_SHORT&&St&&(et=St.RG16_EXT),$===i.SHORT&&St&&(et=St.RG16_SNORM_EXT)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RG8UI),$===i.UNSIGNED_SHORT&&(et=i.RG16UI),$===i.UNSIGNED_INT&&(et=i.RG32UI),$===i.BYTE&&(et=i.RG8I),$===i.SHORT&&(et=i.RG16I),$===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGB8UI),$===i.UNSIGNED_SHORT&&(et=i.RGB16UI),$===i.UNSIGNED_INT&&(et=i.RGB32UI),$===i.BYTE&&(et=i.RGB8I),$===i.SHORT&&(et=i.RGB16I),$===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),$===i.UNSIGNED_INT&&(et=i.RGBA32UI),$===i.BYTE&&(et=i.RGBA8I),$===i.SHORT&&(et=i.RGBA16I),$===i.INT&&(et=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_SHORT&&St&&(et=St.RGB16_EXT),$===i.SHORT&&St&&(et=St.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let it=xt?aa:ge.getTransfer(at);$===i.FLOAT&&(et=i.RGBA32F),$===i.HALF_FLOAT&&(et=i.RGBA16F),$===i.UNSIGNED_BYTE&&(et=it===Ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&St&&(et=St.RGBA16_EXT),$===i.SHORT&&St&&(et=St.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,w){let $;return C?w===null||w===bi||w===$s?$=i.DEPTH24_STENCIL8:w===ti?$=i.DEPTH32F_STENCIL8:w===Lr&&($=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===$s?$=i.DEPTH_COMPONENT24:w===ti?$=i.DEPTH_COMPONENT32F:w===Lr&&($=i.DEPTH_COMPONENT16),$}function S(C,w){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){let w=new WeakRef(C);n.get(C).__ref=w,d.add(w),x.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(d.delete(w),x.unregister(w))}function I(C){H(C.target)}function N(C){L(C.target)}function H(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",N),A(C),G(C)}function V(){for(let C of d){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):H(w))}d.clear(),h.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let $=C.source,dt=p.get($);if(dt){let at=dt[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&R(C),Object.keys(dt).length===0&&p.delete($)}n.remove(C)}function R(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let $=C.source,dt=p.get($);delete dt[w.__cacheKey],a.memory.textures--}function G(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&H($),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let xt=0;xt<w.__webglFramebuffer[at].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[at][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)i.deleteFramebuffer(w.__webglFramebuffer[at]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=C.textures;for(let at=0,xt=dt.length;at<xt;at++){let St=n.get(dt[at]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(dt[at])}n.remove(C)}let O=0;function q(){O=0}function K(){return O}function k(C){O=C}function Q(){let C=O;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function F(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Z(C,w){let $=n.get(C);if(C.isVideoTexture&&Je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let dt=C.image;if(dt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt($,C,w);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function tt(C,w){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){pt($,C,w);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function ot(C,w){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){pt($,C,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function lt(C,w){let $=n.get(C);if(C.version>0&&$.__version!==C.version){Pt($,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let Ct={[us]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},Ne={[fn]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Gt={[qf]:i.NEVER,[hu]:i.ALWAYS,[$f]:i.LESS,[lu]:i.LEQUAL,[Yf]:i.EQUAL,[cu]:i.GEQUAL,[Zf]:i.GREATER,[Jf]:i.NOTEQUAL};function ne(C,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===Cl||w.magFilter===Na||w.magFilter===li||w.minFilter===xn||w.minFilter===Cl||w.minFilter===Na||w.minFilter===li)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ct[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ct[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ct[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ne[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ne[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Na&&w.minFilter!==li||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function re(C,w){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),P(w));let dt=w.source,at=p.get(dt);at===void 0&&(at={},p.set(dt,at));let xt=F(w);if(xt!==C.__cacheKey){at[xt]===void 0&&(at[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[xt].usedTimes++;let St=at[C.__cacheKey];St!==void 0&&(at[C.__cacheKey].usedTimes--,St.usedTimes===0&&R(w)),C.__cacheKey=xt,C.__webglTexture=at[xt].texture}return $}function rt(C,w,$){return Math.floor(Math.floor(C/$)/w)}function gt(C,w,$,dt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,dt,w.data);else{xt.sort((U,st)=>U.start-st.start);let St=0;for(let U=1;U<xt.length;U++){let st=xt[St],j=xt[U],_t=st.start+st.count,mt=rt(j.start,w.width,4),yt=rt(st.start,w.width,4);j.start<=_t+1&&mt===yt&&rt(j.start+j.count-1,w.width,4)===mt?st.count=Math.max(st.count,j.start+j.count-st.start):(++St,xt[St]=j)}xt.length=St+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,st=xt.length;U<st;U++){let j=xt[U],_t=Math.floor(j.start/4),mt=Math.ceil(j.count/4),yt=_t%w.width,Bt=Math.floor(_t/w.width),ae=mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Bt,ae,ft,$,dt,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function pt(C,w,$){let dt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(dt=i.TEXTURE_3D);let at=re(C,w),xt=w.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+$);let St=n.get(xt);if(xt.version!==St.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=ge.getPrimaries(ge.workingColorSpace),zt=w.colorSpace===Ji?null:ge.getPrimaries(w.colorSpace),ie=w.colorSpace===Ji||ft===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let it=y(w.image,!1,s.maxTextureSize);it=Vt(w,it);let vt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),st=M(w.internalFormat,vt,U,w.normalized,w.colorSpace,w.isVideoTexture);ne(dt,w);let j,_t=w.mipmaps,mt=w.isVideoTexture!==!0,yt=St.__version===void 0||at===!0,Bt=xt.dataReady,ae=S(w,it);if(w.isDepthTexture)st=v(w.format===Zi,w.type),yt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,vt,U,null));else if(w.isDataTexture)if(_t.length>0){mt&&yt&&e.texStorage2D(i.TEXTURE_2D,ae,st,_t[0].width,_t[0].height);for(let ft=0,zt=_t.length;ft<zt;ft++)j=_t[ft],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(i.TEXTURE_2D,ft,st,j.width,j.height,0,vt,U,j.data);w.generateMipmaps=!1}else mt?(yt&&e.texStorage2D(i.TEXTURE_2D,ae,st,it.width,it.height),Bt&&gt(w,it,vt,U)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,vt,U,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,st,_t[0].width,_t[0].height,it.depth);for(let ft=0,zt=_t.length;ft<zt;ft++)if(j=_t[ft],w.format!==Wn)if(vt!==null)if(mt){if(Bt)if(w.layerUpdates.size>0){let ie=yu(j.width,j.height,w.format,w.type);for(let Tt of w.layerUpdates){let Ce=j.data.subarray(Tt*ie/j.data.BYTES_PER_ELEMENT,(Tt+1)*ie/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Tt,j.width,j.height,1,vt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,vt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,it.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,vt,U,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,it.depth,0,vt,U,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{mt&&yt&&e.texStorage2D(i.TEXTURE_2D,ae,st,_t[0].width,_t[0].height);for(let ft=0,zt=_t.length;ft<zt;ft++)j=_t[ft],w.format!==Wn?vt!==null?mt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,st,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(i.TEXTURE_2D,ft,st,j.width,j.height,0,vt,U,j.data)}else if(w.isDataArrayTexture)if(mt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,st,it.width,it.height,it.depth),Bt)if(w.layerUpdates.size>0){let ft=yu(it.width,it.height,w.format,w.type);for(let zt of w.layerUpdates){let ie=it.data.subarray(zt*ft/it.data.BYTES_PER_ELEMENT,(zt+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,it.width,it.height,1,vt,U,ie)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,U,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,vt,U,it.data);else if(w.isData3DTexture)mt?(yt&&e.texStorage3D(i.TEXTURE_3D,ae,st,it.width,it.height,it.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,U,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,vt,U,it.data);else if(w.isFramebufferTexture){if(yt)if(mt)e.texStorage2D(i.TEXTURE_2D,ae,st,it.width,it.height);else{let ft=it.width,zt=it.height;for(let ie=0;ie<ae;ie++)e.texImage2D(i.TEXTURE_2D,ie,st,ft,zt,0,vt,U,null),ft>>=1,zt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),h.add(w),ft.onpaint=zt=>{let ie=zt.changedElements;for(let Tt of h)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let ie=i.RGBA,Tt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Tt,Ce,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(mt&&yt){let ft=Yt(_t[0]);e.texStorage2D(i.TEXTURE_2D,ae,st,ft.width,ft.height)}for(let ft=0,zt=_t.length;ft<zt;ft++)j=_t[ft],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,U,j):e.texImage2D(i.TEXTURE_2D,ft,st,vt,U,j);w.generateMipmaps=!1}else if(mt){if(yt){let ft=Yt(it);e.texStorage2D(i.TEXTURE_2D,ae,st,ft.width,ft.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,U,it)}else e.texImage2D(i.TEXTURE_2D,0,st,vt,U,it);_(w)&&w.mipmapsAutoUpdate===!0&&b(dt),St.__version=xt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pt(C,w,$){if(w.image.length!==6)return;let dt=re(C,w),at=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let xt=n.get(at);if(at.version!==xt.__version||dt===!0){e.activeTexture(i.TEXTURE0+$);let St=ge.getPrimaries(ge.workingColorSpace),et=w.colorSpace===Ji?null:ge.getPrimaries(w.colorSpace),it=w.colorSpace===Ji||St===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Tt=0;Tt<6;Tt++)!vt&&!U?st[Tt]=y(w.image[Tt],!0,s.maxCubemapSize):st[Tt]=U?w.image[Tt].image:w.image[Tt],st[Tt]=Vt(w,st[Tt]);let j=st[0],_t=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),yt=M(w.internalFormat,_t,mt,w.normalized,w.colorSpace),Bt=w.isVideoTexture!==!0,ae=xt.__version===void 0||dt===!0,ft=at.dataReady,zt=S(w,j);ne(i.TEXTURE_CUBE_MAP,w);let ie;if(w.isDepthTexture){if(yt=v(w.format===Zi,w.type),ae)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,j.width,j.height,0,_t,mt,null)}else if(vt){Bt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,yt,j.width,j.height);for(let Tt=0;Tt<6;Tt++){ie=st[Tt].mipmaps;for(let Ce=0;Ce<ie.length;Ce++){let hn=ie[Ce];w.format!==Wn?_t!==null?Bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce,0,0,hn.width,hn.height,_t,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce,yt,hn.width,hn.height,0,hn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce,0,0,hn.width,hn.height,_t,mt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce,yt,hn.width,hn.height,0,_t,mt,hn.data)}}}else{if(ie=w.mipmaps,Bt&&ae){ie.length>0&&zt++;let Tt=Yt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,yt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(U){Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st[Tt].width,st[Tt].height,_t,mt,st[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,st[Tt].width,st[Tt].height,0,_t,mt,st[Tt].data);for(let Ce=0;Ce<ie.length;Ce++){let is=ie[Ce].image[Tt].image;Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce+1,0,0,is.width,is.height,_t,mt,is.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce+1,yt,is.width,is.height,0,_t,mt,is.data)}}else{Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,_t,mt,st[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,_t,mt,st[Tt]);for(let Ce=0;Ce<ie.length;Ce++){let hn=ie[Ce];Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce+1,0,0,_t,mt,hn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ce+1,yt,_t,mt,hn.image[Tt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xt.__version=at.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Et(C,w,$,dt,at,xt){let St=r.convert($.format,$.colorSpace),et=r.convert($.type),it=M($.internalFormat,St,et,$.normalized,$.colorSpace),vt=n.get(w),U=n.get($);if(U.__renderTarget=w,!vt.__hasExternalTextures){let st=Math.max(1,w.width>>xt),j=Math.max(1,w.height>>xt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,xt,it,st,j,w.depth,0,St,et,null):e.texImage2D(at,xt,it,st,j,0,St,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,U.__webglTexture,0,Ue(w)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,U.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let dt=w.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,xt=v(w.stencilBuffer,at),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),xt,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let dt=w.textures;for(let at=0;at<dt.length;at++){let xt=dt[at],St=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),it=M(xt.internalFormat,St,et,xt.normalized,xt.colorSpace);Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),it,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),it,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,it,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,w,$){let dt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(w.depthTexture);at.__renderTarget=w;let xt=dt?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),dt?lt(w.depthTexture,0):Z(w.depthTexture,0);let St=at.__webglTexture,et=Ue(w),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,vt=w.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xi)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,St,0);else if(w.depthTexture.format===Zi)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){let w=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),dt){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=dt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let dt=0;dt<6;dt++)Ot(w.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ot(w.__webglFramebuffer[0],C,0):Ot(w.__webglFramebuffer,C,0);else if($){w.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[dt]),w.__webglDepthbuffer[dt]===void 0)w.__webglDepthbuffer[dt]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[dt],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,w,$){let dt=n.get(C);w!==void 0&&Et(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ue(C)}function Se(C){let w=C.texture,$=n.get(C),dt=n.get(w);C.addEventListener("dispose",N),P(C);let at=C.textures,xt=C.isWebGLCubeRenderTarget===!0,St=at.length>1;if(St||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=w.version,a.memory.textures++),xt){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let it=0;it<w.mipmaps.length;it++)$.__webglFramebuffer[et][it]=i.createFramebuffer()}else $.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)$.__webglFramebuffer[et]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(St)for(let et=0,it=at.length;et<it;et++){let vt=n.get(at[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){let it=at[et];$.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[et]);let vt=r.convert(it.format,it.colorSpace),U=r.convert(it.type),st=M(it.internalFormat,vt,U,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),j=Ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,$.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ee($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Et($.__webglFramebuffer[et][it],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else Et($.__webglFramebuffer[et],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);_(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(St){for(let et=0,it=at.length;et<it;et++){let vt=at[et],U=n.get(vt),st=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,U.__webglTexture),ne(st,vt),Et($.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+et,st,0),_(vt)&&b(st)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,dt.__webglTexture),ne(et,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Et($.__webglFramebuffer[it],C,w,i.COLOR_ATTACHMENT0,et,it);else Et($.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,et,0);_(w)?b(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function z(C){let w=C.textures;for(let $=0,dt=w.length;$<dt;$++){let at=w[$];if(_(at)&&at.mipmapsAutoUpdate===!0){let xt=E(C),St=n.get(at).__webglTexture;e.bindTexture(xt,St),b(xt),e.unbindTexture()}}}let nn=[];function le(C){if(C.samples>0){if(Mt(C)===!1){let w=C.textures,$=C.width,dt=C.height,at=i.COLOR_BUFFER_BIT,xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),et=w.length>1;if(et)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let U=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,$,dt,0,0,$,dt,at,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let U=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ue(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Vt(C,w){let $=C.colorSpace,dt=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==ra&&$!==Ji&&(ge.getTransfer($)===Ae?(dt!==Wn||at!==Cn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",$)),w}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=q,this.getTextureUnits=K,this.setTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=lt,this.rebindTextures=fe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt,this.dispose=V}function a_(i,t){function e(n,s=Ji){let r,a=ge.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===Wn)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===ka||n===Oa)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Ba||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Gl)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Yl||n===Zl||n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===za||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,d=null,x=typeof XRWebGLBinding<"u",f=new Lu,g={},y=e.getContextAttributes(),_=null,b=null,E=[],M=[],v=new ut,S=null,P=null,A=new Ke;A.viewport=new Pe;let I=new Ke;I.viewport=new Pe;let N=[A,I],H=new wl,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=E[F];return Z===void 0&&(Z=new br,E[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=E[F];return Z===void 0&&(Z=new br,E[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=E[F];return Z===void 0&&(Z=new br,E[F]=Z),Z.getHandSpace()};function W(F){let Z=M.indexOf(F.inputSource);if(Z===-1)return;let tt=E[Z];tt!==void 0&&(tt.update(F.inputSource,F.frame,c||a),tt.dispatchEvent({type:F.type,data:F.inputSource}))}function R(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",G);for(let F=0;F<E.length;F++){let Z=M[F];Z!==null&&(M[F]=null,E[F].disconnect(Z))}L=null,V=null,f.reset();for(let F in g)delete g[F];if(t.setRenderTarget(_),p=null,m=null,h=null,s=null,b=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",R),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ot=null,lt=null;y.depth&&(lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?Zi:Xi,ot=y.stencil?$s:bi);let Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(Ct),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),b=new Qe(m.textureWidth,m.textureHeight,{format:Wn,type:Cn,depthTexture:new qi(m.textureWidth,m.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Qe(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(F){for(let Z=0;Z<F.removed.length;Z++){let tt=F.removed[Z],ot=M.indexOf(tt);ot>=0&&(M[ot]=null,E[ot].disconnect(tt))}for(let Z=0;Z<F.added.length;Z++){let tt=F.added[Z],ot=M.indexOf(tt);if(ot===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=M.length){M.push(tt),ot=Ct;break}else if(M[Ct]===null){M[Ct]=tt,ot=Ct;break}if(ot===-1)break}let lt=E[ot];lt&&lt.connect(tt)}}function O(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let Z=F.near,tt=F.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(tt=f.depthFar)),H.near=I.near=A.near=Z,H.far=I.far=A.far=tt,(L!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,V=H.far),H.layers.mask=F.layers.mask|6,A.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let ot=F.parent,lt=H.cameras;O(H,ot);for(let Ct=0;Ct<lt.length;Ct++)O(lt[Ct],ot);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),q(F,H,ot)};function q(F,Z,tt){tt===null?F.matrix.copy(Z.matrixWorld):(F.matrix.copy(tt.matrixWorld),F.matrix.invert(),F.matrix.multiply(Z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Qo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(F){l=F,m!==null&&(m.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(F){return g[F]};let K=null;function k(F,Z){if(u=Z.getViewerPose(c||a),d=Z,u!==null){let tt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ot=!1;tt.length!==H.cameras.length&&(H.cameras.length=0,ot=!0);for(let Gt=0;Gt<tt.length;Gt++){let ne=tt[Gt],re=null;if(p!==null)re=p.getViewport(ne);else{let gt=h.getViewSubImage(m,ne);re=gt.viewport,Gt===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let rt=N[Gt];rt===void 0&&(rt=new Ke,rt.layers.enable(Gt),rt.viewport=new Pe,N[Gt]=rt),rt.matrix.fromArray(ne.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ne.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(re.x,re.y,re.width,re.height),Gt===0&&(H.matrix.copy(rt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ot===!0&&H.cameras.push(rt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Gt=h.getDepthInformation(tt[0]);Gt&&Gt.isValid&&Gt.texture&&f.init(Gt,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<tt.length;Gt++){let ne=tt[Gt].camera;if(ne){let re=g[ne];re||(re=new xa,g[ne]=re);let rt=h.getCameraImage(ne);re.sourceTexture=rt}}}}for(let tt=0;tt<E.length;tt++){let ot=M[tt],lt=E[tt];ot!==null&&lt!==void 0&&lt.update(ot,Z,c||a)}K&&K(F,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),d=null}let Q=new L0;Q.setAnimationLoop(k),this.setAnimationLoop=function(F){K=F},this.dispose=function(){}}},c_=new Qt,G0=new Jt;G0.set(-1,0,0,0,1,0,0,0,1);function h_(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,mu(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),m(f,g),g.isMeshPhysicalMaterial&&p(f,g,b)):g.isMeshMatcapMaterial?(r(f,g),d(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,y,_):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===an&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===an&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,b=y.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(G0),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,y,_){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*y,f.scale.value=_*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,y){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let y=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,t,e,n){let s={},r={};function a(y,_){let b=_.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,_){let b=s[y.id];b===void 0&&(d(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",f));let E=_.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=i.createBuffer(),b=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],b=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,v=b.length;M<v;M++){let S=b[M];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)u(S[P],M,P,E);else u(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,_,b,E){if(m(y,_,b,E)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let A=v[P],I=x(A,!0);h(A,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function m(y,_,b,E){let M=y.value,v=_+"_"+b;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let S=E[v],P=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(P=!0);return P}return p(M,E,v)}function p(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let E=_[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function d(y){let _=y.uniforms,b=0,E=16;for(let v=0,S=_.length;v<S;v++){let P=Array.isArray(_[v])?_[v]:[_[v]];for(let A=0,I=P.length;A<I;A++){let N=P[A],H=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(_[v])||Array.isArray(N.value),V=b;for(let R=0,G=H.length;R<G;R++){let O=H[R],q=x(O,L),K=b%E,k=K%q.boundary,Q=K+k;b+=k,Q!==0&&E-Q<q.storage&&(b+=E-Q),R===0&&(V=b),b+=q.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((b-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=b%E;return M>0&&(b+=E-M),y.__size=b,y.__cache={},this}function x(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(y){let _=y.target;_.removeEventListener("dispose",f),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function f_(){return Ii===null&&(Ii=new wr(d_,16,16,_s,_n),Ii.name="DFG_LUT",Ii.minFilter=xn,Ii.magFilter=xn,Ii.wrapS=Un,Ii.wrapT=Un,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var mc=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Cn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,f=new Set([Fl,Ul,Nl]),g=new Set([Cn,bi,Lr,$s,Il,Ll]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,M=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,H=null,L=null,V=null;this._outputColorSpace=qe;let W=0,R=0,G=null,O=-1,q=null,K=new Pe,k=new Pe,Q=null,F=new kt(0),Z=0,tt=e.width,ot=e.height,lt=1,Ct=null,Ne=null,Gt=new Pe(0,0,tt,ot),ne=new Pe(0,0,tt,ot),re=!1,rt=new ds,gt=new nl,pt=!1,Pt=!1,Et=new Qt,ee=new D,Ot=new Pe,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Se(){return G===null?lt:1}let z=n;function nn(T,B){return e.getContext(T,B)}let le,Ue,Mt,Je,Vt,Yt,C,w,$,dt,at,xt,St,et,it,vt,U,st,j,_t,mt,yt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){let B="webgl2";if(z=nn(B,T),z===null)throw nn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(T){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),$t("WebGLRenderer: "+T.message),T}function ae(){le=new wy(z),le.init(),mt=new a_(z,le),Ue=new fy(z,le,t,mt),Mt=new s_(z,le),Ue.reversedDepthBuffer&&m&&Mt.buffers.depth.setReversed(!0),H=z.createFramebuffer(),L=z.createFramebuffer(),V=z.createFramebuffer(),Je=new Ay(z),Vt=new Wv,Yt=new r_(z,le,Mt,Vt,Ue,mt,Je),C=new Sy(A),w=new Cg(z),yt=new uy(z,w),$=new Ey(z,w,Je,yt),dt=new Cy(z,$,w,yt,Je),st=new Ry(z,Ue,Yt),it=new py(Vt),at=new Vv(A,C,le,Ue,yt,it),xt=new h_(A,Vt),St=new qv,et=new Qv(le),U=new hy(A,C,Mt,dt,d,l),vt=new i_(A,dt,Ue),Bt=new u_(z,Je,Ue,Mt),j=new dy(z,le,Je),_t=new Ty(z,le,Je),Je.programs=at.programs,A.capabilities=Ue,A.extensions=le,A.properties=Vt,A.renderLists=St,A.shadowMap=vt,A.state=Mt,A.info=Je}x!==Cn&&(P=new Iy(x,e.width,e.height,o,s,r));let ft=new Du(A,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(T){T!==void 0&&(lt=T,this.setSize(tt,ot,!1))},this.getSize=function(T){return T.set(tt,ot)},this.setSize=function(T,B,J=!0){if(ft.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,ot=B,e.width=Math.floor(T*lt),e.height=Math.floor(B*lt),J===!0&&(e.style.width=T+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(tt*lt,ot*lt).floor()},this.setDrawingBufferSize=function(T,B,J){tt=T,ot=B,lt=J,e.width=Math.floor(T*J),e.height=Math.floor(B*J),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===Cn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,B,J,X){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,B,J,X),Mt.viewport(K.copy(Gt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,B,J,X){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,B,J,X),Mt.scissor(k.copy(ne).multiplyScalar(Se()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){Mt.setScissorTest(re=T)},this.setOpaqueSort=function(T){Ct=T},this.setTransparentSort=function(T){Ne=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,J=!0){let X=0;if(T){let Y=!1;if(G!==null){let wt=G.texture.format;Y=f.has(wt)}if(Y){let wt=G.texture.type,Lt=g.has(wt),bt=U.getClearColor(),Rt=U.getClearAlpha(),Ft=bt.r,jt=bt.g,pe=bt.b;Lt?(y[0]=Ft,y[1]=jt,y[2]=pe,y[3]=Rt,z.clearBufferuiv(z.COLOR,0,y)):(_[0]=Ft,_[1]=jt,_[2]=pe,_[3]=Rt,z.clearBufferiv(z.COLOR,0,_))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U.dispose(),St.dispose(),et.dispose(),Yt.dispose(),Vt.dispose(),C.dispose(),dt.dispose(),$.dispose(),yt.dispose(),Bt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",wd),ft.removeEventListener("sessionend",Ed),Rs.stop()};function zt(T){T.preventDefault(),du("WebGLRenderer: Context Lost."),I=!0}function ie(){du("WebGLRenderer: Context Restored."),I=!1;let T=Je.autoReset,B=vt.enabled,J=vt.autoUpdate,X=vt.needsUpdate,Y=vt.type;ae(),Je.autoReset=T,vt.enabled=B,vt.autoUpdate=J,vt.needsUpdate=X,vt.type=Y}function Tt(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let B=T.target;B.removeEventListener("dispose",Ce),hn(B)}function hn(T){is(T),Vt.remove(T)}function is(T){let B=Vt.get(T).programs;B!==void 0&&(B.forEach(function(J){at.releaseProgram(J)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,J,X,Y,wt){B===null&&(B=ue);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=om(T,B,J,X,Y);Mt.setMaterial(X,Lt);let Rt=J.index,Ft=1;if(X.wireframe===!0){if(Rt=$.getWireframeAttribute(J),Rt===void 0)return;Ft=2}let jt=J.drawRange,pe=J.attributes.position,Dt=jt.start*Ft,me=(jt.start+jt.count)*Ft;wt!==null&&(Dt=Math.max(Dt,wt.start*Ft),me=Math.min(me,(wt.start+wt.count)*Ft)),Rt!==null?(Dt=Math.max(Dt,0),me=Math.min(me,Rt.count)):pe!=null&&(Dt=Math.max(Dt,0),me=Math.min(me,pe.count));let sn=me-Dt;if(sn<0||sn===1/0)return;yt.setup(Y,X,bt,J,Rt);let Oe,Fe=j;if(Rt!==null&&(Oe=w.get(Rt),Fe=_t,Fe.setIndex(Oe)),Y.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*Se()),Fe.setMode(z.LINES)):Fe.setMode(z.TRIANGLES);else if(Y.isLine){let Mn=X.linewidth;Mn===void 0&&(Mn=1),Mt.setLineWidth(Mn*Se()),Y.isLineSegments?Fe.setMode(z.LINES):Y.isLineLoop?Fe.setMode(z.LINE_LOOP):Fe.setMode(z.LINE_STRIP)}else Y.isPoints?Fe.setMode(z.POINTS):Y.isSprite&&Fe.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Mn=Y._multiDrawStarts,Nt=Y._multiDrawCounts,Nn=Y._multiDrawCount,we=Rt?w.get(Rt).bytesPerElement:1,Cs=Vt.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<Nn;Sn++)Cs.setValue(z,"_gl_DrawID",Sn),Fe.render(Mn[Sn]/we,Nt[Sn])}else if(Y.isInstancedMesh)Fe.renderInstances(Dt,sn,Y.count);else if(J.isInstancedBufferGeometry){let Mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,Mn);Fe.renderInstances(Dt,sn,Nt)}else Fe.render(Dt,sn)};function Sd(T,B,J,X){N!==null&&T.isNodeMaterial&&N.setObject(X,T),pt===!0&&it.setState(T,J,!1),T.transparent===!0&&T.side===vn&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,qr(T,B,X),T.side=xs,T.needsUpdate=!0,qr(T,B,X),T.side=vn):qr(T,B,X)}this.compile=function(T,B,J=null){J===null&&(J=T),N!==null&&N.renderStart(T,B,J),M=et.get(J),M.init(B),S.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,pt=it.init(this.clippingPlanes,Pt),pt===!0&&it.setGlobalState(this.clippingPlanes,B),N!==null&&vt.render(M.state.shadowsArray,J,B);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let bt=wt[Lt];Sd(bt,J,B,Y),X.add(bt)}else Sd(wt,J,B,Y),X.add(wt)}),M=S.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(T,B,J=null){let X=this.compile(T,B,J);return new Promise(Y=>{function wt(){if(X.forEach(function(Lt){let Rt=Vt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Lt)}),X.size===0){Y(T);return}setTimeout(wt,10)}le.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let eh=null;function rm(T){eh&&eh(T)}function wd(){Rs.stop()}function Ed(){Rs.start()}let Rs=new L0;Rs.setAnimationLoop(rm),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(T){eh=T,ft.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},ft.addEventListener("sessionstart",wd),ft.addEventListener("sessionend",Ed),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,B);let J=ft.enabled===!0&&ft.isPresenting===!0,X=P!==null&&(G===null||J)&&P.begin(A,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,G),M=et.get(T,S.length),M.init(B),M.state.textureUnits=Yt.getTextureUnits(),S.push(M),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):rt.setFromProjectionMatrix(Et,ai,B.reversedDepth),Pt=this.localClippingEnabled,pt=it.init(this.clippingPlanes,Pt),E=St.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&nh(Lt,B,-1/0,A.sortObjects)}nh(T,B,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Ct,Ne),fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fe&&U.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&it.beginShadows();let Y=M.state.shadowsArray;if(vt.render(Y,T,B),pt===!0&&it.endShadows(),(X&&P.hasRenderPass())===!1){let Lt=E.opaque,bt=E.transmissive;if(M.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(bt.length>0)for(let Ft=0,jt=Rt.length;Ft<jt;Ft++){let pe=Rt[Ft];Ad(Lt,bt,T,pe)}fe&&U.render(T);for(let Ft=0,jt=Rt.length;Ft<jt;Ft++){let pe=Rt[Ft];Td(E,T,pe,pe.viewport)}}else bt.length>0&&Ad(Lt,bt,T,B),fe&&U.render(T),Td(E,T,B)}G!==null&&R===0&&(Yt.updateMultisampleRenderTarget(G),Yt.updateRenderTargetMipmap(G)),X&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),yt.resetDefaultState(),O=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],Yt.setTextureUnits(M.state.textureUnits),pt===!0&&it.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function nh(T,B,J,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Lt=B.isArrayCamera?gt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){X&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let bt=dt.update(T),Rt=T.material;Rt.visible&&E.push(T,bt,Rt,J,Ot.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=B.isArrayCamera?gt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let bt=dt.update(T),Rt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(Rt)){let Ft=bt.groups;for(let jt=0,pe=Ft.length;jt<pe;jt++){let Dt=Ft[jt],me=Rt[Dt.materialIndex];me&&me.visible&&E.push(T,bt,me,J,Ot.z,Dt,B)}}else Rt.visible&&E.push(T,bt,Rt,J,Ot.z,null,B)}}}let wt=T.children;for(let Lt=0,bt=wt.length;Lt<bt;Lt++)nh(wt[Lt],B,J,X)}function Td(T,B,J,X){let{opaque:Y,transmissive:wt,transparent:Lt}=T;M.setupLightsView(J),pt===!0&&it.setGlobalState(A.clippingPlanes,J),X&&Mt.viewport(K.copy(X)),Y.length>0&&fo(Y,B,J),wt.length>0&&fo(wt,B,J),Lt.length>0&&fo(Lt,B,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ad(T,B,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Dt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Qe(1,1,{generateMipmaps:!0,type:Dt?_n:Cn,minFilter:li,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let wt=M.state.transmissionRenderTarget[X.id],Lt=X.viewport||K;wt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(F),Z=A.getClearAlpha(),Z<1&&A.setClearColor(16777215,.5),A.clear(),fe&&U.render(J);let jt=A.toneMapping;A.toneMapping=Pi;let pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),pt===!0&&it.setGlobalState(A.clippingPlanes,X),fo(T,J,X),Yt.updateMultisampleRenderTarget(wt),Yt.updateRenderTargetMipmap(wt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let me=0,sn=B.length;me<sn;me++){let Oe=B[me],{object:Fe,geometry:Mn,material:Nt,group:Nn}=Oe;if(Nt.side===vn&&Fe.layers.test(X.layers)){let we=Nt.side;Nt.side=an,Nt.needsUpdate=!0,Rd(Fe,J,X,Mn,Nt,Nn),Nt.side=we,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(wt),Yt.updateRenderTargetMipmap(wt))}A.setRenderTarget(bt,Rt,Ft),A.setClearColor(F,Z),pe!==void 0&&(X.viewport=pe),A.toneMapping=jt}function fo(T,B,J){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,wt=T.length;Y<wt;Y++){let Lt=T[Y],{object:bt,geometry:Rt,group:Ft}=Lt,jt=Lt.material;jt.allowOverride===!0&&X!==null&&(jt=X),bt.layers.test(J.layers)&&Rd(bt,B,J,Rt,jt,Ft)}}function Rd(T,B,J,X,Y,wt){N!==null&&Y.isNodeMaterial&&N.setObject(T,Y),T.onBeforeRender(A,B,J,X,Y,wt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,B,J,X,T,wt),Y.transparent===!0&&Y.side===vn&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,A.renderBufferDirect(J,B,X,Y,T,wt),Y.side=xs,Y.needsUpdate=!0,A.renderBufferDirect(J,B,X,Y,T,wt),Y.side=vn):A.renderBufferDirect(J,B,X,Y,T,wt),T.onAfterRender(A,B,J,X,Y,wt)}function Cd(T){let B=0;for(let J of T)J.texture!==null&&B++;return B}function qr(T,B,J){B.isScene!==!0&&(B=ue);let X=Vt.get(T),Y=M.state.lights,wt=M.state.shadowsArray,Lt=Y.state.version,bt=at.getParameters(T,Y.state,wt,B,J,M.state.lightProbeGridArray),Rt=at.getProgramCacheKey(bt),Ft=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,jt),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Ce),Ft=new Map,X.programs=Ft,X.programVariants=new Map);let pe=Ft.get(Rt);if(pe!==void 0){if(X.currentProgram===pe&&X.lightsStateVersion===Lt)return Id(T,bt),pe}else bt.uniforms=at.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,J,bt),T.onBeforeCompile(bt,A),pe=at.acquireProgram(bt,Rt),Ft.set(Rt,pe),X.uniforms=bt.uniforms;let Dt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=it.uniform),Id(T,bt),X.needsLights=cm(T),X.lightsStateVersion=Lt,X.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.sunLights.value=Y.state.sun,Dt.sunLightShadows.value=Y.state.sunShadow,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Dt.sunShadowCascade.value=Y.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Cd(M.state.lightProbeGridArray),X.currentProgram=pe,X.uniformsList=null,pe}function am(T,B,J,X,Y){let wt=Vt.get(T),Lt=wt.currentProgram.id+","+X+","+Y,bt=wt.programVariants.get(Lt);return bt===void 0?(bt=qr(T,B,J),wt.programVariants.set(Lt,bt)):(wt.currentProgram=bt,wt.uniformsList=null,wt.outputColorSpace=X,wt.toneMapping=Y),bt}function Pd(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Id(T,B){let J=Vt.get(T);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function om(T,B,J,X,Y){B.isScene!==!0&&(B=ue),Yt.resetTextureUnits();let wt=B.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,bt=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ge.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ft=C.get(X.envMap||Lt,Rt),jt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,sn=!!J.morphAttributes.color,Oe=Pi;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mn=Fe!==void 0?Fe.length:0,Nt=Vt.get(X),Nn=M.state.lights;if(pt===!0&&(Pt===!0||T!==q)){let Xe=T===q&&X.id===O;it.setState(X,T,Xe)}let we=!1,Cs=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Nn.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Ft||X.fog===!0&&Nt.fog!==wt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==pe||Nt.morphTargets!==Dt||Nt.morphNormals!==me||Nt.morphColors!==sn||Nt.morphTargetsCount!==Mn||Nt.numLightProbeGrids!==Cd(M.state.lightProbeGridArray)?we=!0:(Nt.outputColorSpace!==bt||Nt.toneMapping!==Oe)&&(Cs=!0):(we=!0,Nt.__version=X.version);let Sn=Nt.currentProgram;(we===!0||Cs===!0)&&(Sn=Cs===!0?am(X,B,Y,bt,Oe):qr(X,B,Y),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Sn,Nt));let po=!1,ss=!1,Ps=!1,be=Sn.getUniforms(),gn=Nt.uniforms;if(Mt.useProgram(Sn.program)&&(po=!0,ss=!0,Ps=!0),X.id!==O&&(O=X.id,ss=!0),po||q!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(z,"projectionMatrix",T.projectionMatrix),be.setValue(z,"viewMatrix",T.matrixWorldInverse);let un=be.map.cameraPosition;un!==void 0&&un.setValue(z,ee.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,ss=!0,Ps=!0)}if(Nt.needsLights&&(Nn.state.sunShadowMap.length>0&&be.setValue(z,"sunShadowMap",Nn.state.sunShadowMap,Yt),Nn.state.directionalShadowMap.length>0&&be.setValue(z,"directionalShadowMap",Nn.state.directionalShadowMap,Yt),Nn.state.spotShadowMap.length>0&&be.setValue(z,"spotShadowMap",Nn.state.spotShadowMap,Yt),Nn.state.pointShadowMap.length>0&&be.setValue(z,"pointShadowMap",Nn.state.pointShadowMap,Yt)),Y.isSkinnedMesh){be.setOptional(z,Y,"bindMatrix"),be.setOptional(z,Y,"bindMatrixInverse");let Xe=Y.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),be.setValue(z,"boneTexture",Xe.boneTexture,Yt))}Y.isBatchedMesh&&(be.setOptional(z,Y,"batchingTexture"),be.setValue(z,"batchingTexture",Y._matricesTexture,Yt),be.setOptional(z,Y,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",Y._indirectTexture,Yt),be.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",Y._colorsTexture,Yt));let di=J.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&st.update(Y,J,Sn),(ss||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,be.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(gn.envMapIntensity.value=B.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=f_()),ss){if(be.setValue(z,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&lm(gn,Ps),wt&&X.fog===!0&&xt.refreshFogUniforms(gn,wt),xt.refreshMaterialUniforms(gn,X,lt,ot,M.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Xe=b,un=0;for(let Oi of M.state.lightProbeGridArray)Oi.texture!==null&&(Xe.textures[un]=Oi.texture,Xe.min[un]=Oi.boundingBox.min,Xe.max[un]=Oi.boundingBox.max,Xe.resolution[un]=Oi.resolution,un++);for(let Oi in Xe)Xe[Oi].length=un;gn.probesSH.value=Xe.textures,gn.probesMin.value=Xe.min,gn.probesMax.value=Xe.max,gn.probesResolution.value=Xe.resolution}Dr.upload(z,Pd(Nt),gn,Yt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Dr.upload(z,Pd(Nt),gn,Yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(z,"center",Y.center),be.setValue(z,"modelViewMatrix",Y.modelViewMatrix),be.setValue(z,"normalMatrix",Y.normalMatrix),be.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Xe=X.uniformsGroups;for(let un=0,Oi=Xe.length;un<Oi;un++){let Dd=Xe[un];Bt.update(Dd,Sn),Bt.bind(Dd,Sn)}}return Sn}function lm(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function cm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,B,J){let X=Vt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=B,Vt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let J=Vt.get(T);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,J=0){G=T,W=B,R=J;let X=null,Y=!1,wt=!1;if(T){let bt=Vt.get(T);if(bt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,bt.__webglFramebuffer),K.copy(T.viewport),k.copy(T.scissor),Q=T.scissorTest,Mt.viewport(K),Mt.scissor(k),Mt.setScissorTest(Q),O=-1;return}else if(bt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Yt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(bt.__boundDepthTexture!==jt){if(jt!==null&&Vt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ft=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[B])?X=Ft[B][J]:X=Ft[B],Y=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?X=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?X=Ft[J]:X=Ft,K.copy(T.viewport),k.copy(T.scissor),Q=T.scissorTest}else K.copy(Gt).multiplyScalar(lt).floor(),k.copy(ne).multiplyScalar(lt).floor(),Q=re;if(J!==0&&(X=H),Mt.bindFramebuffer(z.FRAMEBUFFER,X)&&Mt.drawBuffers(T,X),Mt.viewport(K),Mt.scissor(k),Mt.setScissorTest(Q),Y){let bt=Vt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,J)}else if(wt){let bt=B;for(let Rt=0;Rt<T.textures.length;Rt++){let Ft=Vt.get(T.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Ft.__webglTexture,J,bt)}}else if(T!==null&&J!==0){let bt=Vt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,J)}O=-1};function Ld(T){let B=Vt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Ue.textureFormatReadable(T.format),B.__typeReadable=Ue.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,J,X,Y,wt,Lt,bt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){Mt.bindFramebuffer(z.FRAMEBUFFER,Rt);try{let Ft=T.textures[bt],jt=Ft.format,pe=Ft.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let Dt=Ld(Ft);if(Dt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&J>=0&&J<=T.height-Y&&z.readPixels(B,J,X,Y,mt.convert(jt),mt.convert(pe),wt)}finally{let Ft=G!==null?Vt.get(G).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,B,J,X,Y,wt,Lt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(B>=0&&B<=T.width-X&&J>=0&&J<=T.height-Y){Mt.bindFramebuffer(z.FRAMEBUFFER,Rt);let Ft=T.textures[bt],jt=Ft.format,pe=Ft.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let Dt=Ld(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,me),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(B,J,X,Y,mt.convert(jt),mt.convert(pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let sn=G!==null?Vt.get(G).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,sn);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await t0(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,me),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(me),z.deleteSync(Oe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(T.image.width*X),wt=Math.floor(T.image.height*X),Lt=B!==null?B.x:0,bt=B!==null?B.y:0;Yt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Lt,bt,Y,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,B,J=null,X=null,Y=0,wt=0){let Lt,bt,Rt,Ft,jt,pe,Dt,me,sn,Oe=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(J!==null)Lt=J.max.x-J.min.x,bt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Ft=J.min.x,jt=J.min.y,pe=J.isBox3?J.min.z:0;else{let be=Math.pow(2,-Y);Lt=Math.floor(Oe.width*be),bt=Math.floor(Oe.height*be),T.isDataArrayTexture?Rt=Oe.depth:T.isData3DTexture?Rt=Math.floor(Oe.depth*be):Rt=1,Ft=0,jt=0,pe=0}X!==null?(Dt=X.x,me=X.y,sn=X.z):(Dt=0,me=0,sn=0);let Fe=mt.convert(B.format),Mn=mt.convert(B.type),Nt;B.isData3DTexture?(Yt.setTexture3D(B,0),Nt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Nt=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Nt=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=Mt.getParameter(z.UNPACK_ROW_LENGTH),we=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Cs=Mt.getParameter(z.UNPACK_SKIP_PIXELS),Sn=Mt.getParameter(z.UNPACK_SKIP_ROWS),po=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,jt),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,pe);let ss=T.isDataArrayTexture||T.isData3DTexture,Ps=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let be=Vt.get(T),gn=Vt.get(B),di=Vt.get(be.__renderTarget),Xe=Vt.get(gn.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,di.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let un=0;un<Rt;un++)ss&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,Y,pe+un),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,wt,sn+un)),z.blitFramebuffer(Ft,jt,Ft+Lt,jt+bt,Dt,me,Dt+Lt,me+bt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Vt.has(T)){let be=Vt.get(T),gn=Vt.get(B);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,L),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let di=0;di<Rt;di++)ss?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.__webglTexture,Y,pe+di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,Y),Ps?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,wt,sn+di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,wt),Y!==0?z.blitFramebuffer(Ft,jt,Ft+Lt,jt+bt,Dt,me,Dt+Lt,me+bt,z.COLOR_BUFFER_BIT,z.NEAREST):Ps?z.copyTexSubImage3D(Nt,wt,Dt,me,sn+di,Ft,jt,Lt,bt):z.copyTexSubImage2D(Nt,wt,Dt,me,Ft,jt,Lt,bt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ps?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Nt,wt,Dt,me,sn,Lt,bt,Rt,Fe,Mn,Oe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,wt,Dt,me,sn,Lt,bt,Rt,Fe,Oe.data):z.texSubImage3D(Nt,wt,Dt,me,sn,Lt,bt,Rt,Fe,Mn,Oe):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,Dt,me,Lt,bt,Fe,Mn,Oe.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,Dt,me,Oe.width,Oe.height,Fe,Oe.data):z.texSubImage2D(z.TEXTURE_2D,wt,Dt,me,Lt,bt,Fe,Mn,Oe);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Nn),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Cs),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,po),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),Mt.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){W=0,R=0,G=null,Mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var ei=new Set,ye={dx:0,dy:0,down:!1,right:!1,pressed:!1,locked:!1},Xn=new Set,Nu=null,V0=()=>{};function W0(i){V0=i}function X0(i){Nu=i,addEventListener("keydown",t=>{t.target&&t.target.tagName==="INPUT"||(["Tab","Space"].includes(t.code)&&t.preventDefault(),ei.has(t.code)||Xn.add(t.code),ei.add(t.code),V0(t))}),addEventListener("keyup",t=>ei.delete(t.code)),addEventListener("blur",()=>{ei.clear(),ye.down=ye.right=!1}),addEventListener("mousemove",t=>{ye.locked&&(ye.dx+=t.movementX,ye.dy+=t.movementY)}),addEventListener("mousedown",t=>{ye.locked&&(t.button===0&&(ye.down=!0,ye.pressed=!0),t.button===2&&(ye.right=!0))}),addEventListener("mouseup",t=>{t.button===0&&(ye.down=!1),t.button===2&&(ye.right=!1)}),addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{ye.locked=document.pointerLockElement===Nu,ye.locked||(ye.down=ye.right=!1)})}function Uu(){try{let i=Nu.requestPointerLock();if(i&&i.then)return i.then(()=>!0,()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(!0)}function Fu(){document.pointerLockElement&&document.exitPointerLock()}function q0(){ye.dx=ye.dy=0,ye.pressed=!1,Xn.clear()}var Ki=[{name:"\u666E\u901A",color:"#9a948d"},{name:"\u4F18\u826F",color:"#6fbf73"},{name:"\u7A00\u6709",color:"#4fa3ff"},{name:"\u53F2\u8BD7",color:"#b77cff"},{name:"\u4F20\u8BF4",color:"#ffb340"}],qt={p9:{name:"P9 \u624B\u67AA",short:"P9",type:"weapon",slot:"sidearm",w:2,h:1,value:1800,price:3e3,rarity:0,weapon:"p9"},vesper:{name:"VESPER \u51B2\u950B\u67AA",short:"VESPER",type:"weapon",slot:"primary",w:3,h:2,value:9e3,price:15e3,rarity:1,weapon:"vesper"},halcyon:{name:"HALCYON \u7A81\u51FB\u6B65\u67AA",short:"HALCYON",type:"weapon",slot:"primary",w:4,h:2,value:18e3,price:32e3,rarity:2,weapon:"halcyon"},breaker:{name:"BREAKER \u9730\u5F39\u67AA",short:"BREAKER",type:"weapon",slot:"primary",w:4,h:1,value:11e3,price:19e3,rarity:1,weapon:"breaker"},marrow:{name:"MARROW \u7CBE\u786E\u5C04\u624B\u6B65\u67AA",short:"MARROW",type:"weapon",slot:"primary",w:5,h:2,value:3e4,price:52e3,rarity:3,weapon:"marrow"},a9:{name:"9mm \u5B50\u5F39",short:"9MM",type:"ammo",caliber:"9mm",w:1,h:1,stack:60,value:12,price:22,rarity:0},a556:{name:"5.56 \u5B50\u5F39",short:"5.56",type:"ammo",caliber:"556",w:1,h:1,stack:60,value:30,price:55,rarity:1},a12:{name:"12 \u53F7\u9730\u5F39",short:"12G",type:"ammo",caliber:"12g",w:1,h:1,stack:24,value:40,price:70,rarity:0},a762:{name:"7.62 \u5B50\u5F39",short:"7.62",type:"ammo",caliber:"762",w:1,h:1,stack:40,value:70,price:120,rarity:2},vest1:{name:"\u8F7B\u578B\u9632\u5F39\u8863",short:"\u8F7B\u7532",type:"armor",slot:"armor",w:2,h:2,value:5e3,price:9e3,rarity:1,armor:{cls:2,dur:40,cut:.3}},vest2:{name:"\u6218\u672F\u9632\u5F39\u8863",short:"\u6218\u672F\u7532",type:"armor",slot:"armor",w:3,h:3,value:16e3,price:28e3,rarity:2,armor:{cls:4,dur:70,cut:.5}},vest3:{name:"\u91CD\u578B\u9632\u5F39\u8863",short:"\u91CD\u7532",type:"armor",slot:"armor",w:3,h:3,value:38e3,price:65e3,rarity:3,armor:{cls:5,dur:100,cut:.62}},bag1:{name:"\u5C0F\u630E\u5305",short:"\u630E\u5305",type:"backpack",slot:"backpack",w:2,h:2,value:1500,price:2500,rarity:0,grid:[4,3]},bag2:{name:"\u7A81\u51FB\u80CC\u5305",short:"\u7A81\u51FB\u5305",type:"backpack",slot:"backpack",w:3,h:3,value:7e3,price:12e3,rarity:1,grid:[5,5]},bag3:{name:"\u767B\u5C71\u80CC\u5305",short:"\u767B\u5C71\u5305",type:"backpack",slot:"backpack",w:3,h:4,value:18e3,price:3e4,rarity:2,grid:[6,7]},band:{name:"\u7EF7\u5E26",short:"\u7EF7\u5E26",type:"med",w:1,h:1,value:300,price:600,rarity:0,heal:25,time:2.2},medkit:{name:"\u6025\u6551\u5305",short:"\u6025\u6551\u5305",type:"med",w:1,h:2,value:1800,price:3400,rarity:1,heal:70,time:4},stim:{name:"\u80BE\u4E0A\u817A\u9488",short:"\u80BE\u4E0A\u817A",type:"med",w:1,h:1,value:3200,price:6e3,rarity:2,heal:35,time:1,stamina:!0},keycard:{name:"\u5BA2\u623F\u623F\u5361",short:"\u623F\u5361",type:"loot",w:1,h:1,value:450,rarity:0},lighter:{name:"\u9540\u91D1\u6253\u706B\u673A",short:"\u6253\u706B\u673A",type:"loot",w:1,h:1,value:900,rarity:0},towel:{name:"\u9152\u5E97\u6D74\u888D",short:"\u6D74\u888D",type:"loot",w:2,h:2,value:700,rarity:0},wine:{name:"\u9648\u5E74\u7EA2\u9152",short:"\u7EA2\u9152",type:"loot",w:1,h:2,value:2600,rarity:1},champagne:{name:"\u9999\u69DF",short:"\u9999\u69DF",type:"loot",w:1,h:2,value:3800,rarity:1},cigar:{name:"\u96EA\u8304\u76D2",short:"\u96EA\u8304",type:"loot",w:2,h:1,value:4200,rarity:1},phone:{name:"\u65E7\u624B\u673A",short:"\u624B\u673A",type:"loot",w:1,h:1,value:2200,rarity:1},cash:{name:"\u4E00\u53E0\u73B0\u91D1",short:"\u73B0\u91D1",type:"loot",w:1,h:1,value:5e3,rarity:2},ssd:{name:"\u52A0\u5BC6\u786C\u76D8",short:"\u786C\u76D8",type:"loot",w:1,h:1,value:8500,rarity:2},laptop:{name:"\u7B14\u8BB0\u672C\u7535\u8111",short:"\u7B14\u8BB0\u672C",type:"loot",w:2,h:2,value:14e3,rarity:2},gpu:{name:"\u663E\u5361",short:"\u663E\u5361",type:"loot",w:2,h:1,value:16e3,rarity:2},watch:{name:"\u91D1\u8868",short:"\u91D1\u8868",type:"loot",w:1,h:1,value:24e3,rarity:3},jewel:{name:"\u73E0\u5B9D\u76D2",short:"\u73E0\u5B9D",type:"loot",w:2,h:2,value:42e3,rarity:3},painting:{name:"\u6CB9\u753B\u5377\u8F74",short:"\u6CB9\u753B",type:"loot",w:1,h:3,value:36e3,rarity:3},vase:{name:"\u53E4\u8463\u82B1\u74F6",short:"\u82B1\u74F6",type:"loot",w:2,h:3,value:58e3,rarity:3},goldbar:{name:"\u91D1\u6761",short:"\u91D1\u6761",type:"loot",w:1,h:1,value:85e3,rarity:4},heart:{name:"\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u5B9D\u77F3",short:"\u81F3\u65E5\u4E4B\u5FC3",type:"loot",w:1,h:1,value:26e4,rarity:4},neurochip:{name:"\u795E\u7ECF\u63A5\u5165\u82AF\u7247",short:"\u795E\u7ECF\u82AF\u7247",type:"loot",w:1,h:1,value:19e3,rarity:2},matrixkey:{name:"\u77E9\u9635\u52A0\u5BC6\u5BC6\u94A5",short:"\u77E9\u9635\u5BC6\u94A5",type:"loot",w:1,h:1,value:34e3,rarity:3},aibox:{name:"AI \u9ED1\u5323\u5B50",short:"AI\u9ED1\u5323",type:"loot",w:2,h:2,value:64e3,rarity:3},qcore:{name:"\u300C\u77E9\u9635\u6838\u5FC3\u300D\u91CF\u5B50\u5904\u7406\u5668",short:"\u77E9\u9635\u6838\u5FC3",type:"loot",w:2,h:2,value:32e4,rarity:4}},bs={solstice:{id:"solstice",name:"\u81F3\u65E5\u9152\u5E97 \xB7 47F \u7A7A\u4E2D\u5C42",tag:"\u9EC4\u91D1\u65F6\u523B \xB7 \u5747\u8861\u7EFC\u5408",diff:"\u2605\u2606\u2606",enemies:11,desc:"\u9152\u5E97\u9876\u5C42\u88AB\u79C1\u4EBA\u6B66\u88C5\u63A5\u7BA1\u3002\u6696\u91D1\u5915\u9633\u6D12\u6EE1\u5927\u5802\u4E0E\u91D1\u5E93\uFF0C\u9002\u5408\u5747\u8861\u641C\u522E\u4E0E\u4E2D\u8DDD\u79BB\u4EA4\u706B\u3002",highlights:"\u91D1\u6761 \xB7 \u53E4\u8463\u82B1\u74F6 \xB7 \u81F3\u65E5\u4E4B\u5FC3"},matrix:{id:"matrix",name:"\u77E9\u9635\u6570\u636E\u7A79\u9876 \xB7 60F \u6697\u591C",tag:"\u77E9\u9635\u6697\u591C \xB7 \u8D5B\u535A\u6F5C\u884C",diff:"\u2605\u2605\u2606",enemies:13,desc:"\u5348\u591C\u66B4\u96E8\u4E2D\u7684\u4F01\u4E1A\u6570\u636E\u7A79\u9876\u3002\u7FE1\u7FE0\u51B7\u5149\u4E0E\u9ED1\u66DC\u77F3\u957F\u5ECA\u95F4\u6F5C\u4F0F\u7740\u7EA2\u7738\u7279\u6218\u5B88\u536B\uFF0C\u673A\u67DC\u4E0E\u5168\u606F\u5C55\u67DC\u85CF\u6709\u9AD8\u4EF7\u79D1\u6280\u6838\u5FC3\u3002",highlights:"\u795E\u7ECF\u82AF\u7247 \xB7 AI \u9ED1\u5323\u5B50 \xB7 \u77E9\u9635\u6838\u5FC3"}},On={p9:{caliber:"9mm",mag:15,rpm:360,auto:!1,dmg:26,spread:.01,recoil:.02,recoilH:.35,ret:.6,reload:1.5,reloadEmpty:1.9,adsTime:.16,draw:.35,vmKick:1,range:50,pellets:1,zoom:1.15,sound:"pistol"},vesper:{caliber:"9mm",mag:30,rpm:860,auto:!0,dmg:22,spread:.018,recoil:.013,recoilH:.42,ret:.45,reload:2,reloadEmpty:2.5,adsTime:.2,draw:.45,vmKick:.7,range:55,pellets:1,zoom:1.25,sound:"smg"},halcyon:{caliber:"556",mag:30,rpm:680,auto:!0,dmg:33,spread:.01,recoil:.017,recoilH:.45,ret:.4,reload:2.4,reloadEmpty:2.9,adsTime:.26,draw:.55,vmKick:.85,range:90,pellets:1,zoom:1.45,sound:"rifle"},breaker:{caliber:"12g",mag:6,rpm:75,auto:!1,dmg:17,spread:.065,recoil:.06,recoilH:.3,ret:.5,reload:3,reloadEmpty:3.4,adsTime:.26,draw:.6,vmKick:1.6,range:28,pellets:9,zoom:1.15,sound:"shotgun"},marrow:{caliber:"762",mag:10,rpm:220,auto:!1,dmg:68,spread:.004,recoil:.045,recoilH:.25,ret:.55,reload:2.8,reloadEmpty:3.3,adsTime:.34,draw:.65,vmKick:1.3,range:140,pellets:1,zoom:1.2,scope:4,sound:"dmr"}},$0={v:[1,1.12,1.25,1.32,1.3,1.25,1.2,1.15],h:[0,.12,.25,.18,-.08,-.3,-.26,.04]},Xa={body:.1,head:.16,pause:.08},Y0=6,qa={drawer:{name:"\u62BD\u5C49\u67DC",grid:[4,3],rolls:[1,3],search:.9,table:{keycard:30,lighter:18,phone:12,band:14,a9:14,cash:6,cigar:6,watch:1.2}},suitcase:{name:"\u884C\u674E\u7BB1",grid:[5,4],rolls:[2,4],search:1.1,table:{towel:18,wine:12,champagne:9,phone:10,laptop:6,cash:9,cigar:8,jewel:1.6,watch:1.4,bag1:3}},minibar:{name:"\u8FF7\u4F60\u5427",grid:[3,2],rolls:[1,3],search:.7,table:{wine:30,champagne:22,cigar:10,lighter:10}},medbox:{name:"\u533B\u7597\u7BB1",grid:[4,3],rolls:[2,4],search:.8,table:{band:40,medkit:22,stim:7}},weaponcase:{name:"\u6B66\u5668\u7BB1",grid:[6,4],rolls:[2,4],search:1.3,table:{a9:20,a556:16,a12:12,a762:6,p9:5,vesper:4,breaker:3,halcyon:2,vest1:4,vest2:1.5,bag2:2}},pc:{name:"\u7535\u8111\u4E3B\u673A",grid:[3,3],rolls:[1,2],search:1.4,table:{ssd:30,gpu:14,phone:10}},safe:{name:"\u4FDD\u9669\u7BB1",grid:[4,4],rolls:[2,3],search:1.8,table:{cash:30,watch:16,jewel:10,goldbar:5,ssd:10,painting:6,heart:.6}},gallery:{name:"\u5C55\u67DC",grid:[4,4],rolls:[1,2],search:1.6,table:{vase:10,painting:12,jewel:6,goldbar:2}},serverrack:{name:"\u670D\u52A1\u5668\u673A\u67DC",grid:[4,4],rolls:[2,4],search:1.4,table:{ssd:28,gpu:22,neurochip:22,matrixkey:12,aibox:8,laptop:8}},cybercase:{name:"\u5168\u606F\u85CF\u54C1\u5C55\u67DC",grid:[4,4],rolls:[1,3],search:1.7,table:{neurochip:22,matrixkey:22,aibox:20,watch:12,goldbar:10,qcore:6,heart:3}},terminal:{name:"\u52A0\u5BC6\u6570\u636E\u7EC8\u7AEF",grid:[3,3],rolls:[1,3],search:1.1,table:{ssd:30,neurochip:26,matrixkey:18,cash:14,phone:12}}},Z0={settle:1.6,start:.2,near:8,nearBonus:1.3,falloff:1.6,minFar:.03,burstDecay:.82,moving:.65,sprint:.45,crouch:.8,cap:.75},J0={guard:{name:"\u9152\u5E97\u4FDD\u5B89",hp:85,weapon:"p9",acc:.32,react:.75,armor:null,loot:{a9:40,band:20,keycard:25,cash:6},color:2832981},merc:{name:"\u96C7\u4F63\u5175",hp:110,weapon:"vesper",acc:.38,react:.55,armor:"vest1",loot:{a9:30,band:16,medkit:10,cash:10,watch:2},color:4867638},elite:{name:"\u81F3\u65E5\u536B\u961F",hp:140,weapon:"halcyon",acc:.46,react:.42,armor:"vest2",loot:{a556:30,medkit:14,ssd:8,goldbar:2,stim:6},color:5906196}},K0=["p9","vesper","breaker","halcyon","marrow","a9","a12","a556","a762","vest1","vest2","vest3","bag1","bag2","bag3","band","medkit","stim"],$a=1,Q0=900,j0=[2,2],tp=[4,1];var p_=Date.now()%1e6,m_=()=>"i"+(p_++).toString(36);function cn(i,t={}){let e=qt[i];if(!e)throw new Error("unknown item "+i);let n={id:m_(),key:i,rot:!1};return e.stack&&(n.qty=e.stack),e.type==="weapon"&&(n.mag=On[e.weapon].mag),e.type==="armor"&&(n.dur=e.armor.dur),Object.assign(n,t)}var Le=i=>qt[i.key],Qi=i=>i.rot?Le(i).h:Le(i).w,Ks=i=>i.rot?Le(i).w:Le(i).h;function Si(i){let t=Le(i),e=t.value;return t.stack&&(e=t.value*(i.qty||1)),t.type==="armor"&&(e=Math.round(t.value*(.35+.65*(i.dur/t.armor.dur)))),Math.round(e)}function Di(i,t){return{w:i,h:t,items:[]}}function Ya(i,t,e,n,s,r){if(n<0||s<0||n+t>i.w||s+e>i.h)return!1;for(let a of i.items){if(a.item===r)continue;let o=Qi(a.item),l=Ks(a.item);if(n<a.x+o&&n+t>a.x&&s<a.y+l&&s+e>a.y)return!1}return!0}function Za(i,t,e,n){i.items.push({item:t,x:e,y:n})}function ni(i,t){let e=i.items.findIndex(n=>n.item===t);return e>=0&&i.items.splice(e,1),e>=0}function ep(i,t){return i.items.find(e=>e.item===t)}function g_(i,t){for(let e of[t.rot,!t.rot]){let n=Le(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Ya(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}function Ie(i,t){let e=Le(t);if(e.stack)for(let s of i.items){if(s.item.key!==t.key)continue;let r=e.stack-s.item.qty;if(r<=0)continue;let a=Math.min(r,t.qty);if(s.item.qty+=a,t.qty-=a,t.qty<=0)return!0}let n=g_(i,t);return n?(t.rot=n.rot,Za(i,t,n.x,n.y),!0):!1}function wi(i){return i.items.reduce((t,e)=>t+Si(e.item),0)}function yc(i,t){let e=0;for(let n of i)for(let s of n.items){let r=Le(s.item);r.type==="ammo"&&r.caliber===t&&(e+=s.item.qty)}return e}function np(i,t,e){let n=0;for(let s of i)for(let r of[...s.items]){let a=Le(r.item);if(a.type!=="ammo"||a.caliber!==t)continue;let o=Math.min(e-n,r.item.qty);if(r.item.qty-=o,n+=o,r.item.qty<=0&&ni(s,r.item),n>=e)return n}return n}function ip(i,t){let e=Object.keys(i),n=0;for(let r of e)n+=i[r];let s=t()*n;for(let r of e)if(s-=i[r],s<=0)return r;return e[e.length-1]}function sp(i,t=Math.random,e=0){let n=qa[i],s=Di(n.grid[0],n.grid[1]),r=n.rolls[0]+Math.floor(t()*(n.rolls[1]-n.rolls[0]+1+e));for(let a=0;a<r;a++){let o=ip(n.table,t),l=cn(o);qt[o].stack&&(l.qty=Math.max(1,Math.round(qt[o].stack*(.25+t()*.5)))),qt[o].type==="weapon"&&(l.mag=Math.floor(t()*l.mag)),qt[o].type==="armor"&&(l.dur=Math.round(l.dur*(.4+t()*.6))),Ie(s,l)}return s}function rp(i,t,e=Math.random){let n=[];for(let s=0;s<t;s++){let r=ip(i,e),a=cn(r);qt[r].stack&&(a.qty=Math.max(1,Math.round(qt[r].stack*(.2+e()*.5)))),n.push(a)}return n}var ap="gh-extract-save-v1",x_=10,ku=30;function Ou(){return{primary:null,sidearm:null,armor:null,backpack:null,pockets:Di(...tp),secure:Di(...j0)}}function bn(i){return i?(i.grid||(i.grid=Di(...qt[i.key].grid)),i.grid):null}function y_(){let i={money:25e3,stash:Di(x_,ku),loadout:Ou(),stats:{raids:0,extracts:0,deaths:0,kills:0,earned:0,best:0}};i.loadout.sidearm=cn("p9"),i.loadout.backpack=cn("bag1");let t=cn("a9");t.qty=45,Ie(i.loadout.pockets,t),Ie(i.loadout.pockets,cn("band")),Ie(i.stash,cn("vesper"));let e=cn("a9");return Ie(i.stash,e),Ie(i.stash,cn("medkit")),i}var Qs=null;function op(){try{let i=localStorage.getItem(ap);if(i)return Qs=JSON.parse(i),v_(Qs),Qs}catch{}return Qs||(Qs=y_()),Qs}function Ms(i){Qs=i;try{localStorage.setItem(ap,JSON.stringify(i))}catch{}}function v_(i){let t=e=>{e&&(e.items=e.items.filter(n=>qt[n.item.key]))};t(i.stash),t(i.loadout.pockets),t(i.loadout.secure);for(let e of["primary","sidearm","armor","backpack"])i.loadout[e]&&!qt[i.loadout[e].key]&&(i.loadout[e]=null);i.loadout.backpack&&t(bn(i.loadout.backpack)),i.stash.h<ku&&(i.stash.h=ku)}function lp(i){let t=i.loadout;t.sidearm||(t.sidearm=cn("p9"));let e=cn("a9");e.qty=30,Ie(t.pockets,e),Ie(t.pockets,cn("band"))}function __(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bu={lobby:{name:"\u7A7A\u4E2D\u5927\u5802",floor:13616046,hard:2},suite:{name:"\u603B\u7EDF\u5957\u623F",floor:9071186},room:{name:"\u5BA2\u623F",floor:10257512},bar:{name:"\u65E5\u843D\u9152\u5ECA",floor:5192236,hard:1},kitchen:{name:"\u540E\u53A8",floor:12172472,hard:3},gallery:{name:"\u827A\u672F\u957F\u5ECA",floor:14209734,hard:2},office:{name:"\u7ECF\u7406\u529E\u516C\u5BA4",floor:7105124},security:{name:"\u5B89\u4FDD\u5BA4",floor:6120040},clinic:{name:"\u533B\u52A1\u5BA4",floor:13226962,hard:3},vault:{name:"\u8D35\u5BBE\u91D1\u5E93",floor:9076856,hard:2},dome:{name:"\u4E2D\u592E\u6570\u636E\u7A79\u9876",floor:1977131,hard:2},server:{name:"\u91CF\u5B50\u673A\u623F",floor:1712676,hard:3},bridge:{name:"\u73BB\u7483\u8FDE\u5ECA",floor:2239532,hard:2},lab:{name:"\u795E\u7ECF\u5B9E\u9A8C\u5BA4",floor:2503218,hard:3}};function vc(i,t="solstice"){let e=t==="matrix",n=__(i),s=(R,G)=>R+Math.floor(n()*(G-R+1)),r=new Uint8Array(2116).fill(1),a=(R,G)=>R<0||G<0||R>=46||G>=46?1:r[G*46+R],o=(R,G,O)=>{R>0&&G>0&&R<45&&G<45&&(r[G*46+R]=O)},l=new Uint32Array(2116).fill(e?1713190:8006434),c=new Uint8Array(2116).fill(e?2:0),u=[];(function R(G,O,q,K,k){let Q=q>=14,F=K>=14;if(k>4||!Q&&!F||k>2&&n()<.18){u.push({x:G,y:O,w:q,h:K});return}if(Q&&(!F||q>K?!0:n()<.5)){let tt=s(6,q-7);R(G,O,tt,K,k+1),R(G+tt,O,q-tt,K,k+1)}else{let tt=s(6,K-7);R(G,O,q,tt,k+1),R(G,O+tt,q,K-tt,k+1)}})(1,1,44,44,0);let h=u.map((R,G)=>{let O=Math.max(4,R.w-s(2,3)),q=Math.max(4,R.h-s(2,3)),K=R.x+1+Math.floor(n()*Math.max(1,R.w-O-1)),k=R.y+1+Math.floor(n()*Math.max(1,R.h-q-1));return{id:G,x:K,y:k,w:O,h:q,cx:K+O/2,cy:k+q/2}});for(let R of h)for(let G=R.y;G<R.y+R.h;G++)for(let O=R.x;O<R.x+R.w;O++)o(O,G,0);let m=(R,G)=>{let O=Math.floor(R.cx),q=Math.floor(R.cy),K=Math.floor(G.cx),k=Math.floor(G.cy),Q=n()<.5,F=(Z,tt)=>{for(let ot=0;ot<2;ot++)for(let lt=0;lt<2;lt++)a(Z+lt,tt+ot)===1&&(o(Z+lt,tt+ot,0),l[(tt+ot)*46+Z+lt]=e?1713190:8006434,c[(tt+ot)*46+Z+lt]=e?2:0)};if(Q){for(;O!==K;)F(O,q),O+=Math.sign(K-O);for(;q!==k;)F(O,q),q+=Math.sign(k-q)}else{for(;q!==k;)F(O,q),q+=Math.sign(k-q);for(;O!==K;)F(O,q),O+=Math.sign(K-O)}F(O,q)},p=[...h].sort((R,G)=>R.cx+R.cy*.7-(G.cx+G.cy*.7));for(let R=1;R<p.length;R++)m(p[R-1],p[R]);for(let R=0;R<3;R++){let G=h[s(0,h.length-1)],O=h[s(0,h.length-1)];G!==O&&m(G,O)}let d=[...h].sort((R,G)=>G.w*G.h-R.w*R.h);d[0].type=e?"dome":"lobby";let x=e?["server","bridge","lab","gallery","office","security","vault"]:["suite","bar","kitchen","gallery","office","security","clinic","vault"],f=d.slice(1);f.sort((R,G)=>R.w*R.h-G.w*G.h),f[0].type="vault";for(let R of f.slice(1))R.type=x.length>1&&n()<.7?x.splice(s(0,x.length-2),1)[0]:e?"bridge":"room";let g={gallery:"\u8D5B\u535A\u5C55\u5385",office:"\u67B6\u6784\u5E08\u6697\u5BA4",security:"\u77E9\u9635\u5B89\u4FDD\u5BA4",vault:"\u6838\u5FC3\u91D1\u5E93"};for(let R of h){R.type||(R.type=e?"bridge":"room"),R.type==="vault"&&R!==f[0]&&(R.type=e?"server":"room"),R.name=e&&g[R.type]||Bu[R.type].name;for(let G=R.y;G<R.y+R.h;G++)for(let O=R.x;O<R.x+R.w;O++)l[G*46+O]=Bu[R.type].floor,c[G*46+O]=Bu[R.type].hard??(e?2:0)}let y=[],_=[],b=R=>{let G=[];for(let O=R.y;O<R.y+R.h;O++)for(let q=R.x;q<R.x+R.w;q++){if(a(q,O)!==0)continue;let K=a(q,O-1)===1,k=a(q,O+1)===1,Q=a(q-1,O)===1,F=a(q+1,O)===1;if(!(K||k||Q||F))continue;let Z=!1;for(let tt=-1;tt<=1;tt++)for(let ot=-1;ot<=1;ot++){let lt=q+ot,Ct=O+tt;(lt<R.x||Ct<R.y||lt>=R.x+R.w||Ct>=R.y+R.h)&&a(lt,Ct)===0&&(Z=!0)}Z||G.push({x:q,y:O,face:K?0:k?2:Q?3:1})}return G},E=R=>R.length?R.splice(s(0,R.length-1),1)[0]:null,M=e?{dome:["cybercase","serverrack","terminal"],server:["serverrack","serverrack","terminal"],bridge:["terminal","cybercase","medbox"],lab:["medbox","terminal","serverrack"],gallery:["cybercase","cybercase","terminal"],office:["terminal","safe","serverrack"],security:["weaponcase","weaponcase","terminal","medbox"],vault:["cybercase","safe","serverrack"]}:{lobby:["suitcase","suitcase","drawer"],suite:["safe","suitcase","minibar","drawer"],room:["suitcase","drawer","minibar"],bar:["minibar","minibar","drawer"],kitchen:["drawer","medbox","minibar"],gallery:["gallery","gallery","drawer"],office:["pc","safe","drawer"],security:["weaponcase","weaponcase","pc","medbox"],clinic:["medbox","medbox","drawer"],vault:["safe","safe","gallery"]},v=e?{dome:["pillar","plinth","bench","serverbank"],server:["serverbank","pillar","desk"],bridge:["pillar","plinth","bench"],lab:["desk","serverbank","locker"],gallery:["plinth","plinth","bench"],office:["desk","serverbank"],security:["desk","locker"],vault:["pillar","plinth","serverbank"]}:{lobby:["sofa","planter","pillar","table"],suite:["bed","sofa","shelf"],room:["bed","table"],bar:["counter","stool","table"],kitchen:["counter","counter","shelf"],gallery:["plinth","plinth"],office:["desk","shelf"],security:["desk","locker"],clinic:["bed","locker"],vault:["shelf"]};for(let R of h){let G=b(R),O=Math.min(M[R.type].length,1+Math.floor(R.w*R.h/22));for(let K=0;K<O;K++){let k=E(G);if(!k)break;o(k.x,k.y,3),_.push({x:k.x,y:k.y,face:k.face,kind:M[R.type][K%M[R.type].length],room:R.id})}let q=Math.floor(R.w*R.h/16);for(let K=0;K<q;K++){let k=v[R.type][s(0,v[R.type].length-1)],Q=k==="pillar"||k==="shelf"||k==="locker"||k==="serverbank",F;if(k==="pillar"||k==="plinth"||k==="table"||k==="sofa"||k==="stool"||k==="planter"){let Z=s(R.x+1,R.x+R.w-2),tt=s(R.y+1,R.y+R.h-2);if(a(Z,tt)!==0)continue;F={x:Z,y:tt,face:s(0,3)}}else F=E(G);F&&(o(F.x,F.y,Q?2:3),y.push({x:F.x,y:F.y,face:F.face,kind:k,tall:Q}))}}b_(r,y,_,a);let S=e?["\u4E1C\u4FA7\u78C1\u60AC\u6D6E\u68AF","\u51B7\u5374\u5854\u7AD6\u4E95","\u9876\u5C42\u65E0\u4EBA\u673A\u576A","\u5730\u4E0B\u5149\u7EA4\u901A\u9053","\u73BB\u7483\u5929\u6865\u7D22\u964D\u70B9"]:["\u897F\u4FA7\u6D88\u9632\u68AF","\u8D27\u8FD0\u7535\u68AF","\u5C4B\u9876\u76F4\u5347\u673A\u576A","\u540E\u53A8\u5783\u573E\u901A\u9053","\u89C2\u666F\u53F0\u7EF3\u964D\u70B9"],P=[];for(let R=1;R<45;R++)for(let G=1;G<45;G++)a(G,R)===0&&P.push({x:G,y:R});let A=R=>Math.min(R.x,R.y,45-R.x,45-R.y),I=P.filter(R=>A(R)<7&&a(R.x+1,R.y)===0&&a(R.x,R.y+1)===0&&a(R.x+1,R.y+1)===0),N=[];for(let R=0;R<4&&I.length;R++){let G=null,O=-1;for(let q=0;q<60;q++){let K=I[s(0,I.length-1)],k=99;for(let Q of N)k=Math.min(k,Math.hypot(Q.x-K.x,Q.y-K.y));k>O&&(O=k,G=K)}N.push({x:G.x+1,y:G.y+1,name:S[R],active:!0})}let H=[...N].sort(()=>n()-.5).slice(0,Math.max(0,N.length-2));for(let R of H)R.active=!1;let L=N.filter(R=>R.active),V=null,W=-1;for(let R=0;R<200;R++){let G=P[s(0,P.length-1)],O=99;for(let q of L)O=Math.min(O,Math.hypot(q.x-G.x,q.y-G.y));O>W&&a(G.x,G.y)===0&&(W=O,V=G)}return{seed:i,theme:t,g:r,at:a,floorCol:l,floorHard:c,rooms:h,props:y,containers:_,extracts:N,spawn:V,floorCells:P,rng:n}}function b_(i,t,e,n){let s=new Uint8Array(2116),r=-1;for(let o=0;o<2116;o++)if(i[o]===0){r=o;break}let a=()=>{let o=0;for(let l=0;l<2116;l++)i[l]===0&&o++;return o};for(let o=0;o<6;o++){s.fill(0);let l=[r];s[r]=1;let c=1;for(;l.length;){let h=l.pop(),m=h%46,p=h/46|0;for(let[d,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=(p+x)*46+m+d;!s[f]&&i[f]===0&&(s[f]=1,c++,l.push(f))}}if(c===a())return;let u=!1;for(let h=t.length-1;h>=0;h--){let m=t[h],p=m.y*46+m.x,d=!1,x=!1;for(let[f,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(m.y+g)*46+m.x+f;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,t.splice(h,1),u=!0)}if(!u)for(let h=e.length-1;h>=0;h--){let m=e[h],p=m.y*46+m.x,d=!1,x=!1;for(let[f,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=(m.y+g)*46+m.x+f;i[y]===0&&(s[y]?d=!0:x=!0)}d&&x&&(i[p]=0,e.splice(h,1),u=!0)}if(!u)return}}var ii=i=>i!==0;function M_(i,t,e,n,s,r,a,o){let l=-1/0,c=1/0;for(let[u,h,m,p]of[[i,e,s,a],[t,n,r,o]]){if(Math.abs(h)<1e-9){if(u<m||u>p)return-1;continue}let d=(m-u)/h,x=(p-u)/h;if(d>x&&([d,x]=[x,d]),l=Math.max(l,d),c=Math.min(c,x),l>c)return-1}return c<0?-1:Math.max(0,l)}function zu(i,t,e,n,s,r){let a=Math.floor(t/2),o=Math.floor(e/2),l=n>0?1:-1,c=s>0?1:-1,u=Math.abs(2/(n||1e-9)),h=Math.abs(2/(s||1e-9)),m=(n>0?(a+1)*2-t:t-a*2)/Math.abs(n||1e-9),p=(s>0?(o+1)*2-e:e-o*2)/Math.abs(s||1e-9),d=0,x=r,f=(g,y)=>{let _=i.colGrid&&g>=0&&y>=0&&g<46&&y<46?i.colGrid[y*46+g]:null;if(_)for(let b of _){if(!b.tall)continue;let E=M_(t,e,n,s,b.x0,b.z0,b.x1,b.z1);E>=0&&E<x&&(x=E)}};for(i.at(a,o)===2&&f(a,o);d<x&&(m<p?(d=m,m+=u,a+=l):(d=p,p+=h,o+=c),!(d>=x));){let g=i.at(a,o);if(g===1)return Math.min(d,x);if(g===2){if(!i.colGrid)return Math.min(d,x);f(a,o)}}return x}function Ja(i,t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<.01?!0:zu(i,t,e,r/o,a/o,o)>=o-.05}function cp(i,t,e,n,s){if(ii(i.at(n,s))){let x=null,f=1e9;for(let g=-2;g<=2;g++)for(let y=-2;y<=2;y++)if(!ii(i.at(n+y,s+g))){let _=y*y+g*g;_<f&&(f=_,x=[n+y,s+g])}if(!x)return null;[n,s]=x}let r=[],a=new Float32Array(2116).fill(1e9),o=new Int32Array(2116).fill(-1),l=new Uint8Array(2116),c=e*46+t,u=s*46+n;a[c]=0;let h=x=>{let f=x%46,g=x/46|0,y=Math.abs(f-n),_=Math.abs(g-s);return Math.max(y,_)+.41*Math.min(y,_)};r.push([h(c),c]);let m=0;for(;r.length&&m++<4e3;){let x=0;for(let _=1;_<r.length;_++)r[_][0]<r[x][0]&&(x=_);let[,f]=r.splice(x,1)[0];if(f===u)break;if(l[f])continue;l[f]=1;let g=f%46,y=f/46|0;for(let _=-1;_<=1;_++)for(let b=-1;b<=1;b++){if(!b&&!_)continue;let E=g+b,M=y+_;if(ii(i.at(E,M))||b&&_&&(ii(i.at(g+b,y))||ii(i.at(g,y+_))))continue;let v=M*46+E,S=a[f]+(b&&_?1.414:1);S<a[v]&&(a[v]=S,o[v]=f,r.push([S+h(v),v]))}}if(o[u]<0&&c!==u)return null;let p=[],d=u;for(;d!==c&&d>=0;)p.push([(d%46+.5)*2,((d/46|0)+.5)*2]),d=o[d];return p.reverse()}function Ka(i,t,e){let n=Math.floor(t/2),s=Math.floor(e/2);for(let r of i.rooms)if(n>=r.x&&s>=r.y&&n<r.x+r.w&&s<r.y+r.h)return r;return null}function Ss(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],m=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[m].attributes.position.count}l.setIndex(h)}for(let u in r){let h=hp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][m]);let d=hp(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function hp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let m=0,p=u.count;m<p;m++)for(let d=0;d<e;d++){let x=u.getComponent(m,d);o.setComponent(m+h,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Qa=new D;function ci(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(t),Qa[n]=0,Qa.normalize();let c=.5*a/(a+o),u=1-Qa.angleTo(i)/l;return Math.sign(Qa[e])===1?u*c:o/(a+o)+c+c*(1-u)}var ws=class i extends je{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,x=new D,f=.5/a;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,m[g+0]=c.x,m[g+1]=c.y,m[g+2]=c.z,Math.floor(g/d)){case 0:x.set(1,0,0),p[y+0]=ci(x,c,"z","y",r,n),p[y+1]=1-ci(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-ci(x,c,"z","y",r,n),p[y+1]=1-ci(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-ci(x,c,"x","z",r,t),p[y+1]=ci(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-ci(x,c,"x","z",r,t),p[y+1]=1-ci(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-ci(x,c,"x","y",r,t),p[y+1]=1-ci(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=ci(x,c,"x","y",r,t),p[y+1]=1-ci(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function qn(i,{blur:t=1,dots:e=0,fn:n=null,mix:s=1}={}){let r=new Float32Array(i*i);if(e)for(let l=0;l<e;l++)r[(Math.random()*i|0)*i+(Math.random()*i|0)]=1;else for(let l=0;l<r.length;l++)r[l]=Math.random();for(let l=0;l<t;l++){let c=new Float32Array(r.length);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let m=0;for(let p=-1;p<=1;p++)for(let d=-1;d<=1;d++)m+=r[(u+p+i)%i*i+(h+d+i)%i];c[u*i+h]=m/9}r=c}if(n)for(let l=0;l<i;l++)for(let c=0;c<i;c++)r[l*i+c]=r[l*i+c]*(1-s)+n(c,l)*s+r[l*i+c]*.25;let a=1e9,o=-1e9;for(let l of r)l<a&&(a=l),l>o&&(o=l);for(let l=0;l<r.length;l++)r[l]=(r[l]-a)/(o-a||1);return r}function up(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i);for(let o=0;o<i*i;o++){let l=t(o);a.data[o*4]=l[0],a.data[o*4+1]=l[1],a.data[o*4+2]=l[2],a.data[o*4+3]=255}return r.putImageData(a,0,0),In(s,e,n)}function In(i,t=1,e=!1){let n=new oi(i);return n.wrapS=n.wrapT=us,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=qe),n}function Bn(i,t,e=2,n=1){return up(t,s=>{let r=s%t,a=s/t|0,o=i[a*t+(r+1)%t]-i[a*t+(r-1+t)%t],l=i[(a+1)%t*t+r]-i[(a-1+t)%t*t+r],c=-o*e,u=-l*e,h=Math.hypot(c,u,1);return[(c/h*.5+.5)*255,(u/h*.5+.5)*255,(1/h*.5+.5)*255]},n)}function Es(i,t,e,n,s=1){return up(t,r=>{let a=Math.max(.02,Math.min(1,e+(i[r]-.5)*n))*255;return[a,a,a]},s)}function Fr(i,t,e,n=1){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),In(s,n,!0)}var Ni=ut,_c=null;function Wu(){if(_c)return _c;let i=128,t=qn(i,{blur:1}),e=qn(i,{blur:1,dots:2600}),n=qn(i,{blur:0,fn:(f,g)=>(Math.sin(f*Math.PI/2)*.5+.5)*(Math.sin(g*Math.PI/2+(f>>1&1)*Math.PI)*.5+.5),mix:.75}),s=Bn(t,i,.7,30),r=Es(t,i,.55,.16,30),a=Bn(e,i,3,26),o=Es(e,i,.8,.2,26),l=Bn(n,i,2.2,40),c=Fr(256,256,(f,g,y)=>{f.fillStyle="#5b3420",f.fillRect(0,0,g,y);for(let _=0;_<90;_++){let b=Math.random()*y,E=2+Math.random()*5,M=.01+Math.random()*.02,v=Math.random()*6;f.strokeStyle=`rgba(${Math.random()<.5?"30,14,6":"120,72,40"},${.15+Math.random()*.3})`,f.lineWidth=.6+Math.random()*1.8,f.beginPath();for(let S=0;S<=g;S+=4)f.lineTo(S,b+Math.sin(S*M+v)*E);f.stroke()}},7),u=Fr(256,256,(f,g,y)=>{f.fillStyle="#272d35",f.fillRect(0,0,g,y);let _=["#1b2026","#3d4752","#4e5954","#14171c","#2f3740"];for(let b=0;b<80;b++){f.fillStyle=_[b%_.length],f.globalAlpha=.88,f.beginPath();let E=Math.random()*g,M=Math.random()*y,v=8+Math.random()*22;for(let S=0;S<9;S++){let P=S/9*6.283,A=v*(.5+Math.random()*.6);f.lineTo(E+Math.cos(P)*A*1.4,M+Math.sin(P)*A)}f.fill()}f.globalAlpha=1},5),h=Fr(256,256,(f,g,y)=>{f.fillStyle="#4e5258",f.fillRect(0,0,g,y),f.strokeStyle="rgba(20,22,25,0.35)",f.lineWidth=2;for(let _=0;_<y;_+=64)f.beginPath(),f.moveTo(0,_),f.lineTo(g,_),f.stroke();for(let _=0;_<g;_+=64)f.beginPath(),f.moveTo(_,0),f.lineTo(_,y),f.stroke();f.strokeStyle="#c4c9cf",f.lineWidth=2,f.setLineDash([7,5]);for(let _=14;_<y;_+=64)f.beginPath(),f.moveTo(4,_),f.lineTo(g-4,_),f.stroke();for(let _=14;_<g;_+=64)f.beginPath(),f.moveTo(_,4),f.lineTo(_,y-4),f.stroke();f.setLineDash([])},6),m=Fr(128,128,(f,g,y)=>{f.fillStyle="#040a0b",f.fillRect(0,0,g,y),f.strokeStyle="#44e6d2",f.lineWidth=2.2,f.beginPath(),f.arc(64,64,54,0,7),f.stroke(),f.strokeStyle="rgba(68,230,210,0.28)",f.lineWidth=1.2,f.beginPath(),f.arc(64,64,42,0,7),f.stroke();for(let _=0;_<12;_++){let b=_*Math.PI/6;f.strokeStyle=_%3===0?"#7ef2e2":"#257a72",f.lineWidth=_%3===0?2.2:1.2,f.beginPath(),f.moveTo(64+Math.cos(b)*44,64+Math.sin(b)*44),f.lineTo(64+Math.cos(b)*51,64+Math.sin(b)*51),f.stroke()}f.strokeStyle="#8af5e6",f.lineWidth=2.5,f.lineCap="round",f.beginPath(),f.moveTo(64,64),f.lineTo(64,34),f.stroke(),f.beginPath(),f.moveTo(64,64),f.lineTo(88,76),f.stroke(),f.fillStyle="#44e6d2",f.beginPath(),f.arc(64,64,3.5,0,7),f.fill()},1);m.wrapS=m.wrapT=Un,m.repeat.set(1,1);let p=Fr(128,64,(f,g,y)=>{f.fillStyle="#1e2024",f.fillRect(0,0,g,y),f.strokeStyle="#363a42",f.lineWidth=2,f.strokeRect(2,2,g-4,y-4),f.fillStyle="#e2e6ec",f.font="bold 20px sans-serif",f.textAlign="center",f.fillText("GH-HOLO",g/2,30),f.font="bold 13px monospace",f.fillStyle="#aeb6c2",f.fillText("UP \u25B8  |  R \u25B8",g/2,50)},1);p.wrapS=p.wrapT=Un,p.repeat.set(1,1);let d=f=>new pn(f),x=f=>d({color:f,metalness:.05,roughness:.88,roughnessMap:o,normalMap:a,normalScale:new Ni(.45,.45)});return _c={steel:d({color:1842722,metalness:.88,roughness:.6,roughnessMap:r,normalMap:s,normalScale:new Ni(.25,.25)}),alum:d({color:2369324,metalness:.78,roughness:.66,roughnessMap:r,normalMap:s,normalScale:new Ni(.18,.18)}),alumD:d({color:2961462,metalness:.76,roughness:.44,side:vn}),poly:x(2237480),tan:x(9205592),odg:x(4935995),wood:d({map:c,roughness:.5,metalness:0,normalMap:s,normalScale:new Ni(.15,.15)}),rubber:d({color:1447705,roughness:.92}),brass:d({color:13145662,metalness:1,roughness:.28}),hull:d({color:9182488,roughness:.42}),bore:d({color:394758,roughness:.9}),glass:d({color:793122,metalness:1,roughness:.04}),clear:d({color:8037566,metalness:.92,roughness:.04,transparent:!0,opacity:.18,depthWrite:!1}),glove:d({map:h,color:11580602,roughness:.88,normalMap:l,normalScale:new Ni(.55,.55)}),gloveD:d({color:2763824,roughness:.8,normalMap:l,normalScale:new Ni(.35,.35)}),sleeve:d({map:u,roughness:.94,normalMap:l,normalScale:new Ni(.65,.65)}),lcd:d({map:m,emissiveMap:m,emissive:5304536,emissiveIntensity:.72,roughness:.14}),opticLabel:d({map:p,roughness:.45,metalness:.5}),dot:new Me({color:16722458}),trit:new Me({color:11075440})},_c}function Ge(i,t,e=.0025,n=null,s=6){let r=new Ar(i.map(l=>new Ni(l[0],l[1])));if(n)for(let l of n)r.holes.push(new Bs(l.map(c=>new Ni(c[0],c[1]))));let a=Math.max(5e-4,t-2*e),o=new Ea(r,{depth:a,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:s});return o.rotateY(Math.PI/2),o.translate(-a/2,0,0),o}function de(i,t,e=16,n=i){let s=new kn(n,i,t,e);return s.rotateX(-Math.PI/2),s.translate(0,0,-t/2),s}function Hu(i,t=24){let e=new Hs(i.map(n=>new Ni(n[0],n[1])),t);return e.rotateX(-Math.PI/2),e}var he=(i,t,e)=>new je(i,t,e),Ln=(i,t,e,n=.004)=>new ws(i,t,e,2,Math.min(n,i/2.05,t/2.05,e/2.05)),S_=(i,t)=>new ks(i,t,4,10);function Ei(i,t,e,n,s,r=.0032){return nt(i,de(r,.003,10),t.steel,e,n,s,0,Math.PI/2)}function Gu(i,t,e,n){nt(i,Ln(.024,.009,.028,.002),t.alum,0,n,e),nt(i,Ln(.022,.006,.022,.002),t.steel,0,n+.0065,e-.002),nt(i,he(.008,.004,.006),t.bore,0,n+.008,e-.006)}function nt(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new Ht(t,e);return c.position.set(n,s,-r),c.rotation.set(a,o,l),i.add(c),c}function Ti(i,t,e,n,s){let r=new D(t[0],t[1],-t[2]),o=new D(e[0],e[1],-e[2]).clone().sub(r),l=o.length(),c=new Ht(S_(n,Math.max(.001,l)),s);return c.position.copy(r).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(c),c}function ja(i,t,e,n,s,r=.021){nt(i,he(r*.8,.005,n-e),t.alum,0,s+.0025,(e+n)/2);for(let a=e+.004;a<n-.003;a+=.01)nt(i,he(r,.0035,.0052),t.alum,0,s+.0062,a)}function dp(i,t,e,n,s,r=8){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,u=s*c*c;a.push([i+u,e-n*c]),o.push([t+u*.9,e-n*c*.985])}return[...a,...o.reverse()]}function to(i,t,e,n,s,r,a){let o=[[n,r],[s,r],[s+.002,r-.006],[s-.004,a],[n-.004,a],[n-.006,a+.008]],l=[[n+.004,r-.002],[s-.004,r-.002],[s-.006,a+.005],[n,a+.005]];nt(i,Ge(o,.009,.0015,[l]),e),nt(i,he(.006,.018,.005),t.steel,0,r-.011,(n+s)/2-.004,-.25)}function w_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s)),l,c;r>=a&&r>=o?(l=t.getZ(s),c=t.getY(s)):a>=o?(l=t.getZ(s),c=t.getX(s)):(l=t.getX(s),c=t.getY(s)),n[s*2]=l,n[s*2+1]=c}i.setAttribute("uv",new Ee(n,2))}function Xu(i){let t=new Map;for(let e of[...i.children])if(e.isMesh&&!e.userData.keep){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.clearGroups();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);w_(n),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}else e.isGroup&&Xu(e);for(let[e,n]of t){let s=Ss(n);n.forEach(r=>r.dispose()),i.add(new Ht(s,e))}}var hi=(i,t,e)=>{let n=new ke;return n.name=t,i.add(n),e[t]=n,n};function eo(i,t,e,n,s,r){let a=new D(t[0],t[1],-t[2]),o=new D(e[0],e[1],-e[2]),l=s.isObject3D?s:new Ht(s,r);return l.position.lerpVectors(a,o,n),l.quaternion.setFromUnitVectors(new D(0,0,1),o.sub(a).normalize()),i.add(l),l}function qu(i,t,e,n,s){let r=new D(e[0],e[1],-e[2]),o=new D(n[0],n[1],-n[2]).clone().sub(r),l=o.length(),c=new kn(s*1.18,s*.88,l,18,16,!1),u=c.attributes.position;for(let m=0;m<u.count;m++){let p=u.getX(m),d=u.getY(m),x=u.getZ(m),f=(d+l*.5)/l;if(Math.hypot(p,x)>1e-4){let y=Math.atan2(x,p),_=Math.min(1,f/.14)*Math.min(1,(1-f)/.08),E=1+(Math.sin(y*2+f*13)*.08+Math.sin(y*3-f*9)*.045)*_;u.setX(m,p*E),u.setZ(m,x*E)}}c.computeVertexNormals();let h=new Ht(c,t.sleeve);h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(h),eo(i,e,n,.08,new Vn(s*.94,s*.22,6,16),t.sleeve)}function fp(i,t,e,n){let s=eo(i,e,n,.11,new ke,null);s.add(new Ht(new Vn(.032,.0055,6,18),t.rubber));for(let u of[-.008,.008]){let h=new Ht(new Vn(.0335,.0022,5,16),t.rubber);h.position.z=u,s.add(h)}let r=new ke;s.add(r);let a=new Ht(new kn(.022,.023,.011,24),t.alum);a.position.y=.036,r.add(a);let o=new Ht(new Vn(.0195,.0026,8,24),t.steel);o.rotation.x=Math.PI/2,o.position.y=.0415,r.add(o);for(let u of[-.022,.022]){let h=new Ht(he(.004,.005,.007),t.steel);h.position.set(u,.036,.007),r.add(h)}let l=new Ht(new Os(.018,24),t.lcd);l.rotation.x=-Math.PI/2,l.position.y=.0422,l.userData.keep=!0,r.add(l);let c=new Ht(new Os(.0185,24),t.clear);c.rotation.x=-Math.PI/2,c.position.y=.0432,c.userData.keep=!0,r.add(c),r.rotation.z=.55}function E_(i,t,[e,n],s=.32,r=-.035){let a=new ke;a.position.set(0,n,-e),a.rotation.x=-s,i.add(a),nt(a,Ln(.022,.09,.07,.007),t.glove,.024,0,.004);for(let o=0;o<3;o++)Ti(a,[.026,-.008-o*.022,.03],[-.02,-.008-o*.022,.036],.0095,t.glove);Ti(a,[.022,.03,-.035],[.024,.034,.02],.011,t.glove),Ti(a,[-.018,.026,-.01],[-.02,.03,.035],.009,t.glove),Ti(i,[.02,r+.004,e+.025],[.016,r,e+.062],.0085,t.glove),nt(a,Ln(.008,.055,.04,.003),t.gloveD,.037,.004,.006);for(let o=0;o<3;o++)nt(a,Ln(.006,.014,.012,.002),t.gloveD,.031,-.008-o*.022,-.03);qu(i,t,[.03,n-.05,e-.035],[.12,n-.25,e-.44],.036),Ti(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.031,t.glove),eo(i,[.028,n-.045,e-.03],[.05,n-.1,e-.12],.75,new Vn(.031,.007,6,14),t.gloveD)}function T_(i,t,[e,n],s=.024){nt(i,Ln(.05,.022,.075,.007),t.glove,-.006,n-.006,e);for(let r=0;r<4;r++)Ti(i,[.022,n-.004,e+.03-r*.02],[s+.004,n+s*1.2,e+.026-r*.021],.0085,t.glove);Ti(i,[-.026,n+.002,e-.022],[-s-.002,n+s*1.35,e+.038],.0095,t.glove),nt(i,Ln(.042,.008,.05,.003),t.gloveD,-.006,n-.019,e),qu(i,t,[-.02,n-.02,e-.04],[-.21,n-.21,e-.4],.036),Ti(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.029,t.glove),eo(i,[-.012,n-.014,e-.03],[-.05,n-.05,e-.11],.78,new Vn(.029,.0065,6,14),t.gloveD),fp(i,t,[-.05,n-.05,e-.11],[-.21,n-.21,e-.4])}function A_(i,t,[e,n],s=.3){let r=new ke;r.position.set(0,n,-e),r.rotation.x=-s,i.add(r),nt(r,Ln(.02,.082,.064,.006),t.glove,-.024,-.006,.01),nt(r,Ln(.007,.05,.038,.003),t.gloveD,-.036,-.004,.008);for(let a=0;a<4;a++)Ti(r,[-.024,.014-a*.019,.036],[.022,.01-a*.019,.044],.0085,t.glove);for(let a=0;a<3;a++)nt(r,Ln(.006,.013,.011,.002),t.gloveD,-.03,.008-a*.019,.03);Ti(r,[-.022,.026,.01],[-.019,.032,.072],.009,t.glove),Ti(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.029,t.glove),eo(i,[-.026,n-.04,e-.025],[-.055,n-.09,e-.11],.78,new Vn(.029,.0065,6,14),t.gloveD),qu(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42],.035),fp(i,t,[-.055,n-.09,e-.11],[-.18,n-.25,e-.42])}var $u={p9(i,t,e){let n=hi(i,"slide",e);nt(n,Ge([[-.066,-.011],[.124,-.011],[.128,-.004],[.128,.016],[.122,.021],[-.062,.021],[-.066,.017]],.025,.002),t.steel);for(let r=0;r<7;r++)nt(n,he(.0256,.02,.0016),t.bore,0,.004,-.06+r*.0048);nt(n,he(.011,.002,.03),t.bore,.004,.0212,.04),nt(n,he(.004,.006,.005),t.steel,0,.024,.116),nt(n,new tn(.0013,6,4),t.trit,0,.0255,.1132);for(let r of[-.0065,.0065])nt(n,he(.0055,.0065,.006),t.steel,r,.0235,-.057),nt(n,new tn(.0012,6,4),t.trit,r,.025,-.0538);nt(i,de(.0066,.006),t.steel,0,.002,.123),nt(i,de(.0045,.002),t.bore,0,.002,.128),nt(i,Ge([[-.06,-.011],[.12,-.011],[.12,-.026],[.04,-.029],[-.012,-.03],[-.06,-.026]],.024,.002),t.poly);for(let r=.06;r<.115;r+=.012)nt(i,he(.0245,.003,.004),t.bore,0,-.025,r);nt(i,Ge([[-.07,-.022],[-.012,-.026],[-.034,-.128],[-.088,-.12],[-.078,-.06],[-.074,-.032],[-.082,-.024]],.029,.005),t.poly),nt(i,Ln(.004,.006,.022,.0015),t.steel,-.013,-.013,-.01),nt(i,Ln(.004,.009,.012,.0015),t.steel,-.013,-.017,.035),to(i,t,t.poly,-.012,.036,-.028,-.054);let s=hi(i,"mag",e);return nt(s,he(.031,.009,.057),t.poly,0,-.128,-.062,.12),{sightH:.0265,eyeU:-.058,eyeDist:.33,muzzleU:.13,grip:[-.045,-.062],tilt:.3,trigV:-.038,fore:null,hip:[.09,-.1,-.34]}},vesper(i,t,e){nt(i,Ge([[-.13,-.032],[.17,-.032],[.176,-.025],[.176,.022],[.166,.03],[-.12,.03],[-.13,.022]],.042,.004),t.alum),nt(i,Ge([[-.08,-.03],[.032,-.03],[.032,-.045],[-.08,-.045]],.036,.003),t.poly),nt(i,Ge([[-.077,-.04],[-.03,-.04],[-.046,-.135],[-.095,-.13],[-.086,-.07]],.03,.005),t.poly),to(i,t,t.poly,-.028,.03,-.044,-.07),nt(i,Ge([[.035,-.03],[.1,-.03],[.098,-.062],[.037,-.062]],.034,.003),t.poly);let n=hi(i,"mag",e);nt(n,Ge([[.041,-.058],[.093,-.058],[.104,-.205],[.054,-.208]],.024,.002),t.steel),nt(n,he(.028,.01,.055),t.poly,0,-.209,.079,.07),nt(i,de(.024,.12,8),t.poly,0,-.004,.176,0,0,Math.PI/8);for(let l=0;l<4;l++)nt(i,he(.0455,.005,.016),t.bore,0,-.004,.2+l*.024);nt(i,de(.008,.06),t.steel,0,0,.29),nt(i,de(.012,.036),t.steel,0,0,.35),nt(i,de(.0048,.002),t.bore,0,0,.386),ja(i,t,-.11,.165,.03),nt(i,he(.018,.016,.03),t.alum,0,.047,.025);let s=nt(i,new Ye(.024,.012),t.opticLabel,-.01,.047,.025,0,-Math.PI/2);s.userData.keep=!0,nt(i,Hu([[.0148,0],[.0185,0],[.0185,.052],[.0148,.052],[.0148,0]],28),t.alumD,0,.065,0),nt(i,de(.006,.012),t.alum,0,.087,.022,Math.PI/2),nt(i,de(.006,.012),t.alum,.024,.065,.028,0,Math.PI/2);let r=nt(i,de(.0148,.001,28),t.clear,0,.065,.05);r.userData.keep=!0;let a=nt(i,new tn(7e-4,8,6),t.dot,0,.065,.049);a.userData.keep=!0,Gu(i,t,-.088,.037);for(let l of[-.0215,.0215])Ei(i,t,l,-.018,-.015),Ei(i,t,l,-.018,.045);for(let l of[.012,-.02])nt(i,de(.005,.19),t.alum,0,l,-.31);nt(i,Ge([[-.335,-.068],[-.31,-.068],[-.31,.034],[-.335,.034]],.034,.004),t.rubber),nt(i,de(.005,.026),t.steel,-.034,.018,.14,0,Math.PI/2),nt(i,he(.002,.016,.036),t.bore,.0212,.008,.03);let o=hi(i,"bolt",e);return nt(o,he(.002,.011,.03),t.steel,.0205,.008,.03),{sightH:.065,eyeU:0,eyeDist:.2,muzzleU:.39,grip:[-.06,-.082],tilt:.28,trigV:-.052,fore:[.215,-.03],foreR:.024,magAt:[.068,-.075],hip:[.084,-.132,-.3]}},halcyon(i,t,e){nt(i,Ge([[-.105,-.006],[.125,-.006],[.125,.03],[-.1,.03],[-.105,.024]],.03,.003),t.alum),nt(i,Ge([[-.095,-.006],[.11,-.006],[.11,-.03],[.1,-.072],[.035,-.072],[.03,-.04],[-.02,-.04],[-.07,-.035],[-.095,-.02]],.028,.003),t.alum),nt(i,Ge([[-.06,-.035],[-.025,-.04],[-.043,-.13],[-.088,-.125],[-.076,-.07]],.03,.005),t.tan),to(i,t,t.alum,-.025,.03,-.038,-.062);let n=hi(i,"mag",e);nt(n,Ge(dp(.097,.041,-.066,.175,.05),.024,.003),t.tan);for(let c=0;c<4;c++)nt(n,he(.0245,.004,.05),t.bore,0,-.1-c*.03,.072+.05*Math.pow((.034+c*.03)/.175,2),.05+c*.08);nt(i,de(.015,.17),t.alum,0,.004,-.27),nt(i,Ge([[-.355,-.074],[-.31,-.074],[-.2,-.022],[-.17,-.02],[-.17,.028],[-.2,.034],[-.355,.04]],.04,.005),t.tan),nt(i,he(.042,.118,.012),t.rubber,0,-.017,-.36),nt(i,de(.025,.3,8),t.alum,0,.002,.125,0,0,Math.PI/8);for(let c=0;c<5;c++)nt(i,he(.0465,.006,.024),t.bore,0,-.002,.16+c*.05),nt(i,he(.047,.005,.02),t.bore,0,.012,.16+c*.05);ja(i,t,-.1,.125,.03),ja(i,t,.13,.42,.024),nt(i,de(.0085,.08),t.steel,0,0,.42),nt(i,de(.0155,.145,18),t.alum,0,0,.5),nt(i,de(.016,.016,18),t.steel,0,0,.5),nt(i,de(.0065,.002),t.bore,0,0,.646),Gu(i,t,.405,.03),nt(i,Ln(.048,.007,.016,.002),t.steel,0,.027,-.098),nt(i,de(.006,.026),t.steel,.019,.012,-.08),nt(i,he(.002,.016,.04),t.bore,.0152,.01,.02);let s=hi(i,"bolt",e);nt(s,he(.002,.011,.034),t.steel,.0145,.01,.02);for(let c of[-.0145,.0145])Ei(i,t,c,-.014,-.085),Ei(i,t,c,-.014,.025),Ei(i,t,c,-.026,-.025),Ei(i,t,c,-.026,.005);nt(i,Ln(.004,.008,.022,.0015),t.steel,-.0155,-.022,-.055,.3),nt(i,Ln(.004,.016,.01,.0015),t.steel,-.0155,-.008,.015),nt(i,Ge([[-.022,.036],[.078,.036],[.076,.054],[-.02,.054]],.045,.003),t.alum);for(let c of[-.019,.019])nt(i,Ge([[.002,.052],[.062,.052],[.055,.1],[.01,.1]],.005,.002),t.alum,c);nt(i,Ln(.044,.006,.048,.0025),t.alum,0,.099,.032),nt(i,de(.006,.008,12),t.steel,-.024,.045,-.002,0,Math.PI/2),nt(i,he(.012,.008,.018),t.alum,0,.056,-.012),nt(i,he(.002,.005,.012),t.brass,-.0225,.068,.022);let r=nt(i,new Ye(.036,.016),t.opticLabel,-.0232,.045,.038,0,-Math.PI/2);r.userData.keep=!0,Gu(i,t,-.075,.037);let a=nt(i,he(.033,.042,.002),t.clear,0,.074,.056);a.userData.keep=!0;let o=nt(i,new Vn(.0045,35e-5,6,32),t.dot,0,.074,.055);o.userData.keep=!0;let l=nt(i,new tn(6e-4,6,4),t.dot,0,.074,.055);return l.userData.keep=!0,{sightH:.074,eyeU:-.02,eyeDist:.2,muzzleU:.646,grip:[-.05,-.078],tilt:.34,trigV:-.05,fore:[.3,-.026],foreR:.025,magAt:[.07,-.085],hip:[.072,-.128,-.29]}},breaker(i,t,e){nt(i,Ge([[-.09,-.03],[.12,-.03],[.12,.028],[.1,.032],[-.07,.032],[-.09,.02]],.034,.004),t.steel),nt(i,de(.0115,.44),t.steel,0,.012,.12),nt(i,de(.0085,.002),t.bore,0,.012,.561),nt(i,de(.011,.37),t.steel,0,-.016,.12),nt(i,de(.0125,.016),t.steel,0,-.016,.49),nt(i,he(.012,.03,.012),t.steel,0,-.002,.47),nt(i,new tn(.0028,8,6),t.brass,0,.0255,.552),nt(i,he(.034,.004,.18),t.steel,0,.0255,.2);let n=hi(i,"pump",e);nt(n,de(.022,.15,20),t.wood,0,-.008,.2).scale.set(1,.92,1);for(let r=0;r<7;r++)nt(n,de(.0224,.003,20),t.bore,0,-.008,.215+r*.018).scale.set(1,.92,1);nt(i,Ge([[-.085,.022],[-.085,-.03],[-.13,-.048],[-.37,-.105],[-.375,.006],[-.2,.014]],.036,.008,null,10),t.wood),nt(i,he(.038,.118,.014),t.rubber,0,-.048,-.38,-.08),to(i,t,t.steel,-.02,.035,-.028,-.054),nt(i,he(.004,.034,.1),t.poly,-.019,0,.015);for(let r=0;r<4;r++){let a=-.02+r*.022;nt(i,de(.0105,.044,12),t.hull,-.031,-.012,a,Math.PI/2),nt(i,de(.011,.011,12),t.brass,-.031,-.023,a,Math.PI/2)}nt(i,he(.022,.004,.07),t.bore,0,-.0305,.06);for(let r of[-.0175,.0175])Ei(i,t,r,-.01,-.04),Ei(i,t,r,-.01,.03);return{sightH:.027,eyeU:-.07,eyeDist:.27,muzzleU:.562,grip:[-.12,-.058],tilt:.55,trigV:-.04,fore:[.27,-.03],foreR:.024,magAt:[.06,-.04],hip:[.072,-.118,-.29]}},marrow(i,t,e){nt(i,Ge([[-.12,-.008],[.14,-.008],[.14,.034],[-.115,.034],[-.12,.028]],.033,.003),t.alum),nt(i,Ge([[-.11,-.008],[.125,-.008],[.125,-.035],[.115,-.075],[.04,-.075],[.035,-.045],[-.025,-.045],[-.08,-.04],[-.11,-.022]],.031,.003),t.alum),nt(i,Ge([[-.065,-.04],[-.028,-.045],[-.046,-.135],[-.094,-.13],[-.082,-.075]],.031,.005),t.odg),to(i,t,t.alum,-.028,.032,-.043,-.068);let n=hi(i,"mag",e);nt(n,Ge(dp(.11,.046,-.07,.13,.016),.028,.003),t.steel),nt(n,he(.032,.01,.072),t.poly,0,-.2,.094),nt(i,de(.028,.36,8),t.alum,0,.003,.14,0,0,Math.PI/8);for(let o=0;o<6;o++)nt(i,he(.052,.007,.026),t.bore,0,0,.17+o*.05);ja(i,t,-.115,.14,.034),ja(i,t,.145,.49,.029),nt(i,de(.0095,.12),t.steel,0,0,.5),nt(i,de(.015,.065),t.steel,0,0,.62);for(let o=0;o<3;o++)for(let l of[-.0152,.0152])nt(i,he(.003,.016,.009),t.bore,l,0,.634+o*.016);nt(i,de(.0055,.002),t.bore,0,0,.686),nt(i,de(.016,.19),t.alum,0,.004,-.31),nt(i,Ge([[-.13,.03],[-.13,-.035],[-.2,-.05],[-.22,-.1],[-.405,-.1],[-.405,.035],[-.3,.04],[-.29,.06],[-.2,.06],[-.19,.035]],.045,.006),t.odg),nt(i,he(.047,.138,.012),t.rubber,0,-.032,-.41),nt(i,he(.046,.006,.016),t.alum,0,.031,-.112),nt(i,he(.002,.017,.045),t.bore,.0167,.012,.02);let s=hi(i,"bolt",e);nt(s,he(.002,.012,.04),t.steel,.016,.012,.02);for(let o of[-.016,.016])Ei(i,t,o,-.015,-.095),Ei(i,t,o,-.015,.03),Ei(i,t,o,-.028,-.028);for(let o of[-.03,.085])nt(i,he(.03,.026,.016),t.alum,0,.05,o),nt(i,Hu([[.0172,-.008],[.0172,.008]],20),t.alum,0,.074,o);nt(i,Hu([[.0175,-.118],[.0215,-.112],[.0215,-.06],[.0156,-.045],[.0156,.12],[.0255,.17],[.0255,.212],[.0225,.214]],32),t.alumD,0,.074,0),nt(i,de(.011,.016,20),t.alum,0,.096,.035,Math.PI/2),nt(i,de(.0115,.006,20),t.steel,0,.1,.035,Math.PI/2),nt(i,de(.011,.016,20),t.alum,.022,.074,.035,0,Math.PI/2),nt(i,de(.0225,.001,28),t.glass,0,.074,.209);let r=hi(i,"lens",e),a=nt(r,new Os(.0172,32),t.glass,0,.074,-.114);return a.userData.keep=!0,{sightH:.074,eyeU:-.118,eyeDist:.1,muzzleU:.69,grip:[-.062,-.084],tilt:.34,trigV:-.055,fore:[.33,-.027],foreR:.028,magAt:[.08,-.09],hip:[.072,-.132,-.29]}}},Vu={};function pp(i){if(Vu[i])return Vu[i];let t=Wu(),e=new ke,n=$u[i](e,t,{});e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&o.deleteAttribute(h);let l=a.material.color||new kt(.2,.2,.2),c=o.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([l.r,l.g,l.b],h*3);o.setAttribute("color",new Ee(u,3)),o.setAttribute("uv",new Ee(new Float32Array(c*2),2)),s.push(o),a.geometry.dispose()});let r=Ss(s);return s.forEach(a=>a.dispose()),r.rotateY(Math.PI),Vu[i]={geo:r,meta:n}}function mp(i){let t=Wu(),e=new ke;return $u[i](e,t,{}),Xu(e),e}function gp(i){let t=Wu(),e=new ke,n={},s=$u[i](e,t,n);return E_(e,t,s.grip,s.tilt,s.trigV),s.fore?T_(hi(e,"lh",n),t,s.fore,s.foreR):A_(hi(e,"lh",n),t,s.grip,s.tilt),Xu(e),s.ads=[0,-s.sightH,s.eyeU-s.eyeDist],{group:e,meta:s,parts:n}}function bc(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}var It=Math.random,zn=ut,Re=i=>new pn(i),Ts=(i,t,e)=>new Me({color:new kt(i,t,e)});function Ve(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function R_(i){let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]+e[s*4+1]+e[s*4+2])/765;return n}function ji(i,t,e,n){let s=i.getImageData(0,0,t,e);for(let r=0;r<s.data.length;r+=4){let a=(It()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function io(i,t,e,n,s,r){let a=R_(e);return{map:In(t,r,!0),normalMap:Bn(a,i,s,r),roughnessMap:n?In(n,r):null}}function C_(){let n=new Set,s=[];for(let c=-3;c<=3;c++)for(let u=-20;u<=20;u++){let h=c*128+u*32,m=-c*128+u*32;for(let p of[[h,m,128,32],[h+128,m+32-128,32,128]]){let d=(p[0]%512+512)%512,x=(p[1]%512+512)%512,f=d+","+x+","+p[2];n.has(f)||(n.add(f),s.push([d,x,p[2],p[3]]))}}let r=(c,u)=>{for(let h of s)for(let m of[0,-512])for(let p of[0,-512])u(c,h[0]+m,h[1]+p,h[2],h[3])},a=Ve(512,512,c=>{for(let u of s)u.c=`hsl(${24+It()*9},${38+It()*16}%,${25+It()*13}%)`;r(c,(u,h,m,p,d)=>{let x=s.find(g=>(g[0]-h)%512===0&&(g[1]-m)%512===0&&g[2]===p);u.fillStyle=x.c,u.fillRect(h,m,p,d),u.save(),u.beginPath(),u.rect(h,m,p,d),u.clip();let f=p>d;for(let g=0;g<7;g++){u.strokeStyle=`rgba(${It()<.5?"35,18,8":"120,72,38"},${.12+It()*.18})`,u.lineWidth=.6+It()*1.4,u.beginPath();let y=It()*(f?d:p),_=.02+It()*.05,b=1+It()*2,E=It()*6;for(let M=0;M<=(f?p:d);M+=4)f?u.lineTo(h+M,m+y+Math.sin(M*_+E)*b):u.lineTo(h+y+Math.sin(M*_+E)*b,m+M);u.stroke()}u.restore(),u.strokeStyle="rgba(18,9,4,.75)",u.lineWidth=1.5,u.strokeRect(h+.5,m+.5,p-1,d-1)}),ji(c,512,512,10)}),o=Ve(512,512,c=>{c.fillStyle="#fff",c.fillRect(0,0,512,512),r(c,(u,h,m,p,d)=>{u.fillStyle=`rgb(${215+It()*40|0},0,0)`,u.strokeStyle="#000",u.lineWidth=2.5,u.strokeRect(h,m,p,d)})}),l=Ve(512,512,c=>{c.fillStyle="rgb(130,130,130)",c.fillRect(0,0,512,512),r(c,(u,h,m,p,d)=>{u.strokeStyle="rgb(220,220,220)",u.lineWidth=2,u.strokeRect(h,m,p,d)}),ji(c,512,512,30)});return io(512,a,o,l,3,1)}function Yu(i="solstice"){let n=i==="matrix",s=(l,c,u)=>{let h=n?6:4;for(let m=0;m<h;m++){let p=c+It()*256,d=u+It()*256,x=It()*6.28,f=[];for(let y=0;y<70;y++)f.push([p,d]),x+=(It()-.5)*.5,p+=Math.cos(x)*6,d+=Math.sin(x)*6;let g=n?[[9,"rgba(95,112,118,.12)"],[3.2,"rgba(155,172,178,.18)"],[1.1,"rgba(215,226,230,.26)"]]:[[10,"rgba(195,152,88,.14)"],[3.5,"rgba(175,134,76,.18)"],[1.2,"rgba(130,104,74,.20)"]];for(let[y,_]of g)l.lineWidth=y*(.5+It()),l.strokeStyle=_,l.beginPath(),f.forEach(b=>l.lineTo(b[0],b[1])),l.stroke()}},r=Ve(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=c*256,m=u*256,p=l.createLinearGradient(h,m,h+256,m+256);if(n){let d=26+It()*10;p.addColorStop(0,`rgb(${d},${d+5},${d+7})`),p.addColorStop(1,`rgb(${d-6},${d-1},${d+1})`)}else{let d=222+It()*10;p.addColorStop(0,`rgb(${d},${d-8},${d-18})`),p.addColorStop(1,`rgb(${d-12},${d-20},${d-32})`)}l.fillStyle=p,l.fillRect(h,m,256,256),l.save(),l.beginPath(),l.rect(h,m,256,256),l.clip(),l.filter="blur(3px)";for(let d=0;d<4;d++)l.fillStyle=n?"rgba(42,54,58,0.16)":`rgba(${180+It()*35|0},${145+It()*30|0},${100+It()*25|0},0.08)`,l.beginPath(),l.ellipse(h+It()*256,m+It()*256,28+It()*55,16+It()*38,It()*3.14,0,7),l.fill();l.filter=n?"blur(0.7px)":"blur(1.2px)",s(l,h,m),l.filter="none",l.restore()}l.strokeStyle=n?"rgba(130,114,78,0.52)":"rgba(115,96,74,.75)",l.lineWidth=2;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();ji(l,512,512,4)}),a=Ve(512,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,512,512),l.strokeStyle="#000",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke()}),o=Ve(512,512,l=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let h=(n?42:32)+(It()*(n?16:24)|0);l.fillStyle=`rgb(${h},${h},${h})`,l.fillRect(c*256,u*256,256,256)}if(n){l.save(),l.filter="blur(6px)";for(let c=0;c<7;c++)l.fillStyle=c<4?"rgba(18,18,18,0.65)":"rgba(115,115,115,0.45)",l.beginPath(),l.ellipse(It()*512,It()*512,30+It()*75,16+It()*40,It()*3.14,0,7),l.fill();l.filter="none",l.restore()}l.strokeStyle=n?"rgb(185,185,185)":"rgb(195,195,195)",l.lineWidth=3;for(let c=0;c<=2;c++)l.beginPath(),l.moveTo(c*256,0),l.lineTo(c*256,512),l.moveTo(0,c*256),l.lineTo(512,c*256),l.stroke();ji(l,512,512,n?12:10)});return io(512,r,a,o,n?2.6:2,1)}function P_(){let t=Ve(256,256,n=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,256,256),n.strokeStyle="#8c8c8c",n.lineWidth=7,n.beginPath(),n.moveTo(0,128),n.lineTo(128,0),n.lineTo(256,128),n.lineTo(128,256),n.closePath(),n.stroke(),n.strokeStyle="#f2f2f2",n.lineWidth=2,n.stroke();let s=(r,a,o)=>{n.fillStyle="#9a9a9a";for(let l=0;l<8;l++)n.save(),n.translate(r,a),n.rotate(l*Math.PI/4),n.beginPath(),n.ellipse(0,o*.55,o*.18,o*.42,0,0,7),n.fill(),n.restore();n.fillStyle="#ededed",n.beginPath(),n.arc(r,a,o*.32,0,7),n.fill(),n.fillStyle="#7a7a7a",n.beginPath(),n.arc(r,a,o*.14,0,7),n.fill()};s(128,128,44);for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s(r,a,30);n.fillStyle="#ababab";for(let[r,a]of[[64,64],[192,64],[64,192],[192,192]])n.beginPath(),n.arc(r,a,6,0,7),n.fill();ji(n,256,256,34)}),e=qn(256,{blur:0});return{map:In(t,2,!0),normalMap:Bn(e,256,2.2,2),roughnessMap:null}}function I_(){let e=Ve(256,256,r=>{r.fillStyle="#7d7a76",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32){let l=228+It()*18|0;r.fillStyle=`rgb(${l},${l},${l-4})`,r.fillRect(o+1.5,a+1.5,29,29)}ji(r,256,256,6)}),n=Ve(256,256,r=>{r.fillStyle="#000",r.fillRect(0,0,256,256),r.fillStyle="#fff";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)}),s=Ve(256,256,r=>{r.fillStyle="rgb(200,200,200)",r.fillRect(0,0,256,256),r.fillStyle="rgb(40,40,40)";for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)r.fillRect(o+2,a+2,28,28)});return io(256,e,n,s,2,1)}var Mc={};function yp(i="solstice"){if(Mc[i])return Mc[i];let t=i==="matrix",e=P_(),n=C_(),s=Yu(i),r=I_();return Mc[i]=[Re({...e,roughness:.97,normalScale:new zn(.7,.7)}),Re({...n,roughness:1,normalScale:new zn(.6,.6),envMapIntensity:1.15}),Re({...s,roughness:1,normalScale:new zn(t?.55:.42,t?.55:.42),envMapIntensity:1.55}),Re({...r,color:t?new kt(2239534):new kt(16777215),roughness:t?.5:1,normalScale:new zn(.6,.6),envMapIntensity:t?1.4:.8})],Mc[i]}var Sc={};function vp(i="solstice"){if(Sc[i])return Sc[i];let t=i==="matrix",e=512,n=e/3.4,s=2/3.4,r=16,a=Math.round(e-1*n),o=a+12,l=e-22,c=(d,x,f)=>{d.save(),d.translate(x,f),d.scale(1,s),d.beginPath();for(let g of[1,-1])d.moveTo(0,-46),d.bezierCurveTo(g*34,-34,g*38,2,g*10,12),d.bezierCurveTo(g*34,20,g*22,44,0,50);d.fill(),d.beginPath(),d.arc(0,-56,6,0,7),d.fill(),d.lineWidth=3;for(let g of[1,-1])d.beginPath(),d.arc(g*30,-6,10,.5,5.6),d.stroke(),d.beginPath(),d.moveTo(g*8,54),d.quadraticCurveTo(g*30,64,g*44,52),d.stroke();d.restore()},u=(d,x,f,g,y,_,b,E)=>{if(d.fillStyle=x,d.fillRect(0,0,e,a),E){d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let M=0;M<8;M++)for(let v=-1;v<5;v++)E(d,v*128+M%2*64+64,r+30+M*128*s);d.restore()}d.fillStyle=f,d.fillRect(0,0,e,r),d.fillStyle=g,d.fillRect(0,a,e,o-a),d.fillStyle=y,d.fillRect(0,o,e,l-o);for(let M of[18,e/2+10])d.fillStyle=_,d.fillRect(M,o+14,e/2-28,l-o-28);d.fillStyle=b,d.fillRect(0,l,e,e-l)},h=Ve(e,e,d=>{if(t){u(d,"#1a2124","#141a1c","#5c523c","#12181a","#182022","#0b0f10",null),d.save(),d.beginPath(),d.rect(0,r,e,a-r),d.clip();for(let g=0;g<14;g++){let y=It()*e,_=r+It()*(a-r),b=Math.PI*.48+(It()-.5)*.6;d.strokeStyle=g%2===0?"rgba(130,148,154,0.08)":"rgba(180,196,200,0.07)",d.lineWidth=1.2+It()*2.8,d.beginPath();for(let E=0;E<45;E++)d.lineTo(y,_),b+=(It()-.5)*.4,y+=Math.cos(b)*6,_+=Math.sin(b)*6;d.stroke()}d.restore(),d.fillStyle="rgba(6,10,11,0.55)";for(let g=0;g<e;g+=128)d.fillRect(g,r,2,a-r);d.fillStyle="rgba(130,114,78,0.28)",d.fillRect(0,r,e,2),d.fillRect(0,a+2,e,2)}else{u(d,"#e6dac4","#f3ead9","#c99c4e","#3e2212","#4c2b17","#1c1008",(g,y,_)=>{g.fillStyle="rgba(155,115,62,.14)",g.strokeStyle="rgba(155,115,62,.14)",c(g,y,_)}),d.fillStyle="rgba(110,82,52,.14)";for(let g=0;g<e;g+=128)d.fillRect(g,r,2,a-r);d.fillStyle="#c89e52",d.fillRect(0,r,e,3),d.fillStyle="#2c180c",d.fillRect(0,a-3,e,3),d.fillRect(0,o-2,e,3),d.fillStyle="rgba(255,220,160,.28)",d.fillRect(0,a+2,e,2)}let x=d.createLinearGradient(0,0,0,72);x.addColorStop(0,"rgba(10,5,2,0.44)"),x.addColorStop(1,"rgba(10,5,2,0)"),d.fillStyle=x,d.fillRect(0,0,e,72);let f=d.createLinearGradient(0,e-56,0,e);f.addColorStop(0,"rgba(8,4,2,0)"),f.addColorStop(1,"rgba(8,4,2,0.5)"),d.fillStyle=f,d.fillRect(0,e-56,e,56),ji(d,e,e,6)}),m=Ve(e,e,d=>u(d,"#808080","#e0e0e0","#ffffff","#909090","#c0c0c0","#d0d0d0",t?null:(x,f,g)=>{x.fillStyle="#8c8c8c",x.strokeStyle="#8c8c8c",c(x,f,g)})),p=Ve(e,e,d=>u(d,t?"rgb(92,92,92)":"rgb(205,205,205)","rgb(160,160,160)","rgb(68,68,68)",t?"rgb(82,82,82)":"rgb(105,105,105)",t?"rgb(82,82,82)":"rgb(95,95,95)","rgb(110,110,110)",null));return Sc[i]=Re({...io(e,h,m,p,5,1),roughness:1,normalScale:new zn(.8,.8),envMapIntensity:t?1.25:.9}),Sc[i]}var wc={};function _p(i="solstice"){if(wc[i])return wc[i];let t=i==="matrix",e=256,n=26,s=Ve(e,e,a=>{a.fillStyle=t?"#131a1c":"#efe5d2",a.fillRect(0,0,e,e);let o=a.createLinearGradient(0,n,0,e-n);t?(o.addColorStop(0,"#0c1113"),o.addColorStop(.2,"#182124"),o.addColorStop(1,"#131a1c")):(o.addColorStop(0,"#bfa98c"),o.addColorStop(.16,"#f2e8d4"),o.addColorStop(1,"#e6dac4")),a.fillStyle=o,a.fillRect(n,n,e-2*n,e-2*n),a.strokeStyle=t?"rgba(75,92,96,0.22)":"rgba(186,142,74,.55)",a.lineWidth=2.5,a.strokeRect(n,n,e-2*n,e-2*n),a.strokeRect(n+8,n+8,e-2*n-16,e-2*n-16),ji(a,e,e,5)}),r=Ve(e,e,a=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),a.fillStyle="#555",a.fillRect(n,n,e-2*n,e-2*n),a.fillStyle="#888",a.fillRect(n+8,n+8,e-2*n-16,e-2*n-16)});return wc[i]=Re({...io(e,s,r,null,4,46),roughness:.85,emissive:t?132871:328450,normalScale:new zn(.7,.7)}),wc[i]}var Ec={};function bp(i,t="solstice"){if(Ec[t])return Ec[t];let e=t==="matrix",n=new Kn,s=new D(-40,7,-25).normalize(),r=new Ht(new tn(1500,32,16),new Rn({side:an,depthWrite:!1,uniforms:{sun:{value:s}},vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:e?`uniform vec3 sun; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float h = d.y;
          vec3 top = vec3(.02,.04,.05), mid = vec3(.05,.10,.11), hor = vec3(.12,.21,.22), low = vec3(.02,.04,.05);
          vec3 c = h > 0. ? mix(mix(hor, mid, smoothstep(0., .22, h)), top, smoothstep(.22, .7, h)) : mix(hor * .5, low, smoothstep(0., -.16, h));
          float s = max(dot(d, sun), 0.); c += vec3(.18,.34,.36) * pow(s, 24.) + vec3(.06,.14,.15) * pow(s, 5.) * (1. - smoothstep(0., .5, h));
          gl_FragColor = vec4(c, 1.); }`:`uniform vec3 sun; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float h = d.y;
          vec3 top = vec3(.26,.36,.56), mid = vec3(.95,.70,.52), hor = vec3(2.35,1.5,.82), low = vec3(.18,.12,.10);
          vec3 c = h > 0. ? mix(mix(hor, mid, smoothstep(0., .18, h)), top, smoothstep(.18, .65, h)) : mix(hor * .55, low, smoothstep(0., -.14, h));
          float s = max(dot(d, sun), 0.); c += vec3(3.8,2.2,.95) * pow(s, 85.) + vec3(.95,.52,.22) * pow(s, 6.) * (1. - smoothstep(0., .55, h));
          gl_FragColor = vec4(c, 1.); }`}));n.add(r);let a=e?Ve(512,512,f=>{f.fillStyle="#0b1113",f.fillRect(0,0,512,512);for(let g=0;g<32;g++){f.fillStyle="rgba(40,85,90,.06)",f.fillRect(0,g*16,512,11);for(let y=0;y<16;y++){let _=It();f.fillStyle=_<.1?"#c8dfe2":_<.16?"#68beb8":_<.19?"#d49a58":_<.45?"#162426":"#0c1416",f.fillRect(y*32+4,g*16+3,24,9)}f.fillStyle="#070b0c",f.fillRect(0,g*16+13,512,3)}f.fillStyle="#070b0c";for(let g=0;g<16;g++)f.fillRect(g*32,0,2,512);f.fillStyle="#080c0d",f.fillRect(0,0,4,4)}):Ve(256,256,f=>{f.fillStyle="#3b3234",f.fillRect(0,0,256,256);for(let g=0;g<8;g++){f.fillStyle=g%2===0?"rgba(255,210,155,.08)":"rgba(120,145,180,.06)",f.fillRect(0,g*32,256,22);for(let y=0;y<8;y++){let _=It();f.fillStyle=_<.14?"#ffd694":_<.2?"#d6e4f4":_<.62?"#6e5750":"#43383c",f.fillRect(y*32+5,g*32+6,22,18)}f.fillStyle="#231d1f",f.fillRect(0,g*32+27,256,5)}f.fillStyle="#080c0d",f.fillRect(0,0,4,4)}),o=In(a,1,!0);o.magFilter=xn,o.minFilter=li;let l=[],c=new D(s.x,0,s.z).normalize(),u=e?18:12;for(let f=0;f<340;f++){let g=It()*6.283,y=160+Math.pow(It(),1.3)*800,_=16+It()*40,b=16+It()*40,E=40+Math.pow(It(),2.2)*230,M=new je(_,E,b),v=M.attributes.uv,S=M.attributes.normal,P=[];for(let A=0;A<v.count;A++){let I=S.getX(A),N=S.getY(A),H=S.getZ(A);Math.abs(N)>.5?v.setXY(A,.005,.995):v.setXY(A,v.getX(A)*(Math.abs(I)>.5?b:_)/u,v.getY(A)*E/u);let L=Math.max(0,I*c.x+H*c.z);e?P.push(.45+L*.35,.65+L*.55,.68+L*.5):P.push(.62+L*.85,.56+L*.52,.66+L*.2)}M.setAttribute("color",new Zt(P,3)),M.translate(Math.cos(g)*y,-165+E/2,Math.sin(g)*y),l.push(M)}let h=new Ht(Ss(l),new Me({map:o,vertexColors:!0}));l.forEach(f=>f.dispose()),n.add(h);let m=new Ht(new Ye(4e3,4e3),new Me({color:e?331794:2365716}));m.rotation.x=-Math.PI/2,m.position.y=-165,n.add(m),n.fog=new Fs(e?new kt(.09,.17,.18):new kt(1.05,.78,.54),e?110:130,e?820:880);let p=new Js(1024,{type:_n,generateMipmaps:!0,minFilter:li});new gs(1,3e3,p).update(i,n),n.traverse(f=>{f.geometry&&f.geometry.dispose(),f.material&&f.material.dispose()}),o.dispose(),p.texture.mapping=vs;let d=e?Ve(512,1024,f=>{let g=f.createLinearGradient(0,0,0,1024);g.addColorStop(0,"#b4c8cc"),g.addColorStop(1,"#82989c"),f.fillStyle=g,f.fillRect(0,0,512,1024),f.strokeStyle="rgba(195,225,228,0.18)",f.lineWidth=1.6;for(let y=0;y<120;y++){let _=It()*512,b=It()*1024;f.beginPath(),f.moveTo(_,b),f.lineTo(_-4,b+18+It()*44),f.stroke()}f.fillStyle="rgba(210,235,238,0.22)";for(let y=0;y<180;y++)f.beginPath(),f.arc(It()*512,It()*1024,.8+It()*1.4,0,7),f.fill();f.fillStyle="#0a0e10",f.fillRect(0,0,512,24),f.fillRect(0,1e3,512,24),f.fillRect(0,0,16,1024),f.fillRect(496,0,16,1024),f.fillRect(0,256,512,14),f.fillRect(0,784,512,14)}):Ve(256,512,f=>{let g=f.createLinearGradient(0,0,0,512);g.addColorStop(0,"#fffaf2"),g.addColorStop(1,"#ddd0c4"),f.fillStyle=g,f.fillRect(0,0,256,512),f.fillStyle="#0c0f10",f.fillRect(0,0,256,12),f.fillRect(0,500,256,12),f.fillRect(0,0,8,512),f.fillRect(248,0,8,512),f.fillRect(0,128,256,7),f.fillRect(0,392,256,7)}),x=In(d,1,!0);return x.wrapS=x.wrapT=Un,Ec[t]=new Me({map:x,envMap:p.texture,combine:Ir,reflectivity:1,refractionRatio:1,fog:!1}),Ec[t]}var Tc=null;function Ju(){if(Tc)return Tc;let i=(d,x)=>Ve(256,256,(f,g,y)=>{f.fillStyle=d,f.fillRect(0,0,g,y);for(let _=0;_<80;_++){let b=It()*y,E=2+It()*6,M=.01+It()*.03,v=It()*6;f.strokeStyle=`rgba(${It()<.6?x:"160,110,70"},${.12+It()*.25})`,f.lineWidth=.6+It()*2,f.beginPath();for(let S=0;S<=g;S+=4)f.lineTo(S,b+Math.sin(S*M+v)*E);f.stroke()}ji(f,g,y,8)}),t=qn(128,{blur:1}),e=qn(128,{blur:0}),n=Bn(t,128,1.5,3),s=Bn(e,128,2.5,12),r=Es(t,128,.5,.25,3),a=d=>(d.userData.box=!0,d),o=a(Re({map:In(i("#3b1f10","18,8,3"),1,!0),roughness:.36,normalMap:n,normalScale:new zn(.2,.2),envMapIntensity:1.1})),l=a(Re({map:In(i("#8a5a34","60,32,14"),1,!0),roughness:.45,normalMap:n,normalScale:new zn(.2,.2)})),c=d=>a(Re({color:d,roughness:.95,normalMap:s,normalScale:new zn(.5,.5)})),u=Yu(),h=Yu("matrix"),m=In(Ve(512,512,(d,x,f)=>{d.fillStyle="#0b1012",d.fillRect(0,0,x,f);for(let g=0;g<16;g++){let y=g*32+2;d.fillStyle=g%3===0?"#141c1f":"#101618",d.fillRect(8,y,x-16,28),d.strokeStyle="#222e32",d.lineWidth=1,d.strokeRect(8,y,x-16,28),d.fillStyle="#070a0b";for(let _=22;_<x-110;_+=14)d.fillRect(_,y+7,8,14);for(let _=0;_<4;_++){let b=x-92+_*18,E=It();d.fillStyle=E<.55?"#4ce8d8":E<.8?"#58e078":"#e8a848",d.fillRect(b,y+11,5,5)}}}),1,!0),p=In(Ve(256,192,(d,x,f)=>{d.fillStyle="#081416",d.fillRect(0,0,x,f),d.strokeStyle="#2b7a74",d.lineWidth=2,d.strokeRect(6,6,x-12,f-12),d.fillStyle="#4ce0cf",d.fillRect(14,14,x-28,18),d.fillStyle="#081416",d.font="bold 11px monospace",d.fillText("MATRIX // NODE_60F",20,27),d.fillStyle="rgba(76,224,207,0.75)";for(let g=0;g<6;g++)d.fillRect(16,44+g*16,80+g*53%110,6);d.strokeStyle="#6cf5e6",d.lineWidth=2,d.beginPath();for(let g=16;g<x-16;g+=6)d.lineTo(g,158+Math.sin(g*.08)*12);d.stroke()}),1,!0);return Tc={wood:o,oak:l,dark:a(Re({map:o.map,color:6969938,roughness:.45,normalMap:n,normalScale:new zn(.2,.2)})),leather:a(Re({color:5975323,roughness:.55,roughnessMap:r,normalMap:n,normalScale:new zn(.6,.6)})),fabric:c(7216934),teal:c(1985101),cream:c(14866110),cloth:c(15854818),marble:a(Re({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,roughness:1,normalScale:new zn(.3,.3)})),darkMarble:a(Re({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,normalScale:new zn(.4,.4),envMapIntensity:1.3})),darkMetal:Re({color:1646113,metalness:.78,roughness:.36,normalMap:n,normalScale:new zn(.18,.18)}),rackFace:Re({map:m,roughness:.42,metalness:.5,emissive:729120,emissiveIntensity:.35}),termScreen:Re({map:p,roughness:.25,emissive:1858646,emissiveIntensity:.75}),brass:Re({color:13936212,metalness:.95,roughness:.24}),steel:Re({color:9409947,metalness:.85,roughness:.35}),black:Re({color:1908257,metalness:.6,roughness:.45}),ceramic:Re({color:1710620,roughness:.25}),white:Re({color:16052714,roughness:.3}),plant:Re({color:2905128,roughness:.7}),green:Re({color:4147770,roughness:.7}),red:Re({color:9053216,roughness:.5}),amber:Re({color:9062930,roughness:.08,emissive:4857860,emissiveIntensity:1}),bottleG:Re({color:1853988,roughness:.08,emissive:666128}),bottleC:Re({color:12108996,roughness:.05,metalness:.3,emissive:2763302}),glass:Re({color:12577023,transparent:!0,opacity:.25,roughness:.05,metalness:.5}),shade:Ts(2.2,1.45,.8),bulb:Ts(3.6,2.6,1.6),led:Ts(2.1,1.4,.85),cyanLed:Ts(.45,2.05,1.95),whiteLed:Ts(1.85,2.15,2.2),back:Ts(1.1,.62,.32),candle:Ts(3,1.6,.6),screen:Ts(.4,1.4,2.6)},Tc}var Ze=(i,t,e,n=.04)=>new ws(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),Xt=(i,t,e)=>new je(i,t,e),en=(i,t,e=16,n=i,s=!1)=>new kn(n,i,t,e,1,s),no=(i,t=20)=>new Hs(i.map(e=>new zn(e[0],e[1])),t);function ct(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,u=1,h=1){let m=new Ht(t,e);return m.position.set(n,s,r),m.rotation.set(a,o,l),m.scale.set(c,u,h),i.add(m),m}function Zu(i,t,e,n){let s=new ke;return s.position.set(t,0,e),s.rotation.y=n,i.add(s),s}function L_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=Math.abs(e.getX(s)),a=Math.abs(e.getY(s)),o=Math.abs(e.getZ(s));n[s*2]=r>=a&&r>=o?t.getZ(s):t.getX(s),n[s*2+1]=a>r&&a>o?t.getZ(s):t.getY(s)}i.setAttribute("uv",new Ee(n,2))}function Ku(i,t,e=!1){i.updateMatrixWorld(!0);let n=new Map,s=[];i.traverse(r=>{if(!r.isMesh)return;let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(r.matrixWorld);for(let o of Object.keys(a.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&a.deleteAttribute(o);(r.material.userData.box||!a.attributes.uv)&&L_(a),n.has(r.material)||n.set(r.material,[]),n.get(r.material).push(a),s.push(r.geometry)});for(let[r,a]of n){let o=Ss(a);a.forEach(c=>c.dispose());let l=new Ht(o,r);l.receiveShadow=!0,l.castShadow=e,t.add(l)}s.forEach(r=>r.dispose())}function xp(i,t,e,n,s){let r=Zu(i,e,n,s);ct(r,Ze(.46,.08,.46,.03),t.fabric,0,.46,0);for(let[a,o]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])ct(r,en(.018,.44,8),t.wood,a,.22,o);ct(r,Ze(.44,.5,.06,.03),t.fabric,0,.76,-.21,-.12),ct(r,Xt(.04,.5,.04),t.wood,-.2,.74,-.22,-.12),ct(r,Xt(.04,.5,.04),t.wood,.2,.74,-.22,-.12)}var D_=[[0,0],[.034,0],[.036,.17],[.03,.2],[.013,.24],[.012,.31],[.015,.32],[0,.32]],Qu={bed:(i,t)=>{ct(i,Ze(1.85,.3,2,.03),t.wood,0,.15,.02),ct(i,Ze(1.74,.24,1.9,.07),t.cloth,0,.42,.02),ct(i,Ze(1.82,.1,1.25,.05),t.fabric,0,.56,.36);for(let e of[-.42,.42])ct(i,Ze(.62,.15,.38,.07),t.cloth,e,.6,-.68,-.25);ct(i,Ze(1.96,1.15,.12,.05),t.teal,0,.58,-.96);for(let e=0;e<3;e++)for(let n=0;n<6;n++)ct(i,new tn(.018,6,4),t.brass,-.75+n*.3,.55+e*.24,-.9)},sofa:(i,t)=>{ct(i,Ze(1.9,.3,.86,.05),t.leather,0,.25,0),ct(i,Ze(1.9,.55,.22,.07),t.leather,0,.62,-.33,-.08);for(let e of[-1,1])ct(i,Ze(.18,.56,.86,.07),t.leather,e*.86,.38,0),ct(i,Ze(.8,.14,.64,.06),t.leather,e*.41,.46,.06),ct(i,Ze(.38,.36,.12,.05),t.teal,e*.55,.66,-.17,-.35,e*.25);for(let[e,n]of[[-.85,-.36],[.85,-.36],[-.85,.36],[.85,.36]])ct(i,en(.025,.1,8,.018),t.brass,e,.05,n)},table:(i,t)=>{ct(i,en(.3,.03,24),t.black,0,.015,0),ct(i,en(.06,.72,12),t.black,0,.37,0),ct(i,en(.55,.04,32),t.oak,0,.74,0),ct(i,en(.585,.02,32),t.cloth,0,.77,0),ct(i,en(.6,.22,32,.585,!0),t.cloth,0,.67,0);for(let e of[-.3,.3])ct(i,en(.11,.012,20),t.white,e,.787,0),ct(i,en(.025,.1,10,.03),t.glass,e*.6,.83,.25);ct(i,en(.035,.07,10),t.candle,0,.82,0),ct(i,no([[0,0],[.06,.02],[.07,.12],[.03,.24],[.035,.3],[0,.3]]),t.ceramic,0,.78,-.18),xp(i,t,-.74,0,Math.PI/2),xp(i,t,.74,0,-Math.PI/2)},stool:(i,t)=>{ct(i,en(.2,.02,20),t.brass,0,.01,0),ct(i,en(.025,.68,10),t.brass,0,.35,0),ct(i,new Vn(.17,.012,6,20),t.brass,0,.3,0,Math.PI/2),ct(i,Ze(.38,.08,.38,.035),t.leather,0,.72,0)},planter:(i,t)=>{ct(i,no([[0,0],[.24,0],[.3,.06],[.33,.55],[.35,.58],[.3,.58],[0,.56]],20),t.ceramic),ct(i,en(.025,.9,6),t.wood,0,.95,0);for(let e=0;e<16;e++){let n=e*2.4,s=.9+e%5*.16,r=.18+e%3*.06;ct(i,new tn(.22,7,5),t.plant,Math.cos(n)*r,s,Math.sin(n)*r,.5+It()*.4,-n,.9,.3,1,.07)}},pillar:(i,t,e)=>{if(e==="matrix"){ct(i,Ze(1.48,.16,1.48,.02),t.darkMetal,0,.08,0),ct(i,Xt(1.22,3.4-.3,1.22),t.darkMarble,0,3.4/2,0),ct(i,Ze(1.46,.16,1.46,.02),t.darkMetal,0,3.4-.08,0);for(let n of[-.605,.605])for(let s of[-.605,.605])ct(i,Xt(.045,3.4-.44,.045),t.black,n,3.4/2,s),ct(i,Xt(.024,3.4-.5,.024),t.cyanLed,n*1.02,3.4/2,s*1.02);return}ct(i,Ze(1.52,.14,1.52,.025),t.dark,0,.07,0),ct(i,Ze(1.42,.22,1.42,.02),t.brass,0,.24,0),ct(i,Xt(1.22,3.4-.56,1.22),t.wood,0,3.4/2,0),ct(i,Ze(1.42,.22,1.42,.02),t.brass,0,3.4-.22,0),ct(i,Ze(1.5,.12,1.5,.02),t.dark,0,3.4-.06,0);for(let n of[.38,1.15,3.4-.36])ct(i,Xt(1.27,.032,1.27),t.brass,0,n,0)},shelf:(i,t)=>{for(let s of[-1,1])ct(i,Xt(.06,2.3,.46),t.wood,s*.9,1.15,-.74);ct(i,Xt(1.76,2.3,.03),t.back,0,1.15,-.96),ct(i,Xt(1.84,.5,.46),t.wood,0,.25,-.74),ct(i,Xt(1.9,.08,.5),t.wood,0,2.34,-.74);let e=no(D_,10),n=[t.amber,t.bottleG,t.bottleC];for(let s of[.52,1,1.48,1.96]){ct(i,Xt(1.76,.025,.42),t.glass,0,s,-.74);for(let r=-.78;r<.8;r+=.1+It()*.08)if(It()<.8){let a=.8+It()*.45;ct(i,e,n[It()*3|0],r,s+.013,-.74+(It()-.5)*.12,0,0,0,a,a,a)}}ct(i,Xt(1.76,.015,.02),t.led,0,2.29,-.55)},locker:(i,t)=>{ct(i,Xt(1.6,2.1,.6),t.steel,0,1.07,-.65);for(let e of[-.27,.27])ct(i,Xt(.012,2,.012),t.black,e,1.07,-.345);for(let e of[-.53,0,.53]){for(let n=0;n<4;n++)ct(i,Xt(.3,.012,.012),t.black,e,1.78+n*.05,-.345);ct(i,Xt(.02,.14,.03),t.black,e+.18,1.1,-.34)}ct(i,Xt(1.6,.06,.6),t.black,0,.03,-.65)},counter:(i,t)=>{ct(i,Xt(1.9,.98,.7),t.wood,0,.49,-.42);for(let e of[-.62,0,.62])ct(i,Ze(.54,.62,.04,.015),t.wood,e,.52,-.06);ct(i,Ze(2,.06,.86,.02),t.marble,0,1.01,-.4),ct(i,Xt(1.9,.015,.02),t.led,0,.975,.01),ct(i,en(.025,1.9,10),t.brass,0,.17,.12,0,0,Math.PI/2);for(let e of[-.8,0,.8])ct(i,Xt(.03,.16,.16),t.brass,e,.17,.05);for(let e of[-.5,.35])ct(i,no([[0,0],[.035,0],[.04,.1],[0,.1]],10),t.glass,e,1.04,-.3)},desk:(i,t)=>{ct(i,Ze(1.7,.05,.85,.012),t.wood,0,.75,-.42);for(let e of[-1,1]){ct(i,Xt(.45,.72,.76),t.wood,e*.6,.36,-.44);for(let n=0;n<3;n++)ct(i,Xt(.12,.015,.02),t.brass,e*.6,.18+n*.22,-.055)}ct(i,en(.08,.02,14),t.brass,.55,.785,-.62),ct(i,en(.01,.36,6),t.brass,.55,.96,-.62),ct(i,en(.1,.08,14,.06,!0),t.shade,.55,1.14,-.62),ct(i,Xt(.34,.015,.24),t.black,-.15,.785,-.36),ct(i,Xt(.34,.22,.012),t.screen,-.15,.9,-.49,-.2)},plinth:(i,t,e)=>{if(e==="matrix"){ct(i,Xt(.9,.92,.9),t.darkMarble,0,.46,0),ct(i,Xt(.92,.04,.92),t.darkMetal,0,.94,0);for(let[n,s]of[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]])ct(i,Xt(.025,.88,.025),t.darkMetal,n,1.38,s);ct(i,Xt(.84,.88,.84),t.glass,0,1.38,0),ct(i,Xt(.9,.06,.9),t.darkMetal,0,1.82,0),ct(i,Xt(.72,.02,.72),t.whiteLed,0,1.78,0),ct(i,new Cr(.14,.04,80,10),t.steel,0,1.26,0,.4,It()*3,0),ct(i,new Gs(.09),t.cyanLed,0,1.26,0);return}ct(i,Xt(.9,1.1,.9),t.marble,0,.55,0),ct(i,Xt(.96,.03,.96),t.brass,0,1.115,0),ct(i,new Cr(.15,.045,80,10),t.brass,0,1.42,0,.4,It()*3,0)},bench:(i,t)=>{ct(i,Ze(1.8,.14,.65,.02),t.darkMarble,0,.37,0);for(let e of[-.72,.72])ct(i,Xt(.08,.3,.56),t.darkMetal,e,.15,0);ct(i,Xt(1.6,.03,.06),t.steel,0,.28,0)},serverbank:(i,t)=>{ct(i,Xt(1.3,2.3,.72),t.darkMetal,0,1.15,-.46),ct(i,Xt(1.12,2.08,.03),t.rackFace,0,1.16,-.095),ct(i,Xt(1.16,2.12,.025),t.glass,0,1.16,-.075);for(let e of[-.52,.52])ct(i,Xt(.025,.45,.03),t.black,e,1.16,-.055)}};function Mp(i,t,e,n){let s=Ju(),r=new ke,a=t.theme==="matrix",o=a?s.darkMetal:s.led,l=Re({color:a?1449761:15260872,roughness:.85,emissive:a?198664:1840142}),c=[],u=.32,h=.55,m=3.4-u;for(let _ of t.rooms){let b=_.x*2,E=(_.x+_.w)*2,M=_.y*2,v=(_.y+_.h)*2,S=(b+E)/2,P=(M+v)/2,A=E-b,I=v-M;if(!(A<5||I<5)){for(let[N,H,L,V]of[[S,M+h/2,A,h],[S,v-h/2,A,h],[b+h/2,P,h,I-2*h],[E-h/2,P,h,I-2*h]])ct(r,Xt(L,u,V),l,N,3.4-u/2,H);for(let[N,H,L,V]of[[S,M+h,A-2*h,.03],[S,v-h,A-2*h,.03],[b+h,P,.03,I-2*h],[E-h,P,.03,I-2*h]])ct(r,Xt(L,.03,V),o,N,m+.02,H);if(A>=10)for(let N=b+6;N<E-4;N+=6){ct(r,Xt(.36,u,I-2*h),l,N,3.4-u/2,P);for(let H of[-.19,.19])ct(r,Xt(.025,.025,I-2*h),o,N+H,m+.02,P)}if(I>=10)for(let N=M+6;N<v-4;N+=6){ct(r,Xt(A-2*h,u,.36),l,S,3.4-u/2,N);for(let H of[-.19,.19])ct(r,Xt(A-2*h,.025,.025),o,S,m+.02,N+H)}for(let N=b+1.2;N<E-.6;N+=2.4)c.push([N,m,M+h/2],[N,m,v-h/2]);if(!a&&(_.type==="bar"||_.type==="lobby"||_.type==="suite"||_.type==="gallery")){let N=Math.max(1,Math.floor(A/5));for(let H=0;H<N;H++){let L=b+A*(H+.5)/N,V=2.35;ct(r,en(.006,3.4-V,4),s.black,L,(3.4+V)/2,P),ct(r,no([[.012,.3],[.08,.27],[.2,.15],[.29,0],[.28,-.01],[.19,.13],[.07,.25],[.01,.28]],24),s.brass,L,V-.3+.01,P),ct(r,new tn(.07,10,8),s.bulb,L,V-.27,P)}}else for(let N=b+2;N<E-1;N+=3)for(let H=M+2;H<v-1;H+=3)c.push([N,3.4,H])}}for(let _=0;_<46;_+=2)for(let b=0;b<46;b+=2)t.at(b,_)===0&&!t.rooms.some(E=>b>=E.x&&_>=E.y&&b<E.x+E.w&&_<E.y+E.h)&&c.push([(b+.5)*2,3.4,(_+.5)*2]);let p=en(.075,.02,14),d=new Gn(p,a?s.whiteLed:s.bulb,c.length),x=new Qt;c.forEach((_,b)=>{x.makeTranslation(_[0],_[1]-.008,_[2]),d.setMatrixAt(b,x)}),i.add(d);let f=In(Ve(128,96,(_,b,E)=>{let M=_.createLinearGradient(0,0,b,E);a?(M.addColorStop(0,"#071416"),M.addColorStop(.55,"#124a46"),M.addColorStop(1,"#4ce8d0")):(M.addColorStop(0,"#2a1d19"),M.addColorStop(.55,"#8c4b27"),M.addColorStop(1,"#e8a85a")),_.fillStyle=M,_.fillRect(0,0,b,E),_.fillStyle=a?"rgba(130,255,235,0.45)":"rgba(255,226,165,0.45)",_.beginPath(),_.arc(b*.65,E*.42,22,0,7),_.fill(),_.fillStyle="rgba(12,14,16,0.65)",_.fillRect(0,E*.66,b,E*.34)}),1,!0),g=Re({map:f,roughness:.45}),y=[];for(let[_,b]of e)for(let[E,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!n(_+E,b+M))continue;let v=_-E,S=b-M,P=!0;for(;v>=0&&S>=0&&v<46&&S<46;){if(t.at(v,S)!==1){P=!1;break}v-=E,S-=M}if(P)continue;let A=(_+.5+E*.5)*2,I=(b+.5+M*.5)*2,N=Math.atan2(E,M);if((_*7+b*3)%4===0){let H=Zu(r,A,I,N);a?(ct(H,Xt(.08,.65,.03),s.darkMetal,0,1.85,.015),ct(H,Xt(.022,.54,.02),s.cyanLed,0,1.85,.03)):(ct(H,Xt(.1,.22,.03),s.brass,0,1.85,.015),ct(H,en(.012,.12,6),s.brass,0,1.85,.08,Math.PI/2),ct(H,en(.09,.16,14,.06,!0),s.shade,0,1.95,.14));let L=new He;L.position.set(A+E*.025,1.88,I+M*.025),L.rotation.y=N,L.updateMatrix(),y.push(L.matrix)}else if((_*5+b*11)%6===0&&t.at(_+E,b+M)===0){let H=Zu(r,A,I,N);ct(H,Xt(1.15,.85,.04),a?s.ceramic:s.wood,0,1.88,.02),ct(H,Xt(1.06,.76,.045),a?s.steel:s.brass,0,1.88,.022),ct(H,Xt(1,.7,.05),g,0,1.88,.025)}}if(y.length){let _=In(Ve(64,128,(E,M,v)=>{let S=E.createRadialGradient(M/2,v/2,2,M/2,v/2,v*.5);a?(S.addColorStop(0,"rgba(110,190,192,0.55)"),S.addColorStop(.4,"rgba(65,135,140,0.22)"),S.addColorStop(1,"rgba(20,80,85,0)")):(S.addColorStop(0,"rgba(255,205,135,0.9)"),S.addColorStop(.4,"rgba(255,175,95,0.38)"),S.addColorStop(1,"rgba(255,150,70,0)")),E.fillStyle=S,E.fillRect(0,0,M,v)}),1,!0),b=new Gn(new Ye(1.1,2.1),new Me({map:_,transparent:!0,opacity:a?.22:.36,blending:_i,depthWrite:!1,fog:!1}),y.length);y.forEach((E,M)=>b.setMatrixAt(M,E)),i.add(b)}Ku(r,i)}var Ac={};function kr(i,t="solstice"){if(Ac[t])return Ac[t];let e=t==="matrix",n=new Kn,s=(l,c=1)=>new Me({color:new kt(l).multiplyScalar(c),side:an}),r=new Ht(new je(20,8,20),s(e?790803:4861984));r.position.y=3,n.add(r);let a=(l,c,u,h,m,p,d,x=0,f=0)=>{let g=new Ht(new Ye(l,c),new Me({color:new kt(u).multiplyScalar(h),side:vn}));g.position.set(m,p,d),g.rotation.set(f,x,0),n.add(g)};if(e){for(let l of[-6,-2,2,6])a(3.4,4.4,9744050,2.6,l,3.2,-9.9);a(18,1.1,12111570,2.8,0,1.2,-9.85),a(16,4.5,2636349,1.1,9.9,3,0,-Math.PI/2);for(let l of[-4,4])a(.35,6,5105884,2.8,9.85,3,l,-Math.PI/2);for(let l of[-5,0,5])a(1,1,13426914,2.2,l,6.9,2,0,Math.PI/2);a(20,20,725010,1,0,-.95,0,0,Math.PI/2)}else{a(18,4,16761976,4.2,0,3,-9.9),a(18,1.2,16770744,6,0,1.2,-9.85),a(6,3,16755288,2,9.9,3,0,-Math.PI/2);for(let l of[-5,0,5])a(2.4,2.4,16772048,4.5,l,6.9,2,0,Math.PI/2);a(20,20,4336926,1,0,-.95,0,0,Math.PI/2)}let o=new Nr(i);return Ac[t]=o.fromScene(n,.03).texture,o.dispose(),n.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),Ac[t]}var Rc=null;function N_(){if(Rc)return Rc;let i=128,t=qn(i,{blur:2}),e=qn(i,{blur:0});return Rc={nFine:Bn(t,i,1.2,2),rHard:Es(t,i,.38,.3,2),nFib:Bn(e,i,2.5,3),rWall:Es(t,i,.82,.2,2)},Rc}function Sp(i,t,e,n=1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new oi(s);return r.wrapS=r.wrapT=us,r.repeat.set(n,n),r.colorSpace=qe,r.anisotropy=4,r}function Cc(i,t){let e=i.theme||"solstice",n=e==="matrix",s=new Kn;s.background=new kt(n?857367:2628114),s.fog=new Fs(n?1582376:3810584,n?10:18,n?54:74);let r=92;s.environment=kr(t,e),s.environmentIntensity=n?1.1:.9;let a=new $i(n?10796224:16769202,n?1976877:1708300,n?.78:.65);s.add(a);let o=new vi(n?11718354:16756312,n?1.55:1.75);o.position.set(r/2-58,12,r/2-34),o.target.position.set(r/2,0,r/2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-54,right:54,top:54,bottom:-54,near:2,far:145}),s.add(o,o.target),s.add(new Ia(n?2109491:4862500,n?.42:.16));let l=N_(),c=[],u={scene:s,containers:[],extracts:[],dyn:[],anchors:c,hemi:a};i.colliders=[],i.colGrid=Array.from({length:2116},()=>null);let h=[],m=(k,Q,F,Z,tt,ot)=>{let lt={x0:k,z0:Q,x1:F,z1:Z,y1:tt,tall:ot};i.colliders.push(lt);let Ct=Math.max(0,Math.floor(k/2)),Ne=Math.min(45,Math.floor(F/2)),Gt=Math.max(0,Math.floor(Q/2)),ne=Math.min(45,Math.floor(Z/2));for(let rt=Gt;rt<=ne;rt++)for(let gt=Ct;gt<=Ne;gt++){let pt=rt*46+gt;i.colGrid[pt]||(i.colGrid[pt]=[]),i.colGrid[pt].push(lt)}let re=new Qt;re.compose(new D((k+F)*.5,.006,(Q+Z)*.5),new yn().setFromEuler(new Tn(-Math.PI/2,0,0)),new D(Math.max(.4,(F-k)*1.28),Math.max(.4,(Z-Q)*1.28),1)),h.push(re)},p=new Ye(2,2);p.rotateX(-Math.PI/2);let d=new Qt,x=new kt,f=new kt(1,1,1),g=yp(e);for(let k=0;k<4;k++){let Q=ot=>i.floorHard?i.floorHard[ot]:0,F=0;for(let ot=0;ot<2116;ot++)i.g[ot]!==1&&Q(ot)===k&&F++;if(!F)continue;let Z=new Gn(p,g[k],F);Z.receiveShadow=!0;let tt=0;for(let ot=0;ot<46;ot++)for(let lt=0;lt<46;lt++){let Ct=ot*46+lt;i.g[Ct]===1||Q(Ct)!==k||(d.makeTranslation((lt+.5)*2,0,(ot+.5)*2),Z.setMatrixAt(tt,d),x.setHex(i.floorCol[Ct]),k===0?x.multiplyScalar(1.15):k===1||n&&k===2?x.copy(f):n&&k===3?x.setHex(14213346):x.lerp(f,.3).multiplyScalar(.85),x.multiplyScalar(.95+(lt*7+ot*13)%5*.012),Z.setColorAt(tt,x),tt++)}s.add(Z)}let y=new Ht(new Ye(r,r),_p(e));y.rotation.x=Math.PI/2,y.position.set(r/2,3.4,r/2),y.receiveShadow=!0,y.castShadow=!0,s.add(y);let _=(k,Q)=>i.at(k,Q)!==1,b=[];for(let k=0;k<46;k++)for(let Q=0;Q<46;Q++)i.at(Q,k)===1&&(_(Q+1,k)||_(Q-1,k)||_(Q,k+1)||_(Q,k-1))&&b.push([Q,k]);let E=(k,Q,F,Z)=>{let tt=k,ot=Q;for(;tt>=0&&ot>=0&&tt<46&&ot<46;){if(i.at(tt,ot)!==1)return!1;tt+=F,ot+=Z}return!0},M=bp(t,e),v=new Ye(2,3.4-.75),S=[],P=[],A=[],I=new Set;for(let[k,Q]of b)for(let[F,Z,tt]of[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){if(!_(k+F,Q+Z)||!E(k-F,Q-Z,-F,-Z))continue;I.add(Q*46+k);let ot=new He;ot.position.set((k+.5+F*.502)*2,.4+(3.4-.75)/2,(Q+.5+Z*.502)*2),ot.rotation.y=tt,ot.updateMatrix(),S.push(ot.matrix);let lt=new He;if(lt.position.set((k+.5+F*.505-Z*.5)*2,(3.4-.35)/2+.2,(Q+.5+Z*.505+F*.5)*2),lt.updateMatrix(),A.push(lt.matrix),(k*3+Q)%5===0&&c.push({x:(k+.5+F*1.2)*2,y:2.2,z:(Q+.5+Z*1.2)*2,c:n?10798794:16754780,i:n?2.3:3.8,d:n?15:10,k:n?1.35:1.2}),(k+Q)%2===0){let Ct=new He;Ct.position.set((k+.5+F*1.45)*2,1.55,(Q+.5+Z*1.45)*2),Ct.rotation.set(0,tt,0),Ct.rotateX(-.62),Ct.updateMatrix(),P.push(Ct.matrix)}}let N=b.filter(([k,Q])=>!I.has(Q*46+k)),H=b.filter(([k,Q])=>I.has(Q*46+k)),L=new je(2,3.4,2);L.translate(0,3.4/2,0);let V=vp(e);if(N.length){let k=new Gn(L,V,N.length);k.castShadow=!0,k.receiveShadow=!0,N.forEach(([Q,F],Z)=>{d.makeTranslation((Q+.5)*2,0,(F+.5)*2),k.setMatrixAt(Z,d)}),s.add(k)}if(H.length){let k=new Gn(L,V,H.length);k.castShadow=!1,k.receiveShadow=!0,H.forEach(([Q,F],Z)=>{d.makeTranslation((Q+.5)*2,0,(F+.5)*2),k.setMatrixAt(Z,d)}),s.add(k)}if(A.length){let k=new Gn(new je(.14,3.4-.35,.14),new pn({color:1446416,roughness:.4,metalness:.65}),A.length);k.castShadow=!0,k.receiveShadow=!0,A.forEach((Q,F)=>k.setMatrixAt(F,Q)),s.add(k)}if(S.length){let k=new Gn(v,M,S.length);S.forEach((Q,F)=>k.setMatrixAt(F,Q)),s.add(k)}if(P.length){let k=Sp(64,128,(F,Z,tt)=>{let ot=F.createLinearGradient(0,0,0,tt);n?(ot.addColorStop(0,"rgba(175,212,216,0)"),ot.addColorStop(.22,"rgba(175,212,216,0.82)"),ot.addColorStop(.7,"rgba(120,168,174,0.32)"),ot.addColorStop(1,"rgba(80,125,130,0)")):(ot.addColorStop(0,"rgba(255,214,138,0)"),ot.addColorStop(.22,"rgba(255,214,138,0.85)"),ot.addColorStop(.7,"rgba(255,196,112,0.35)"),ot.addColorStop(1,"rgba(255,180,96,0)")),F.fillStyle=ot,F.fillRect(0,0,Z,tt),F.globalCompositeOperation="destination-in";let lt=F.createLinearGradient(0,0,Z,0);lt.addColorStop(0,"rgba(0,0,0,0)"),lt.addColorStop(.3,"rgba(0,0,0,1)"),lt.addColorStop(.7,"rgba(0,0,0,1)"),lt.addColorStop(1,"rgba(0,0,0,0)"),F.fillStyle=lt,F.fillRect(0,0,Z,tt),F.globalCompositeOperation="source-over"}),Q=new Gn(new Ye(1.75,3.8),new Me({map:k,transparent:!0,opacity:n?.15:.11,blending:_i,depthWrite:!1,side:vn,fog:!1}),P.length);P.forEach((F,Z)=>Q.setMatrixAt(Z,F)),s.add(Q)}for(let k of i.rooms){let Q=Math.max(1,Math.floor(k.w*k.h/30));for(let F=0;F<Q;F++){let Z=(k.x+k.w*(F+.5)/Q)*2,tt=(k.y+k.h/2)*2;c.push({x:Z,y:3,z:tt,c:n?12769500:16763024,i:n?2.1:3.2,d:n?17:14,k:n?1.4:1.15})}}Mp(s,i,b,_);let W=Ju(),R=(k,Q=.8,F=0)=>new pn({color:k,roughness:Q,metalness:F}),G=(k,Q,F,Z,tt=0,ot=0,lt=0)=>{let Ct=new Ht(new je(k,Q,F),Z);return Ct.position.set(tt,ot+Q/2,lt),Ct},O=new ke;for(let k of i.props){let Q=new ke;(Qu[k.kind]||Qu.table)(Q,W,e);let F=(k.x+.5)*2,Z=(k.y+.5)*2;Q.position.set(F,0,Z),Q.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][k.face]??0,Q.updateMatrixWorld(!0);let tt=new An().setFromObject(Q);if(k.kind==="planter")m(F-.36,Z-.36,F+.36,Z+.36,tt.max.y,!!k.tall);else{let ot=tt.max.x-tt.min.x>.4?.02:0,lt=tt.max.z-tt.min.z>.4?.02:0;m(tt.min.x+ot,tt.min.z+lt,tt.max.x-ot,tt.max.z-lt,tt.max.y,!!k.tall)}O.add(Q)}Ku(O,s,!0);let q={drawer:()=>[G(1.3,.9,.7,W.wood,0,0,-.55),G(1.1,.04,.02,W.brass,0,.6,-.19)],suitcase:()=>[G(.9,.35,.6,W.red,0,0,-.3),G(.3,.06,.06,W.dark,0,.35,-.3)],minibar:()=>[G(.8,1,.7,W.dark,0,0,-.55),G(.7,.85,.02,R(4872796),0,.08,-.19)],medbox:()=>[G(.9,.6,.5,W.cream,0,.6,-.7),G(.3,.1,.02,W.red,0,.85,-.44)],weaponcase:()=>[G(1.5,.45,.7,R(4147770),0,0,-.45),G(1.5,.04,.72,W.steel,0,.45,-.45)],pc:()=>[G(.5,.9,.9,W.dark,0,0,-.45),G(.04,.5,.6,R(2797823),.26,.2,-.45)],safe:()=>[G(1,1.1,.9,R(3815996),0,0,-.45),G(.18,.18,.04,W.brass,.15,.6,0)],gallery:()=>[G(1,.9,1,W.marble,0,0,-.3),G(.9,.8,.9,W.glass,0,.9,-.3)],serverrack:()=>[G(1.25,2.25,.72,W.darkMetal,0,0,-.46),G(1.08,2.02,.03,W.rackFace,0,.11,-.095),G(1.12,2.08,.025,W.glass,0,.1,-.075),G(.025,.42,.03,W.black,-.5,.95,-.055),G(.025,.42,.03,W.black,.5,.95,-.055)],cybercase:()=>[G(.96,.88,.96,W.darkMarble,0,0,-.32),G(.86,.9,.86,W.glass,0,.88,-.32),G(.9,.06,.9,W.darkMetal,0,1.78,-.32),G(.78,.02,.78,W.whiteLed,0,1.75,-.32),G(.32,.24,.32,W.steel,0,1.18,-.32),G(.14,.14,.14,W.cyanLed,0,1.23,-.32)],terminal:()=>[G(.68,1.05,.56,W.darkMetal,0,0,-.42),G(.56,.4,.03,W.termScreen,0,1.05,-.3)]},K=new Gs(.16);for(let k of i.containers){let Q=new ke;(q[k.kind]||q.drawer)().forEach(ot=>Q.add(ot)),Q.position.set((k.x+.5)*2,0,(k.y+.5)*2),Q.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][k.face]??0,Q.traverse(ot=>{ot.isMesh&&(ot.castShadow=!0,ot.receiveShadow=!0)}),s.add(Q),Q.updateMatrixWorld(!0);let F=new An().setFromObject(Q),Z=k.kind==="serverrack"||k.kind==="cybercase";Z&&(i.g[k.y*46+k.x]=2),m(F.min.x,F.min.z,F.max.x,F.max.z,F.max.y,Z);let tt=new Ht(K,new Me({color:n?6092768:16757596,fog:!1}));tt.position.set((k.x+.5)*2,Z?2.45:1.9,(k.y+.5)*2),s.add(tt),k.mesh=Q,k.marker=tt}if(h.length){let k=Sp(64,64,(F,Z,tt)=>{let ot=F.createRadialGradient(Z/2,tt/2,Z*.12,Z/2,tt/2,Z*.5);ot.addColorStop(0,"rgba(14,8,4,0.52)"),ot.addColorStop(.55,"rgba(14,8,4,0.24)"),ot.addColorStop(1,"rgba(14,8,4,0)"),F.fillStyle=ot,F.fillRect(0,0,Z,tt)}),Q=new Gn(new Ye(1,1),new Me({map:k,transparent:!0,depthWrite:!1}),h.length);h.forEach((F,Z)=>Q.setMatrixAt(Z,F)),s.add(Q)}for(let k of i.extracts){if(!k.active)continue;let Q=k.x*2,F=k.y*2,Z=new Ht(new Ta(2.3,2.6,48),new Me({color:8380559,transparent:!0,opacity:.8,side:vn,fog:!1}));Z.rotation.x=-Math.PI/2,Z.position.set(Q,.03,F),s.add(Z);let tt=new Ht(new kn(2.5,2.5,3.4,40,1,!0),new Me({color:8380559,transparent:!0,opacity:.09,side:vn,depthWrite:!1,fog:!1}));tt.position.set(Q,3.4/2,F),s.add(tt),c.push({x:Q,y:1.5,z:F,c:8380559,i:8,d:8,k:1.4}),k.ring=Z,k.col=tt}return t.shadowMap.needsUpdate=!0,u}function Pc(i,t,e){let n=[];for(let a=0;a<e;a++){let o=new Yi(16763024,0,10,1.2);i.add(o),n.push(o)}let s=t.map(()=>0),r=t.map((a,o)=>o);return{pool:n,update(a,o){for(let c=0;c<t.length;c++)s[c]=Math.hypot(t[c].x-a,t[c].z-o);r.sort((c,u)=>s[c]-s[u]);let l=t.length>e?s[r[e]]:1e9;n.forEach((c,u)=>{let h=t[r[u]];if(!h){c.intensity=0;return}c.position.set(h.x,h.y,h.z),c.color.setHex(h.c),c.distance=h.d,c.decay=h.k,c.intensity=h.i*Math.min(1,(l-s[r[u]])/3)})},dispose(){n.forEach(a=>i.remove(a))}}}var Dc={},Lc=new Uint8Array(256);for(let i=0;i<256;i++)Lc[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function wp(i){if(Dc.halcyon)return;let t=["p9","vesper","halcyon","breaker","marrow"],e=new Kn;e.environment=kr(i),e.environmentIntensity=1.3,e.add(new $i(16771276,2501174,1));let n=new vi(16765594,2.3);n.position.set(2.4,3,2.8),e.add(n);let s=new vi(8959231,1.2);s.position.set(-2.5,1.4,-2),e.add(s);let r=i.getRenderTarget(),a=i.getClearColor(new kt),o=i.getClearAlpha(),l=i.shadowMap.enabled;i.shadowMap.enabled=!1,i.setClearColor(0,0);try{for(let c of t){let u=qt[c],h=u.w*112,m=u.h*112,p=mp(c);p.rotation.set(.08,Math.PI/2-.14,-.04),p.updateMatrixWorld(!0);let d=new An().setFromObject(p),x=d.getCenter(new D),f=d.getSize(new D);p.position.sub(x),e.add(p);let g=h/m,y=Math.max(f.y*.5,f.x*.5/g)*1.14,_=y*g,b=new yi(-_,_,y,-y,.05,10);b.position.set(0,0,3),b.lookAt(0,0,0);let E=new Qe(h,m,{format:Wn,type:Cn,depthBuffer:!0});i.setRenderTarget(E),i.clear(!0,!0,!0),i.render(e,b);let M=new Uint8Array(h*m*4);i.readRenderTargetPixels(E,0,0,h,m,M);let v=document.createElement("canvas");v.width=h,v.height=m;let S=v.getContext("2d"),P=S.createImageData(h,m),A=P.data;for(let I=0;I<m;I++){let N=m-1-I;for(let H=0;H<h;H++){let L=(N*h+H)*4,V=(I*h+H)*4;A[V]=Lc[M[L]],A[V+1]=Lc[M[L+1]],A[V+2]=Lc[M[L+2]],A[V+3]=M[L+3]}}S.putImageData(P,0,0),Dc[c]=v.toDataURL("image/png"),e.remove(p),bc(p),E.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(a,o),i.shadowMap.enabled=l}}var _e=(i,t,e)=>`<svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg"><defs>${t}</defs>${e}</svg>`,se=(i,t,e,n,s,r)=>`<linearGradient id="${i}" x1="${t}" y1="${e}" x2="${n}" y2="${s}">${r.map(([a,o])=>`<stop offset="${a}" stop-color="${o}"/>`).join("")}</linearGradient>`,Ic=(i,t,e,n,s)=>`<radialGradient id="${i}" cx="${t}" cy="${e}" r="${n}">${s.map(([r,a])=>`<stop offset="${r}" stop-color="${a}"/>`).join("")}</radialGradient>`,U_={a9:_e("0 0 64 64",se("a9b","0","0","1","0",[["0%","#8b6324"],["40%","#f2ca74"],["75%","#c7923a"],["100%","#6d4a18"]])+se("a9t","0","0","1","0",[["0%","#783c1a"],["45%","#e0894a"],["100%","#5c2c12"]]),`<g transform="translate(8,8)">
      ${[0,14,28].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join("")}
    </g>`),a556:_e("0 0 64 64",se("a5b","0","0","1","0",[["0%","#7d5b20"],["35%","#e6be6a"],["70%","#b58432"],["100%","#5e4214"]])+se("a5t","0","0","1","0",[["0%","#683416"],["45%","#d47e42"],["100%","#4d240d"]]),`<g transform="translate(8,4)">
      ${[0,15,30].map(i=>`<g transform="translate(${i},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join("")}
    </g>`),a12:_e("0 0 64 64",se("a12r","0","0","1","0",[["0%","#6e1612"],["35%","#c9332b"],["75%","#9e211b"],["100%","#520f0c"]])+se("a12b","0","0","1","0",[["0%","#826023"],["45%","#ecc56f"],["100%","#5e4314"]]),`<g transform="translate(10,6)">
      ${[0,22].map(i=>`<g transform="translate(${i},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join("")}
    </g>`),a762:_e("0 0 64 64",se("a7b","0","0","1","0",[["0%","#70521c"],["40%","#e0b862"],["75%","#aa7c2c"],["100%","#563c10"]])+se("a7t","0","0","1","0",[["0%","#623014"],["45%","#cc7438"],["100%","#4a210c"]]),`<g transform="translate(8,3)">
      ${[0,16,32].map(i=>`<g transform="translate(${i},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join("")}
    </g>`),vest1:_e("0 0 64 64",se("v1","0","0","0","1",[["0%","#3d4d63"],["100%","#222b38"]]),`<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`),vest2:_e("0 0 64 64",se("v2","0","0","0","1",[["0%","#4d5742"],["100%","#2b3224"]]),`<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26,32,38].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#20261b" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join("")}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`),vest3:_e("0 0 64 64",se("v3","0","0","0","1",[["0%","#383a42"],["100%","#1a1b20"]])+se("v3p","0","0","1","1",[["0%","#555863"],["100%","#23252b"]]),`<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25,31,37].map(i=>`<line x1="17" y1="${i}" x2="47" y2="${i}" stroke="#15161a" stroke-width="2"/>`).join("")}
     ${[18,28,38].map(i=>`<rect x="${i}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join("")}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`),bag1:_e("0 0 64 64",se("b1","0","0","1","1",[["0%","#615446"],["100%","#362d24"]]),`<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`),bag2:_e("0 0 64 64",se("b2","0","0","1","1",[["0%","#4d5846"],["100%","#283024"]]),`<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`),bag3:_e("0 0 64 84",se("b3","0","0","1","1",[["0%","#3b4a5e"],["100%","#1d2530"]]),`<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`),band:_e("0 0 64 64",se("bnd","0","0","1","1",[["0%","#f2ece1"],["100%","#bfb5a4"]]),`<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`),medkit:_e("0 0 64 112",se("mk","0","0","1","1",[["0%","#d9382e"],["100%","#871c16"]]),`<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`),stim:_e("0 0 64 64",se("st1","0","0","1","1",[["0%","#ffd86b"],["100%","#c9881a"]]),`<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`),keycard:_e("0 0 64 64",se("kc","0","0","1","1",[["0%","#4a4e57"],["100%","#23262b"]]),`<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`),lighter:_e("0 0 64 64",se("lt","0","0","1","1",[["0%","#ffe082"],["50%","#d99e32"],["100%","#875c14"]]),`<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`),towel:_e("0 0 64 64",se("tw","0","0","1","1",[["0%","#ffffff"],["100%","#cfc7ba"]]),`<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`),wine:_e("0 0 64 112",se("wn","0","0","1","0",[["0%","#243018"],["40%","#4d6134"],["100%","#182110"]]),`<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`),champagne:_e("0 0 64 112",se("ch","0","0","1","0",[["0%","#38451e"],["45%","#6e823c"],["100%","#252e12"]])+se("chf","0","0","1","0",[["0%","#b58428"],["50%","#ffe082"],["100%","#8f6318"]]),`<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`),cigar:_e("0 0 112 64",se("cg","0","0","1","1",[["0%","#754120"],["100%","#3d1f0d"]]),`<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20,30,40].map(i=>`<rect x="18" y="${i}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${i}" width="8" height="7" fill="#d9a441"/>`).join("")}`),phone:_e("0 0 64 64",se("ph","0","0","1","1",[["0%","#38465e"],["100%","#151b24"]]),`<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`),cash:_e("0 0 64 64",se("cs","0","0","1","1",[["0%","#5aa366"],["100%","#2c5c34"]]),`<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`),ssd:_e("0 0 64 64",se("ss","0","0","1","1",[["0%","#4a5568"],["100%","#1e242e"]]),`<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`),laptop:_e("0 0 64 64",se("lp","0","0","1","1",[["0%","#62b0ff"],["100%","#1d3c66"]]),`<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`),gpu:_e("0 0 112 64",se("gp","0","0","1","1",[["0%","#3b404a"],["100%","#1a1c21"]]),`<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`),watch:_e("0 0 64 64",se("wt","0","0","1","1",[["0%","#ffe48a"],["50%","#d49b35"],["100%","#785112"]])+Ic("wtf","0.5","0.5","0.5",[["0%","#2b241c"],["100%","#0f0c09"]]),`<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`),jewel:_e("0 0 64 64",se("jw","0","0","1","1",[["0%","#6b222e"],["100%","#2e0d12"]]),`<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`),painting:_e("0 0 64 168",se("pt","0","0","0","1",[["0%","#241814"],["50%","#a85528"],["100%","#f2b866"]]),`<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`),vase:_e("0 0 64 96",se("vs","0","0","1","0",[["0%","#b8cad6"],["35%","#ffffff"],["75%","#a2b8c7"],["100%","#6e8391"]]),`<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`),goldbar:_e("0 0 64 64",se("gb1","0","0","1","1",[["0%","#fff4b8"],["45%","#ffca42"],["100%","#a86b0c"]])+se("gb2","0","0","0","1",[["0%","#ffd866"],["100%","#9c6008"]]),`<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`),heart:_e("0 0 64 64",Ic("ht","0.4","0.35","0.65",[["0%","#fff0a8"],["30%","#ff4a38"],["75%","#b81018"],["100%","#5c0408"]]),`<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`),neurochip:_e("0 0 64 64",se("nc1","0","0","1","1",[["0%","#284a45"],["100%","#0e1c1a"]])+se("nc2","0","0","1","1",[["0%","#80fff0"],["100%","#1ab8a0"]]),`<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20,28,36,44].map(i=>`<line x1="${i}" y1="6" x2="${i}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${i}" y1="52" x2="${i}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${i}" x2="12" y2="${i}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${i}" x2="58" y2="${i}" stroke="#d4a654" stroke-width="2"/>`).join("")}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`),matrixkey:_e("0 0 64 64",se("mk1","0","0","1","1",[["0%","#3b484c"],["100%","#151c1e"]])+se("mk2","0","0","1","0",[["0%","#62ffe8"],["100%","#18b098"]]),`<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`),aibox:_e("0 0 64 64",se("ab1","0","0","1","1",[["0%","#2a3338"],["100%","#0f1417"]])+Ic("ab2","0.5","0.5","0.5",[["0%","#9afff0"],["45%","#26d4bc"],["100%","#092420"]]),`<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`),qcore:_e("0 0 64 64",Ic("qc1","0.5","0.45","0.55",[["0%","#ffffff"],["30%","#7affea"],["75%","#109c88"],["100%","#042622"]]),`<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`)};function Ep(i){return Dc[i]?`<img src="${Dc[i]}" alt="" draggable="false">`:U_[i]||""}var ro=new Map,td=()=>{},ju=()=>[],so=()=>{};function Tp(i){i.refresh&&(td=i.refresh),i.menu&&(ju=i.menu),i.toast&&(so=i.toast)}function ed(){ro.clear()}var mn=i=>"\xA5"+Math.round(i).toLocaleString("en-US");function Br(i,t){let e=Le(i),n=Ki[e.rarity],s=document.createElement("div");if(s.className="itm r"+e.rarity+(i.hidden?" hid":""),s.style.width=`calc(${Qi(i)} * var(--cell) - 2px)`,s.style.height=`calc(${Ks(i)} * var(--cell) - 2px)`,s.style.setProperty("--rc",n.color),i.hidden)return s.innerHTML='<span class="q">?</span>',s;let r="";e.stack?r=i.qty:e.type==="weapon"?r=`${i.mag}/${On[e.weapon].mag}`:e.type==="armor"?r=`${Math.ceil(i.dur)}/${e.armor.dur}`:e.type==="backpack"&&i.grid&&i.grid.items.length&&(r=i.grid.items.length+"\u4EF6");let a=i.rot&&e.w!==e.h?` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${e.w} * var(--cell) - .5rem);height:calc(${e.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"`:"";return s.innerHTML=`<div class="ic"${a}>${Ep(i.key)}</div><b class="${i.rot?"rot":""}">${e.short}</b>${r!==""?`<em>${r}</em>`:""}`,s.dataset.id=i.id,s}function zr(i,t,e={}){i.innerHTML="";let n=document.createElement("div");n.className="grid"+(e.cls?" "+e.cls:""),n.style.width=`calc(${t.w} * var(--cell))`,n.style.height=`calc(${t.h} * var(--cell))`,n.dataset.drop="1",ro.set(n,{kind:"grid",grid:t,owner:e.owner,el:n,readonly:e.readonly});for(let s of t.items){let r=Br(s.item);r.style.left=`calc(${s.x} * var(--cell) + 1px)`,r.style.top=`calc(${s.y} * var(--cell) + 1px)`,s.item.hidden||Cp(r,s.item,{kind:"grid",grid:t,owner:e.owner,readonly:e.readonly}),n.appendChild(r)}return i.appendChild(n),n}function Ap(i,t,e,n,s,r){i.innerHTML="";let a=document.createElement("div");a.className="slot-box",a.dataset.drop="1";let o=e();if(a.innerHTML=`<span class="sl-k">${t}</span>`,o){let l=Br(o);l.classList.add("in-slot"),l.style.width="",l.style.height="",Cp(l,o,{kind:"slot",get:e,set:n,owner:r}),a.appendChild(l)}ro.set(a,{kind:"slot",get:e,set:n,accept:s,owner:r,el:a}),i.appendChild(a)}function Rp(i,t){ro.set(i,{kind:"eater",fn:t,el:i})}var Kt=null;function Cp(i,t,e){i.addEventListener("pointerdown",n=>{if(n.button!==0||e.readonly)return;n.preventDefault(),js();let s=i.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cellpx"))||s.width/Qi(t);Kt={item:t,src:e,el:i,ox:n.clientX-s.left,oy:n.clientY-s.top,rot0:t.rot,cellPx:r,moved:!1,sx:n.clientX,sy:n.clientY}}),i.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),js(),B_(n.clientX,n.clientY,ju(t,e))}),i.addEventListener("pointerenter",n=>z_(t,i)),i.addEventListener("pointerleave",js),i.addEventListener("dblclick",()=>{let n=ju(t,e);n[0]&&n[0].fn()})}addEventListener("pointermove",i=>{if(Kt&&!(!Kt.moved&&Math.hypot(i.clientX-Kt.sx,i.clientY-Kt.sy)<5)){if(!Kt.moved){Kt.moved=!0,Kt.ghost=Br(Kt.item),Kt.ghost.classList.add("drag-ghost"),document.body.appendChild(Kt.ghost),Kt.el.classList.add("dragging");let t=Kt.el.getBoundingClientRect();Kt.cellPx=t.width/Qi(Kt.item)}Kt.ghost.style.left=i.clientX-Kt.ox+"px",Kt.ghost.style.top=i.clientY-Kt.oy+"px",F_(i)}});addEventListener("keydown",i=>{if(Kt&&Kt.moved&&i.code==="KeyR"){let t=Le(Kt.item);if(t.w===t.h)return;Kt.item.rot=!Kt.item.rot;let e=Br(Kt.item);e.classList.add("drag-ghost"),e.style.left=Kt.ghost.style.left,e.style.top=Kt.ghost.style.top,Kt.ghost.replaceWith(e),Kt.ghost=e,[Kt.ox,Kt.oy]=[Kt.oy,Kt.ox]}});function Pp(i,t=Kt){t.ghost&&(t.ghost.style.display="none");let e=document.elementFromPoint(i.clientX,i.clientY);for(t.ghost&&(t.ghost.style.display="");e&&!(e.dataset&&e.dataset.drop);)e=e.parentElement;return e?ro.get(e):null}function Ip(i,t,e=Kt){let n=i.el.getBoundingClientRect(),s=n.width/i.grid.w;return[Math.round((t.clientX-e.ox-n.left)/s),Math.round((t.clientY-e.oy-n.top)/s)]}var si=null;function F_(i){si&&(si.remove(),si=null),document.querySelectorAll(".sellzone.ok").forEach(r=>r.classList.remove("ok"));let t=Pp(i);if(!t)return;if(t.kind==="slot"){t.el.classList.toggle("ok",!!t.accept(Kt.item));return}if(t.kind==="eater"){t.el.classList.add("ok");return}let[e,n]=Ip(t,i),s=!t.readonly&&Ya(t.grid,Qi(Kt.item),Ks(Kt.item),e,n,Kt.item)&&Lp(Kt.item,t);si=document.createElement("div"),si.className="drop-hl "+(s?"ok":"no"),si.style.left=`calc(${e} * var(--cell))`,si.style.top=`calc(${n} * var(--cell))`,si.style.width=`calc(${Qi(Kt.item)} * var(--cell))`,si.style.height=`calc(${Ks(Kt.item)} * var(--cell))`,t.el.appendChild(si)}function Lp(i,t){let e=Le(i);return!(e.type==="backpack"&&i.grid&&i.grid.items.length||e.type==="backpack"&&i.grid===t.grid)}addEventListener("pointerup",i=>{if(!Kt)return;let t=Kt;if(Kt=null,si&&(si.remove(),si=null),document.querySelectorAll(".slot-box.ok, .sellzone.ok").forEach(s=>s.classList.remove("ok")),!t.moved)return;let e=Pp(i,t);t.ghost.remove(),t.el.classList.remove("dragging"),e&&k_(t.item,t.src,e,i,t)||(t.item.rot=t.rot0),td()});function Nc(i,t){if(t.kind==="grid"){let n=ep(t.grid,i);return ni(t.grid,i),()=>Za(t.grid,i,n.x,n.y)}let e=t.get();return t.set(null),()=>t.set(e)}function k_(i,t,e,n,s){if(e.readonly)return!1;if(e.kind==="eater")return e.fn(i)?(Nc(i,t),!0):!1;if(e.kind==="slot"){if(!e.accept(i))return so("\u8FD9\u4E2A\u69FD\u4F4D\u653E\u4E0D\u4E0B\u5B83"),!1;let l=e.get();if(l===i||e.guard&&!e.guard(i))return!1;let c=Nc(i,t);if(l){if(Le(l).type==="backpack"&&l.grid&&l.grid.items.length)return c(),so("\u5148\u6E05\u7A7A\u5F53\u524D\u80CC\u5305"),!1;if(t.kind==="grid"){let u={x:0,y:0},h=O_(t.grid,l);if(!h)return c(),so("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362\u88C5\u5907"),!1;l.rot=h.rot,Za(t.grid,l,h.x,h.y)}else if(t.accept?t.accept(l):Le(l).slot===Le(i).slot)t.set(l);else return c(),!1}return i.rot=!1,e.set(i),!0}if(!Lp(i,e))return so("\u5148\u6E05\u7A7A\u80CC\u5305\u91CC\u7684\u4E1C\u897F"),!1;let[r,a]=Ip(e,n,s),o=Le(i);if(o.stack){for(let l of e.grid.items)if(!(l.item===i||l.item.key!==i.key)&&r>=l.x&&a>=l.y&&r<l.x+Qi(l.item)&&a<l.y+Ks(l.item)){let c=o.stack-l.item.qty;if(c<=0)return!1;let u=Math.min(c,i.qty);return l.item.qty+=u,i.qty-=u,i.qty<=0&&Nc(i,t),!0}}return Ya(e.grid,Qi(i),Ks(i),r,a,i)?(Nc(i,t),Za(e.grid,i,r,a),!0):!1}function O_(i,t){for(let e of[!1,!0]){let n=Le(t),s=e?n.h:n.w,r=e?n.w:n.h;for(let a=0;a<=i.h-r;a++)for(let o=0;o<=i.w-s;o++)if(Ya(i,s,r,o,a))return{x:o,y:a,rot:e}}return null}var ui=null;function B_(i,t,e){if(Or(),!e.length)return;ui=document.createElement("div"),ui.className="ctx";for(let s of e){let r=document.createElement("button");r.innerHTML=s.label,s.danger&&(r.className="danger"),r.onclick=()=>{Or(),s.fn(),td()},ui.appendChild(r)}document.body.appendChild(ui);let n=ui.getBoundingClientRect();ui.style.left=Math.min(i,innerWidth-n.width-8)+"px",ui.style.top=Math.min(t,innerHeight-n.height-8)+"px"}function Or(){ui&&(ui.remove(),ui=null)}addEventListener("pointerdown",i=>{ui&&!ui.contains(i.target)&&Or()},!0);var Ui=null;function z_(i,t){if(Kt)return;js();let e=Le(i),n=Ki[e.rarity],s="";if(e.type==="weapon"){let l=On[e.weapon];s=`<div class="tl">\u4F24\u5BB3 <b>${l.dmg}${l.pellets>1?"\xD7"+l.pellets:""}</b></div><div class="tl">\u5C04\u901F <b>${l.rpm}</b> RPM \xB7 ${l.auto?"\u5168\u81EA\u52A8":"\u534A\u81EA\u52A8"}</div><div class="tl">\u5F39\u5323 <b>${i.mag}/${l.mag}</b> \xB7 \u53E3\u5F84 ${qt[Object.keys(qt).find(c=>qt[c].caliber===l.caliber)].short}</div>`}e.type==="armor"&&(s=`<div class="tl">\u9632\u62A4\u7B49\u7EA7 <b>${e.armor.cls}</b> \xB7 \u51CF\u4F24 <b>${Math.round(e.armor.cut*100)}%</b></div><div class="tl">\u8010\u4E45 <b>${Math.ceil(i.dur)}/${e.armor.dur}</b></div>`),e.type==="backpack"&&(s=`<div class="tl">\u5BB9\u91CF <b>${e.grid[0]}\xD7${e.grid[1]}</b></div>`),e.type==="med"&&(s=`<div class="tl">\u6062\u590D <b>${e.heal}</b> \u751F\u547D \xB7 \u7528\u65F6 ${e.time}s</div>`),e.stack&&(s+=`<div class="tl">\u6570\u91CF <b>${i.qty}/${e.stack}</b></div>`),Ui=document.createElement("div"),Ui.className="tip",Ui.innerHTML=`<div class="tk" style="color:${n.color}">${n.name}</div><div class="tn">${e.name}</div>${s}<div class="tv">\u4EF7\u503C <b>${mn(Si(i))}</b></div><div class="th">\u53F3\u952E\uFF1A\u66F4\u591A\u64CD\u4F5C \xB7 \u62D6\u52A8\u4E2D\u6309 R \u65CB\u8F6C</div>`,document.body.appendChild(Ui);let r=t.getBoundingClientRect(),a=Ui.getBoundingClientRect(),o=r.right+8;o+a.width>innerWidth-8&&(o=r.left-a.width-8),Ui.style.left=Math.max(8,o)+"px",Ui.style.top=Math.max(8,Math.min(r.top,innerHeight-a.height-8))+"px"}function js(){Ui&&(Ui.remove(),Ui=null)}var nd=(i,t=document)=>t.querySelector(i),H_={p9:"M30 12h44l2 3v5H50l-2 3h-4l-2 9-2 2h-8l3-12-2-2h-5zM32 10h40v2H32z",vesper:"M14 16h12v4H14zM26 13h30v9H26zM56 11h22v11H56zM60 6h12v5H60zM58 22h7l2 14h-7zM72 22h6l3 10h-6zM78 13h22v3h12v5h-3l-2 6h-5l-1-6h-1l-6-3z",halcyon:"M2 15h20v3H2zM22 12h36v9H22zM58 10h30v11H58zM62 4h16v6H62zM66 21h8l4 13-8 1zM82 21h6l3 12h-6zM88 11h24l3 4v11h-8l-7-7H88z",breaker:"M4 13h58v4H4zM4 18h48v3H4zM18 21h26v5H18zM62 11h24v10H62zM84 19h6l3 10h-6zM86 12h22l6 2v10l-5 1-9-6h-14z",marrow:"M0 16h26v3H0zM26 13h34v9H26zM60 11h28v11H60zM56 3h34v6H56zM50 4h6v4h-6zM66 9h2v2h-2zM78 9h2v2h-2zM66 22h8l3 10-8 1zM82 22h6l3 11h-6zM88 11h22l5 3v12h-9l-7-6H88z"},Uc=class{constructor(t){this.root=t,t.innerHTML=`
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
    `,this.sil=t.querySelector("#h-wsil path"),this.el={};for(let s of["h-timer","h-zone","h-tape","h-feed","h-prompt","h-prog","h-extract","h-ext-name","h-ext-c","h-ext-bar","h-banner","h-hp","h-armor","h-hghost","h-hfill","h-sfill","h-stance","h-wname","h-mag","h-res","h-wrel","h-lootv","h-cross","h-hm","h-dmg","h-vign","h-bigmap"])this.el[s]=nd("#"+s,t);let e="",n={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-360;s<=720;s+=15){let r=(s%360+360)%360;e+=`<i style="left:${(s+360)*.4}rem" class="${n[r]?"c":""}">${n[r]?`<span>${n[r]}</span>`:""}</i>`}this.el["h-tape"].innerHTML=e,this.mm=nd("#h-mm canvas",t),this.big=nd("#h-bigmap canvas",t),this.ghost=1,this.bannerT=0,this.dmgInds=[],this.hitFlash=0}bakeMap(t){let e=document.createElement("canvas");e.width=e.height=184;let n=e.getContext("2d");n.fillStyle="#100c0a",n.fillRect(0,0,e.width,e.height);for(let s=0;s<46;s++)for(let r=0;r<46;r++){let a=t.at(r,s);if(a===0)n.fillStyle="rgba(200,180,150,.42)";else if(a===3)n.fillStyle="rgba(200,180,150,.26)";else if(a===2)n.fillStyle="rgba(80,60,50,.8)";else continue;n.fillRect(r*4,s*4,4,4)}n.font="bold 9px sans-serif",n.fillStyle="rgba(255,220,170,.55)",n.textAlign="center";for(let s of t.rooms)n.fillText(s.name,(s.x+s.w/2)*4,(s.y+s.h/2)*4+3);this.base=e}drawMaps(t){let e=t.player,n=t.map,s=(r,a,o)=>{let l=Math.min(2,devicePixelRatio||1),c=r.clientWidth*l,u=r.clientHeight*l;if(!c)return;r.width!==c&&(r.width=c,r.height=u);let h=r.getContext("2d");h.clearRect(0,0,c,u),h.save();let m=o?c/96:Math.min(c,u)/184;o?(h.translate(c/2,u/2),h.rotate(e.yaw),h.scale(m,m),h.translate(-e.x/2*4,-e.z/2*4)):(h.translate((c-184*m)/2,(u-184*m)/2),h.scale(m,m)),h.drawImage(this.base,0,0);for(let d of t.containers)d.opened||(h.fillStyle="#ffb35c",h.fillRect(d.x*4+1,d.y*4+1,2,2));for(let d of n.extracts)h.beginPath(),h.arc(d.x*4,d.y*4,o?5:6,0,7),h.strokeStyle=d.active?"#7fe08f":"rgba(255,90,60,.7)",h.lineWidth=2,h.stroke(),o||(h.fillStyle=d.active?"#7fe08f":"rgba(255,120,90,.8)",h.font="bold 8px sans-serif",h.textAlign="center",h.fillText(d.name+(d.active?"":"\uFF08\u5173\u95ED\uFF09"),d.x*4,d.y*4-9));for(let d of t.enemies)!d.dead&&d.spotted>0&&(h.fillStyle=`rgba(255,67,38,${Math.min(1,d.spotted)})`,h.beginPath(),h.arc(d.x/2*4,d.z/2*4,2.2,0,7),h.fill());h.restore(),h.save(),o?h.translate(c/2,u/2):(h.translate((c-184*m)/2+e.x/2*4*m,(u-184*m)/2+e.z/2*4*m),h.rotate(-e.yaw));let p=o?7*l:8*l;h.fillStyle="#fff",h.strokeStyle="#000",h.lineWidth=1.5,h.beginPath(),h.moveTo(0,-p),h.lineTo(p*.7,p*.8),h.lineTo(0,p*.35),h.lineTo(-p*.7,p*.8),h.closePath(),h.fill(),h.stroke(),h.restore()};s(this.mm,0,!0),this.el["h-bigmap"].classList.contains("hidden")||s(this.big,0,!1)}update(t,e){let n=t.player,s=this.el,r=Math.max(0,t.timeLeft);s["h-timer"].textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,s["h-timer"].classList.toggle("low",r<120);let a=t.zoneName();s["h-zone"].textContent=a;let o=(-n.yaw*180/Math.PI%360+360)%360;s["h-tape"].style.transform=`translateX(${-(o+360)*.4}rem)`;let l=Math.max(0,n.hp)/100;this.ghost=Math.max(l,this.ghost-e*.4),s["h-hp"].textContent=Math.ceil(Math.max(0,n.hp)),s["h-hfill"].style.transform=`scaleX(${l})`,s["h-hghost"].style.transform=`scaleX(${this.ghost})`,s["h-hfill"].parentElement.parentElement.classList.toggle("crit",l<.3),s["h-sfill"].style.transform=`scaleX(${n.stamina/100})`,s["h-sfill"].style.opacity=n.exhausted?.45:1;let c=t.lo.armor;s["h-armor"].innerHTML=c?`\u26E8 ${Math.ceil(c.dur)}`:"",s["h-stance"].textContent=n.crouch?"\u8E72":n.sprinting?"\u8DD1":"";let u=t.curWeapon(),h=u?u.item.key:"";h!==this.silKey&&(this.silKey=h,this.sil.setAttribute("d",H_[u?qt[h].weapon:""]||"")),u?(s["h-wname"].textContent=t.itemName(u.item),s["h-mag"].textContent=u.item.mag,s["h-res"].textContent=t.reserve(),s["h-mag"].className=u.item.mag===0?"empty":u.item.mag<=u.W.mag*.25?"low":""):(s["h-wname"].textContent="\u7A7A\u624B",s["h-mag"].textContent="\u2014",s["h-res"].textContent=""),s["h-wrel"].style.transform=`scaleX(${t.reloadT>0?1-t.reloadT/t.reloadDur:t.healT>0?1-t.healT/t.healDur:0})`;let m=t.spreadNow()*900+6;s["h-cross"].style.setProperty("--gap",Math.min(60,m)+"px"),s["h-cross"].style.opacity=t.ads?.15:1,s["h-lootv"].textContent=mn(t.carriedValue()),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),s["h-vign"].style.opacity=Math.min(1,Math.max(0,(.45-l)*1.8,this.hitFlash*.72));for(let p=this.dmgInds.length-1;p>=0;p--){let d=this.dmgInds[p];if(d.t+=e,d.t>=d.dur){d.el.remove(),this.dmgInds.splice(p,1);continue}let x=-Math.atan2(d.x-n.x,d.z-n.z)+n.yaw+Math.PI,f=d.t/d.dur,g=f<.35?1:Math.pow(1-(f-.35)/.65,1.4),y=d.t<.12?1.12-d.t/.12*.12:1;d.el.style.transform=`rotate(${x}rad) scale(${y})`,d.el.style.opacity=g.toFixed(3)}this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&s["h-banner"].classList.remove("on")),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=.05,this.drawMaps(t))}prompt(t){this.el["h-prompt"].innerHTML=t||"",this.el["h-prompt"].classList.toggle("on",!!t)}progress(t,e){let n=this.el["h-prog"];if(t==null){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("b").textContent=t,n.querySelector("i").style.transform=`scaleX(${e})`}extract(t,e,n){let s=this.el["h-extract"];if(t==null){s.classList.remove("on");return}s.classList.add("on"),this.el["h-ext-name"].textContent=t,this.el["h-ext-c"].textContent=e.toFixed(1),this.el["h-ext-bar"].style.transform=`scaleX(${1-e/n})`}banner(t,e="",n=2.6){let s=this.el["h-banner"];s.className="on "+e,s.innerHTML=t,this.bannerT=n}feed(t,e=""){let n=document.createElement("div");for(n.className="f "+e,n.innerHTML=t,this.el["h-feed"].prepend(n),setTimeout(()=>n.classList.add("out"),4200),setTimeout(()=>n.remove(),4800);this.el["h-feed"].children.length>5;)this.el["h-feed"].lastChild.remove()}hitmark(t){let e=this.el["h-hm"];e.className="on "+t,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:1,transform:"scale(1.3)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1)"}],{duration:t==="kill"?520:260})}damageFrom(t,e,n=15){let s=document.createElement("div");s.className="dmg-arc",s.innerHTML='<svg viewBox="0 0 200 200"><polygon points="100,1 111,15 89,15" fill="#ff3520"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff3520" stroke-width="8" stroke-linecap="round"/><path d="M 65.8 23.3 A 84 84 0 0 1 134.2 23.3" fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/></svg>',this.el["h-dmg"].appendChild(s),this.dmgInds.push({x:t,z:e,t:0,dur:1.8,el:s}),this.dmgInds.length>6&&this.dmgInds.shift().el.remove(),this.hitFlash=Math.min(1,this.hitFlash+Math.min(.85,.35+n/55))}toggleBig(t){this.el["h-bigmap"].classList.toggle("hidden",!t),t&&(this.mmT=0)}};var Hr={high:{name:"\u9AD8",lights:6,samples:2,bloom:!0,scale:1,maxDpr:1.5},mid:{name:"\u4E2D",lights:3,samples:0,bloom:!0,scale:1,maxDpr:1},low:{name:"\u4F4E",lights:2,samples:0,bloom:!1,scale:.8,maxDpr:1}},id=["low","mid","high"],ao=i=>Hr[i.quality]||Hr.mid;var Te=(i,t=document)=>t.querySelector(i),G_=[["primary","\u4E3B\u6B66\u5668"],["sidearm","\u624B\u67AA"],["armor","\u62A4\u7532"],["backpack","\u80CC\u5305"]],Fc=class{constructor(t){this.app=t,this.root=Te("#ui"),this.mode=null,this.tab="stash",Tp({refresh:()=>this.refresh(),menu:(e,n)=>this.menuFor(e,n),toast:e=>this.toast(e)})}get p(){return this.app.profile}get lo(){return this.app.profile.loadout}show(t,e){this.mode=t,this.data=e,this.root.classList.remove("hidden"),this.root.dataset.mode=t,js(),Or(),this.refresh()}hide(){this.mode=null,this.root.classList.add("hidden"),ed(),js(),Or()}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),1600),setTimeout(()=>e.remove(),2e3)}refresh(){ed(),this.mode==="hideout"?this.drawHideout():this.mode==="loot"?this.drawLoot():this.mode==="pause"?this.drawPause():this.mode==="result"&&this.drawResult()}gearPanel(t,e){t.innerHTML='<div class="gp-slots"></div><div class="gp-sec"><div class="sech">\u53E3\u888B</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">\u80CC\u5305 <i class="bagv"></i></div><div class="g-bag"></div></div><div class="gp-sec"><div class="sech">\u5B89\u5168\u7BB1 <i>\u6B7B\u4EA1\u4E0D\u6389\u843D</i></div><div class="g-secure"></div></div>';let n=Te(".gp-slots",t);for(let[r,a]of G_){let o=document.createElement("div");o.className="gp-slot s-"+r,n.appendChild(o),Ap(o,a,()=>this.lo[r],l=>{this.lo[r]=l,e==="raid"&&(r==="primary"||r==="sidearm")&&this.app.raid?.onGearChanged()},l=>Le(l).slot===r,e)}zr(Te(".g-pockets",t),this.lo.pockets,{owner:e});let s=bn(this.lo.backpack);s?(zr(Te(".g-bag",t),s,{owner:e}),Te(".bagv",t).textContent=mn(wi(s))):Te(".g-bag",t).innerHTML='<div class="empty">\u672A\u88C5\u5907\u80CC\u5305</div>',zr(Te(".g-secure",t),this.lo.secure,{owner:e,cls:"secure"})}drawHideout(){let t=this.p,e=t.stats;this.root.innerHTML=`
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">\u81F3\u65E5\u9152\u5E97 \xB7 47F</span><b>GOLDEN<em>HOUR</em></b><span class="mode">\u64A4 \u79BB \u884C \u52A8</span></div>
          <div class="tabs">${[["stash","\u4ED3\u5E93\u4E0E\u914D\u88C5"],["trader","\u5546\u4EBA"],["deploy","\u51FA\u53D1"]].map(([s,r])=>`<button class="tab ${this.tab===s?"on":""}" data-t="${s}">${r}</button>`).join("")}</div>
          <div class="money"><span>\u8D44\u91D1</span><b>${mn(t.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`,this.root.querySelectorAll(".tab").forEach(s=>s.onclick=()=>{this.tab=s.dataset.t,this.refresh()});let n=Te(".ho-body",this.root);if(this.tab==="stash"||this.tab==="trader"){let s=t.stash.items.filter(o=>Le(o.item).type==="loot"),r=s.reduce((o,l)=>o+Math.round(Si(l.item)*$a),0);n.innerHTML=`<div class="col gear"><div class="colh">\u5F53\u524D\u914D\u88C5 <i>\u62D6\u62FD\u88C5\u5907 \xB7 \u53F3\u952E\u66F4\u591A\u64CD\u4F5C</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">\u4ED3\u5E93 <i>${mn(wi(t.stash))}</i><button class="btn xs" id="sell-loot" ${s.length?"":"disabled"}>\u4E00\u952E\u5356\u51FA\u5962\u4F88\u54C1${s.length?` ${mn(r)}`:""}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`,Te("#sell-loot",n).onclick=()=>this.sellAllLoot(),this.gearPanel(Te(".gear-host",n),"hideout"),zr(Te(".stash-host",n),t.stash,{owner:"stash"});let a=Te(".mid",n);this.tab==="trader"?this.drawTrader(a):this.drawSummary(a)}else this.drawDeploy(n)}drawSummary(t){let e=this.p,n=e.stats,s=this.lo,r=this.deployWarnings();t.innerHTML=`<div class="colh">\u884C\u52A8\u6863\u6848</div>
      <div class="stats">${[["\u51FA\u51FB",n.raids],["\u6210\u529F\u64A4\u79BB",n.extracts],["\u9635\u4EA1",n.deaths],["\u51FB\u6740",n.kills],["\u64A4\u79BB\u7387",n.raids?Math.round(n.extracts/n.raids*100)+"%":"\u2014"],["\u6700\u9AD8\u5E26\u51FA",mn(n.best)]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join("")}</div>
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
      ${s.primary||s.sidearm?"":'<button class="btn ghost" id="kit">\u9886\u53D6\u514D\u8D39\u4FDD\u5E95\u88C5\u5907</button>'}`,t.querySelectorAll(".mp-btn").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.refresh()}),Te("#go",t).onclick=()=>this.tryDeploy(),Te("#kit",t)&&(Te("#kit",t).onclick=()=>{lp(this.p),Ms(this.p),this.toast("\u5DF2\u9886\u53D6\uFF1AP9 \u624B\u67AA + 9mm \u5B50\u5F39 + \u7EF7\u5E26"),this.refresh()})}deployWarnings(){let t=this.lo,e=[];!t.primary&&!t.sidearm&&e.push("\u6CA1\u6709\u88C5\u5907\u4EFB\u4F55\u6B66\u5668");for(let s of["primary","sidearm"])if(t[s]){let r=On[qt[t[s].key].weapon];yc([t.pockets,bn(t.backpack)].filter(Boolean),r.caliber)+t[s].mag<r.mag&&e.push(`${qt[t[s].key].short} \u7684\u5907\u5F39\u4E0D\u8DB3`)}return t.armor||e.push("\u6CA1\u6709\u62A4\u7532"),t.backpack||e.push("\u6CA1\u6709\u80CC\u5305\uFF0C\u53EA\u80FD\u7528\u53E3\u888B\u88C5\u4E1C\u897F"),[t.pockets,bn(t.backpack)].filter(Boolean).some(s=>s.items.some(r=>qt[r.item.key].type==="med"))||e.push("\u6CA1\u5E26\u533B\u7597\u7269\u54C1"),e}tryDeploy(){if(!this.lo.primary&&!this.lo.sidearm){this.toast("\u81F3\u5C11\u8981\u88C5\u5907\u4E00\u628A\u6B66\u5668");return}this.app.startRaid()}drawTrader(t){t.innerHTML='<div class="colh">\u519B\u9700\u5546\u4EBA\u300C\u8001\u9648\u300D <i>\u62D6\u7269\u54C1\u5230\u4E0B\u65B9\u51FA\u552E</i></div><div class="shop"></div><div class="sellzone" data-drop="1">\u21E3 \u62D6\u5230\u8FD9\u91CC\u51FA\u552E \u21E3</div>';let e=Te(".shop",t);for(let s of K0){let r=qt[s],a=this.p.money>=r.price,o=document.createElement("div");o.className="sh-row"+(a?"":" poor");let l=Br(cn(s));l.classList.add("in-slot"),l.style.width=l.style.height="",l.style.padding=".4rem .5rem",o.innerHTML=`<div class="sh-ic"></div><div class="sh-t"><b style="color:${Ki[r.rarity].color}">${r.name}</b><span>${r.stack?`\u4E00\u7EC4 ${r.stack} \u53D1`:r.type==="weapon"?`${On[r.weapon].dmg} \u4F24\u5BB3 \xB7 ${On[r.weapon].rpm} RPM`:r.type==="armor"?`\u9632\u62A4 ${r.armor.cls} \u7EA7 \xB7 \u51CF\u4F24 ${Math.round(r.armor.cut*100)}%`:r.type==="backpack"?`\u5BB9\u91CF ${r.grid[0]}\xD7${r.grid[1]}`:r.type==="med"?`\u6062\u590D ${r.heal}`:""}</span></div><button class="btn sm">${mn(r.price)}</button>`,Te(".sh-ic",o).appendChild(l),Te("button",o).onclick=()=>this.buy(s),e.appendChild(o)}let n=Te(".sellzone",t);this.registerSellZone(n)}registerSellZone(t){V_(t,e=>this.sell(e))}buy(t){let e=qt[t];if(this.p.money<e.price){this.toast("\u8D44\u91D1\u4E0D\u8DB3");return}let n=cn(t);if(!Ie(this.p.stash,n)){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u4E86");return}this.p.money-=e.price,Ms(this.p),this.refresh()}sell(t){let e=Math.round(Si(t)*$a);return Le(t).type==="backpack"&&t.grid&&t.grid.items.length?(this.toast("\u5148\u6E05\u7A7A\u80CC\u5305"),!1):(this.p.money+=e,Ms(this.p),this.toast(`\u5356\u51FA ${Le(t).name}  +${mn(e)}`),!0)}sellAllLoot(){let t=0,e=0;for(let n of[...this.p.stash.items])Le(n.item).type==="loot"&&(e+=Math.round(Si(n.item)*$a),ni(this.p.stash,n.item),t++);if(!t){this.toast("\u4ED3\u5E93\u91CC\u6CA1\u6709\u53EF\u5356\u51FA\u7684\u5962\u4F88\u54C1");return}this.p.money+=e,Ms(this.p),this.toast(`\u5DF2\u4E00\u952E\u5356\u51FA ${t} \u4EF6\u5962\u4F88\u54C1  +${mn(e)}`),this.refresh()}drawDeploy(t){let e=this.lo,n=this.deployWarnings(),s=bs[this.app.selectedMap]||bs.solstice,r=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Si(o),0)+wi(e.pockets)+(bn(e.backpack)?wi(bn(e.backpack)):0);t.innerHTML=`<div class="deploy">
      <div class="dp-cards">${Object.values(bs).map(a=>`<button class="dp-card ${a.id===s.id?"on":""}" data-map="${a.id}"><span class="kicker">${a.tag} \xB7 ${a.diff}</span><b>${a.name}</b><p>${a.desc}</p><em>\u4E13\u5C5E\u9AD8\u4EF7\u7269\uFF1A${a.highlights}</em></button>`).join("")}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>\u884C\u52A8\u65F6\u9650</span></div><div><b>${s.enemies}</b><span>\u654C\u4EBA\u6570\u91CF</span></div><div><b>2 / 4</b><span>\u5F00\u653E\u64A4\u79BB\u70B9</span></div><div><b>${mn(r)}</b><span>\u643A\u5E26\u88C5\u5907\u4EF7\u503C</span></div></div></div>
      <div class="checks">${n.length?n.map(a=>`<div class="ck warn">\u26A0 ${a}</div>`).join(""):'<div class="ck ok">\u2713 \u88C5\u5907\u9F50\u5168\uFF0C\u53EF\u4EE5\u51FA\u53D1</div>'}</div>
      <div class="dp-risk">\u9635\u4EA1\u5C06\u5931\u53BB\u8EAB\u4E0A\u5168\u90E8\u88C5\u5907\uFF08\u5B89\u5168\u7BB1\u9664\u5916\uFF09</div>
      <button class="btn go big" id="go">\u8FDB\u5165\u884C\u52A8\u533A\u57DF</button></div>`,t.querySelectorAll(".dp-card").forEach(a=>a.onclick=()=>{this.app.selectedMap=a.dataset.map,this.refresh()}),Te("#go",t).onclick=()=>this.tryDeploy()}drawLoot(){let t=this.data;this.root.innerHTML=`<div class="lootv">
      <div class="col gear"><div class="colh">\u4F60\u7684\u88C5\u5907 <i>\u80CC\u5305\u4EF7\u503C ${mn(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${t?`<div class="colh">${t.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>`:'<div class="colh">\u80CC\u5305</div><div class="hint">\u9760\u8FD1\u5BB9\u5668\u6309 <kbd>F</kbd> \u641C\u7D22\u3002\u53F3\u952E\u7269\u54C1\u53EF\u4EE5\u4F7F\u7528\u3001\u88C5\u5907\u6216\u4E22\u5F03\u3002</div>'}</div>
      <div class="lk">\u53F3\u952E\uFF1A\u5FEB\u901F\u8F6C\u79FB \xB7 \u62D6\u52A8\u4E2D\u6309 <kbd>R</kbd> \u65CB\u8F6C \xB7 <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> \u5173\u95ED\uFF08\u641C\u7D22\u65F6\u6E38\u620F\u4E0D\u4F1A\u6682\u505C\uFF09</div></div>`,this.gearPanel(Te(".gear-host",this.root),"raid"),t&&zr(Te(".cont-host",this.root),t.grid,{owner:"cont"}),this.lootProgress(this._lp)}lootProgress(t){this._lp=t;let e=Te(".lp-bar i",this.root),n=Te(".lp",this.root);e&&(e.parentElement.classList.toggle("on",t!=null),e.style.transform=`scaleX(${t==null?0:Math.min(1,t)})`,n.textContent=t!=null?"\u641C\u7D22\u4E2D\u2026":this.data&&this.data.grid.items.length?"":"\u7A7A\u7684")}menuFor(t,e){let n=Le(t),s=[],r=this.mode==="loot"?this.app.raid:null,a=this.lo,o=e.kind==="grid"?e.grid:null,l=()=>{o?ni(o,t):e.set(null)},c=()=>{o?Ie(o,t):e.set(t)},u=m=>{l();for(let p of m)if(p&&Ie(p,t))return!0;return c(),this.toast("\u653E\u4E0D\u4E0B\u4E86"),!1},h=[a.pockets,bn(a.backpack)].filter(Boolean);return n.slot&&e.kind==="grid"&&s.push({label:"\u88C5\u5907",fn:()=>this.equip(t,o)}),r?(e.owner==="cont"&&s.push({label:"\u62FF\u53D6",fn:()=>u(h)}),e.owner==="raid"&&this.data&&s.push({label:"\u653E\u5165"+this.data.name,fn:()=>u([this.data.grid])}),e.owner==="raid"&&e.kind==="grid"&&e.grid!==a.secure&&a.secure&&s.push({label:"\u653E\u8FDB\u5B89\u5168\u7BB1",fn:()=>u([a.secure])}),n.type==="med"&&e.owner==="raid"&&o&&s.push({label:"\u4F7F\u7528",fn:()=>{r.startHeal(t,o),this.app.closeLoot()}}),e.kind==="slot"&&s.push({label:"\u5378\u4E0B\u5230\u80CC\u5305",fn:()=>{if(n.type==="backpack"){this.toast("\u80CC\u5305\u4E0D\u80FD\u5378\u4E0B\u5230\u81EA\u5DF1\u91CC\u9762");return}u(h),r.onGearChanged()}}),e.owner!=="cont"&&s.push({label:"\u4E22\u5728\u5730\u4E0A",danger:!0,fn:()=>{if(n.type==="backpack"&&t.grid&&t.grid.items.length){this.toast("\u5148\u6E05\u7A7A\u80CC\u5305");return}l(),r.dropItem(t),r.onGearChanged()}})):(e.owner!=="stash"&&s.push({label:"\u653E\u56DE\u4ED3\u5E93",fn:()=>{if(n.type==="backpack"&&e.kind==="slot"&&t.grid&&t.grid.items.length){this.unequipBag();return}u([this.p.stash])}}),e.owner==="stash"&&s.push({label:"\u653E\u8FDB\u80CC\u5305",fn:()=>u(h)}),s.push({label:`\u51FA\u552E <i>${mn(Si(t)*$a)}</i>`,fn:()=>{this.sell(t)&&l()}})),s}equip(t,e){let n=Le(t),s=this.lo[n.slot];if(ni(e,t),s){if(n.type==="backpack"&&s.grid&&s.grid.items.length){let r=bn(t),a=[];for(let o of[...s.grid.items])ni(s.grid,o.item),Ie(r,o.item)||a.push(o.item);for(let o of a)Ie(e,o)||Ie(s.grid,o)}if(!Ie(e,s)){Ie(e,t),this.toast("\u6CA1\u6709\u7A7A\u95F4\u4EA4\u6362");return}}t.rot=!1,this.lo[n.slot]=t,this.mode==="loot"&&this.app.raid.onGearChanged(),this.refresh()}unequipBag(){let t=this.lo.backpack;if(t){for(let e of[...t.grid.items])Ie(this.p.stash,e.item)&&ni(t.grid,e.item);if(t.grid.items.length){this.toast("\u4ED3\u5E93\u653E\u4E0D\u4E0B\u80CC\u5305\u91CC\u7684\u4E1C\u897F");return}Ie(this.p.stash,t)?this.lo.backpack=null:this.toast("\u4ED3\u5E93\u6EE1\u4E86")}}drawPause(){let t=this.app.settings;this.root.innerHTML=`<div class="pause"><span class="kicker">\u884C\u52A8\u8FDB\u884C\u4E2D</span><h1>\u5DF2\u6682\u505C</h1>
      <div class="pz-set"><label>\u9F20\u6807\u7075\u654F\u5EA6 <output>${t.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${t.sens}">
      <label>\u97F3\u91CF <output>${Math.round(t.vol*100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${t.vol}">
      <label>\u753B\u8D28\uFF08\u4F4E / \u4E2D / \u9AD8\uFF09</label><button class="tog on" id="t-q">${(Hr[t.quality]||Hr.mid).name}</button>
      <label>\u753B\u9762\u540E\u671F\uFF08\u6CDB\u5149\u3001\u8C03\u8272\uFF09</label><button class="tog${t.post!==!1?" on":""}" id="t-post">${t.post!==!1?"\u5F00":"\u5173"}</button>
      <label>\u663E\u793A\u5E27\u7387</label><button class="tog${t.fps?" on":""}" id="t-fps">${t.fps?"\u5F00":"\u5173"}</button></div>
      <button class="btn go" id="resume">\u7EE7\u7EED</button><button class="btn ghost" id="quit">\u653E\u5F03\u884C\u52A8\uFF08\u89C6\u4E3A\u9635\u4EA1\uFF09</button></div>`;let e=Te("#sens",this.root),n=Te("#vol",this.root);e.oninput=()=>{t.sens=+e.value,e.previousElementSibling.querySelector("output").textContent=t.sens.toFixed(2),this.app.saveSettings()},n.oninput=()=>{t.vol=+n.value,n.previousElementSibling.querySelector("output").textContent=Math.round(t.vol*100)+"%",this.app.saveSettings()},Te("#resume",this.root).onclick=()=>this.app.resume();let s=Te("#t-q",this.root);s.onclick=()=>{let a=id.indexOf(t.quality||"mid");t.quality=id[(a+1)%3],s.textContent=Hr[t.quality].name,this.app.saveSettings(),this.app.applyQuality()};for(let[a,o,l]of[["t-post","post",!0],["t-fps","fps",!1]]){let c=Te("#"+a,this.root);c.onclick=()=>{let u=!(t[o]??l);t[o]=u,c.classList.toggle("on",u),c.textContent=u?"\u5F00":"\u5173",this.app.saveSettings()}}let r=Te("#quit",this.root);r.onclick=()=>{r.dataset.armed?this.app.raid.finish("dead"):(r.dataset.armed=1,r.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u653E\u5F03",r.classList.add("armed"))}}drawResult(){let t=this.data,e={extract:["\u64A4\u79BB\u6210\u529F","win",`\u4ECE\u300C${t.extractName}\u300D\u5B89\u5168\u64A4\u79BB`],dead:["\u9635\u4EA1","lose",t.killer?`\u88AB\u300C${t.killer}\u300D\u51FB\u5012`:"\u884C\u52A8\u5931\u8D25"],mia:["\u5931\u8E2A","lose","\u8D85\u8FC7\u884C\u52A8\u65F6\u9650\uFF0C\u672A\u80FD\u64A4\u79BB"]}[t.result],n=Math.floor(t.time/60),s=String(Math.floor(t.time%60)).padStart(2,"0");this.root.innerHTML=`<div class="result"><span class="kicker">\u884C\u52A8\u7ED3\u675F \xB7 \u81F3\u65E5\u9152\u5E97 47F</span><div class="e-t ${e[1]}">${e[0]}</div><div class="e-sub">${e[2]}</div>
      <div class="e-row"><div><b>${t.result==="extract"?mn(t.value):mn(t.saved)}</b><span>${t.result==="extract"?"\u5E26\u51FA\u7269\u8D44\u4EF7\u503C":"\u5B89\u5168\u7BB1\u4FDD\u4F4F"}</span></div><div><b>${t.kills}</b><span>\u51FB\u6740</span></div><div><b>${t.dmg}</b><span>\u9020\u6210\u4F24\u5BB3</span></div><div><b>${Math.round(t.acc*100)}%</b><span>\u547D\u4E2D\u7387</span></div><div><b>${n}:${s}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div></div>
      ${t.result!=="extract"&&t.lost?`<div class="e-lost">\u635F\u5931\u88C5\u5907\u4E0E\u7269\u8D44 <b>${mn(t.lost)}</b></div>`:""}
      ${t.unloaded?`<div class="e-sub" style="margin:0">${t.unloaded} \u4EF6\u6218\u5229\u54C1\u5DF2\u81EA\u52A8\u5B58\u5165\u4ED3\u5E93</div>`:""}
      ${t.items&&t.items.length?`<div class="e-items">${t.items.map(r=>`<span style="color:${Ki[qt[r].rarity].color}">${qt[r].name}</span>`).join("")}</div>`:""}
      <button class="btn go" id="back">\u8FD4\u56DE\u4ED3\u5E93</button></div>`,Te("#back",this.root).onclick=()=>{this.tab="stash",this.app.toHideout()}}};function V_(i,t){Rp(i,t)}var ts=class{constructor(t,e){this.k=t,this.d=e,this.x=0,this.v=0}step(t,e=0){let n=t/4;for(let s=0;s<4;s++)this.v+=(-this.k*(this.x-e)-this.d*this.v)*n,this.x+=this.v*n;return this.x}},sd=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Fi=(i,t,e)=>sd((i-t)/(e-t)),tr=(i,t)=>Math.max(-t,Math.min(t,i)),kc=class{constructor(t){this.renderer=t,this.scene=new Kn,this.scene.environment=kr(t),this.scene.environmentIntensity=1.05,this.hemi=new $i(16765606,2498096,.85),this.scene.add(this.hemi),this.keyL=new vi(16757872,2),this.keyL.position.set(-.8,1.3,.35),this.scene.add(this.keyL),this.fillL=new vi(9349375,.65),this.fillL.position.set(1,.45,.9),this.scene.add(this.fillL),this.cam=new Ke(52,innerWidth/innerHeight,.01,10),this.root=new ke,this.scene.add(this.root),this.sp={px:new ts(260,30),py:new ts(260,30),pz:new ts(420,40),rx:new ts(300,24),ry:new ts(220,24),rz:new ts(200,20),spr:new ts(90,19)},this.gun=null,this.t=0,this.drawT=1,this.cycT=1,this.pumpT=1,this.flashT=0,this.e=0}setTheme(t){this.scene.environment=kr(this.renderer,t),t==="matrix"?(this.scene.environmentIntensity=1.25,this.hemi.color.setHex(13031644),this.hemi.groundColor.setHex(1318176),this.hemi.intensity=.68,this.keyL.color.setHex(14478320),this.keyL.intensity=2.15,this.fillL.color.setHex(5929604),this.fillL.intensity=.55):(this.scene.environmentIntensity=1.05,this.hemi.color.setHex(16765606),this.hemi.groundColor.setHex(2498096),this.hemi.intensity=.85,this.keyL.color.setHex(16757872),this.keyL.intensity=2,this.fillL.color.setHex(9349375),this.fillL.intensity=.65)}set(t){if(this.gun&&(this.root.remove(this.gun.group),bc(this.gun.group),this.gun=null),this.flash&&(this.root.remove(this.flash,this.light),this.flash.geometry.dispose(),this.flash.material.dispose(),this.flash=null),this.key=t,this.W=t?On[t]:null,!t)return;let e=gp(t);this.gun=e,this.meta=e.meta,this.root.add(e.group),this.rest={};for(let[s,r]of Object.entries(e.parts))this.rest[s]=r.position.clone();let n=-e.meta.muzzleU-.03;this.flash=new Ht(new tn(.035,8,6),new Me({color:16765834})),this.flash.position.set(0,0,n),this.flash.visible=!1,this.light=new Yi(16756832,0,3,1.5),this.light.position.set(0,.02,n),this.root.add(this.flash,this.light),this.drawT=0,this.cycT=1,this.pumpT=1,this.lens=null,this.W.scope&&e.parts.lens&&(this.lens=e.parts.lens.children[0],this.lensGlass=this.lens.material,this.initScope())}initScope(){if(this.rt)return;this.rt=new Qe(512,512),this.scopeCam=new Ke(20,1,.05,140),this.lensMat=new Me({map:this.rt.texture});let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.strokeStyle="#000",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,256),e.lineTo(512,256),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,256),e.lineTo(176,256),e.moveTo(336,256),e.lineTo(512,256),e.moveTo(256,336),e.lineTo(256,512),e.stroke(),e.fillStyle="#000";for(let o=1;o<=4;o++)for(let l of[-1,1])e.beginPath(),e.arc(256+l*o*18,256,2.2,0,7),e.fill(),e.beginPath(),e.arc(256,256+l*o*18,2.2,0,7),e.fill();e.fillStyle="#ff3020",e.beginPath(),e.arc(256,256,2.4,0,7),e.fill();let n=new oi(t);n.colorSpace=qe;let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),a=r.createRadialGradient(128,128,70,128,128,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.72,"rgba(0,0,0,.25)"),a.addColorStop(1,"rgba(0,0,0,1)"),r.fillStyle=a,r.fillRect(0,0,256,256),this.retScene=new Kn,this.retCam=new yi(-1,1,1,-1,0,2),this.ret=new Ht(new Ye(2,2),new Me({map:n,transparent:!0,toneMapped:!1})),this.vig=new Ht(new Ye(2.6,2.6),new Me({map:new oi(s),transparent:!0,toneMapped:!1})),this.ret.position.z=this.vig.position.z=-1,this.vig.position.z=-.9,this.retScene.add(this.ret,this.vig)}fire(t){let e=this.W;if(!e)return;let n=e.vmKick*(1-t*.45);this.sp.pz.v+=.55*n,this.sp.rx.v+=(1.1-t*.75)*n,this.sp.ry.v+=(Math.random()-.5)*.5*n,this.sp.rz.v+=(Math.random()-.5)*.9*n,this.sp.py.v+=.08*n,this.cycT=0,this.gun&&this.gun.parts.pump&&(this.pumpT=-.25),this.flashT=.045,this.flash&&(this.flash.visible=!0,this.flash.rotation.z=Math.random()*6,this.flash.scale.setScalar(.8+Math.random()*.6),this.light.intensity=3)}update(t,e){if(!this.gun)return;let n=this.meta,s=this.sp,r=this.W,a=this.gun.parts;this.t+=t;let o=sd(e.adsK);this.e=o;let l=1-o,c=1-o*.75;s.ry.step(t,tr(e.mdx*.0011,.09)*c),s.rx.step(t,tr(e.mdy*8e-4,.07)*c),s.rz.step(t,(tr(e.mdx*.0014,.12)+(e.crouch?.05:0))*c*l+(e.crouch,0)),s.px.step(t,tr(-e.mdx*12e-5,.012)*c),s.py.step(t,tr(e.mdy*1e-4,.01)*c),s.pz.step(t,0);let u=s.spr.step(t,e.sprinting?1:0),h=(e.moving?e.sprinting?.014:e.crouch?.004:.007:0)*(1-o*.8),m=Math.cos(e.bob)*h*.7,p=-Math.abs(Math.sin(e.bob))*h,d=Math.sin(this.t*1.6)*.0012*(1-o*.7);this.drawT=Math.min(1,this.drawT+t/(r.draw||.45));let x=1-sd(this.drawT),f=e.reloadP,g=f==null?0:Fi(f,.04,.16)-Fi(f,.84,.97),y=e.healing?1:0,_=!n.fore,b=n.hip,E=n.ads,M=this.root;M.position.set(b[0]*l+E[0]*o+m+s.px.x-.045*u-.02*g,b[1]*l+E[1]*o+p+d+s.py.x-.012*u-.2*x+.012*g-.25*y,b[2]*l+E[2]*o+s.pz.x-.015*u+.02*g),M.rotation.set(s.rx.x-(_?.18:.08)*u-.7*x+(_?.3:.1)*g,s.ry.x+(_?.28:.62)*u+(_?0:.045)*l,s.rz.x+(_?.18:.32)*u+(_?.25:.42)*g+(_?0:.05)*l),this.cycT=Math.min(1,this.cycT+t/.07);let v=Math.sin(Math.PI*this.cycT);if(a.slide&&(a.slide.position.z=this.rest.slide.z+(e.empty&&(f==null||f<.86)?.026:v*.028)),a.bolt&&(a.bolt.position.z=this.rest.bolt.z+v*.03),a.pump){this.pumpT=Math.min(1,this.pumpT+t/.42);let P=this.pumpT>0?Math.sin(Math.PI*this.pumpT):0;f!=null&&e.reloadEmpty&&(P=Math.max(P,Fi(f,.8,.86)-Fi(f,.88,.95))),a.pump.position.z=this.rest.pump.z+P*.075,a.lh&&(a.lh.position.z=this.rest.lh.z+P*.075)}if(a.mag||a.lh&&n.magAt){let P=0,A=0;if(f!=null&&(P=Fi(f,.08,.22)-Fi(f,.74,.9),A=Fi(f,.22,.36)-Fi(f,.5,.68)),a.mag&&(a.mag.position.y=this.rest.mag.y-.24*A,a.mag.visible=!(f!=null&&f>.36&&f<.44),a.mag.rotation.x=-.25*A),a.lh&&n.magAt&&!a.pump){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1];a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*P-.24*A,this.rest.lh.z-I*P)}else if(a.lh&&_&&f!=null)a.lh.position.set(this.rest.lh.x,this.rest.lh.y-.22*A,this.rest.lh.z+.03*A);else if(a.lh&&a.pump&&f!=null){let I=n.magAt[0]-n.fore[0],N=n.magAt[1]-n.fore[1],H=Math.max(0,Math.sin(f*Math.PI*10))*Fi(f,.2,.25)*(1-Fi(f,.7,.74));a.lh.position.set(this.rest.lh.x,this.rest.lh.y+N*P-.03*H,this.rest.lh.z-I*P-.02*H)}}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.visible=!1,this.light.intensity=0));let S=52-8*o;Math.abs(this.cam.fov-S)>.01&&(this.cam.fov=S,this.cam.updateProjectionMatrix())}render(t,e,n,s,r=null){if(this.gun){if(this.lens){let a=this.e>.35;if(a){let o=this.scopeCam;o.fov=s/this.W.scope,o.updateProjectionMatrix(),o.position.copy(n.position),o.quaternion.copy(n.quaternion).multiply(new yn().setFromEuler(new Tn(this.root.rotation.x*.6,this.root.rotation.y*.6,0,"YXZ")));let l=(this.root.position.x-this.meta.ads[0])*18,c=(this.root.position.y-this.meta.ads[1])*18;this.vig.position.set(tr(l,.6),tr(c,.6),-.9),t.setRenderTarget(this.rt),t.render(e,o),t.autoClear=!1,t.render(this.retScene,this.retCam),t.autoClear=!0,t.setRenderTarget(r)}this.lens.material=a?this.lensMat:this.lensGlass}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0}}resize(){this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}dispose(){this.set(null),this.rt&&(this.rt.dispose(),this.lensMat.dispose(),this.retScene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}))}};function Oc(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new oi(e);return n.colorSpace=qe,n}var Bc=null;function Dp(){return Bc||(Bc={soft:Oc(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:Oc(128,(i,t)=>{let e=t/2;i.translate(e,e);for(let s=0;s<7;s++){let r=s/7*Math.PI*2+Math.random()*.4,a=e*(.55+Math.random()*.45);i.save(),i.rotate(r);let o=i.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,240,200,1)"),o.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-e*.09),i.lineTo(a,0),i.lineTo(0,e*.09),i.fill(),i.restore()}let n=i.createRadialGradient(0,0,0,0,0,e*.45);n.addColorStop(0,"rgba(255,255,235,1)"),n.addColorStop(.5,"rgba(255,190,90,.8)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,e*.45,0,7),i.fill()}),flame:Oc(128,(i,t)=>{let e=i.createRadialGradient(t*.2,t/2,0,t*.2,t/2,t*.8);e.addColorStop(0,"rgba(255,245,210,1)"),e.addColorStop(.3,"rgba(255,170,70,.85)"),e.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t/2),i.quadraticCurveTo(t*.35,t*.18,t,t/2),i.quadraticCurveTo(t*.35,t*.82,0,t/2),i.fill()}),hole:Oc(64,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,8,6,1)"),n.addColorStop(.18,"rgba(15,10,8,.95)"),n.addColorStop(.3,"rgba(60,45,35,.6)"),n.addColorStop(.55,"rgba(200,180,150,.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,14,10,.7)",i.lineWidth=1;for(let s=0;s<7;s++){let r=Math.random()*7;i.beginPath(),i.moveTo(e+Math.cos(r)*5,e+Math.sin(r)*5),i.lineTo(e+Math.cos(r)*(10+Math.random()*14),e+Math.sin(r)*(10+Math.random()*14)),i.stroke()}})},Bc)}var W_=`attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,X_="uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }",oo=class{constructor(t,e,n){this.max=e,this.i=0;let s=new ze;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.al=new Float32Array(e),this.sz=new Float32Array(e),s.setAttribute("position",new Ee(this.pos,3)),s.setAttribute("tint",new Ee(this.col,3)),s.setAttribute("alpha",new Ee(this.al,1)),s.setAttribute("size",new Ee(this.sz,1)),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.mat=new Rn({vertexShader:W_,fragmentShader:X_,uniforms:{map:{value:Dp().soft},uH:{value:800}},transparent:!0,depthWrite:!1,blending:n?_i:ys}),this.pts=new pa(s,this.mat),this.pts.frustumCulled=!1,t.add(this.pts)}emit(t,e,{life:n=.5,s0:s=.1,s1:r=.2,c:a=[1,1,1],a:o=1,grav:l=0,drag:c=0}={}){let u=this.i;this.i=(this.i+1)%this.max,this.pos.set([t.x,t.y,t.z],u*3),this.vel.set([e.x,e.y,e.z],u*3),this.col.set(a,u*3),this.life[u]=n,this.age[u]=0,this.s0[u]=s,this.s1[u]=r,this.a0[u]=o,this.grav[u]=l,this.drag[u]=c}update(t,e){this.mat.uniforms.uH.value=e;for(let s=0;s<this.max;s++){if(this.age[s]>=this.life[s]){this.al[s]=0,this.sz[s]=0;continue}this.age[s]+=t;let r=Math.min(1,this.age[s]/this.life[s]),a=s*3,o=Math.max(0,1-this.drag[s]*t);this.vel[a]*=o,this.vel[a+1]=this.vel[a+1]*o-this.grav[s]*t,this.vel[a+2]*=o,this.pos[a]+=this.vel[a]*t,this.pos[a+1]+=this.vel[a+1]*t,this.pos[a+2]+=this.vel[a+2]*t,this.pos[a+1]<.01&&(this.pos[a+1]=.01,this.vel[a+1]*=-.3),this.al[s]=this.a0[s]*(1-r)*(1-r),this.sz[s]=this.s0[s]+(this.s1[s]-this.s0[s])*r}let n=this.pts.geometry.attributes;n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}dispose(){this.pts.geometry.dispose(),this.mat.dispose()}},zc=class{constructor(t,e=70){this.scene=t,this.max=e,this.list=[],this.geo=new Ye(1,1),this.mat=new Me({map:Dp().hole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})}add(t,e,n=.07){let s=new Ht(this.geo,this.mat);s.position.copy(t).addScaledVector(e,.004),s.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),this.scene.add(s),this.list.push(s),this.list.length>this.max&&this.scene.remove(this.list.shift())}dispose(){this.geo.dispose(),this.mat.dispose()}},rd={"9mm":[.0049,.019],556:[.0048,.045],762:[.006,.051],"12g":[.0105,.068]},Hc=class{constructor(t,e,n){this.scene=t,this.map=e,this.onBounce=n,this.list=[],this.brass=new pn({color:13145662,metalness:1,roughness:.3}),this.hull=new pn({color:9182488,roughness:.45}),this.geo={};for(let[s,[r,a]]of Object.entries(rd)){let o=new kn(r,r,a,8);o.rotateZ(Math.PI/2),this.geo[s]=o}}spawn(t,e,n){let s=new Ht(this.geo[t]||this.geo["9mm"],t==="12g"?this.hull:this.brass);if(s.position.copy(e),s.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(s),this.list.push({m:s,v:n.clone(),spin:new D((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30),cal:t,bounces:0,rest:!1,r:rd[t]?rd[t][0]:.005}),this.list.length>40){let r=this.list.shift();this.scene.remove(r.m)}}update(t){for(let e of this.list){if(e.rest)continue;let n=e.m,s=n.position;e.v.y-=9.8*t;let r=s.x+e.v.x*t,a=s.z+e.v.z*t;ii(this.map.at(Math.floor(r/2),Math.floor(s.z/2)))&&s.y<1.2?e.v.x*=-.4:s.x=r,ii(this.map.at(Math.floor(s.x/2),Math.floor(a/2)))&&s.y<1.2?e.v.z*=-.4:s.z=a,s.y+=e.v.y*t,n.rotation.x+=e.spin.x*t,n.rotation.y+=e.spin.y*t,n.rotation.z+=e.spin.z*t,s.y<e.r&&(s.y=e.r,Math.abs(e.v.y)>.6&&e.bounces<3&&(this.onBounce(e.cal,s),e.bounces++),e.v.y*=-.35,e.v.x*=.55,e.v.z*=.55,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<.25&&Math.hypot(e.v.x,e.v.z)<.15&&(e.rest=!0,n.rotation.x=0,n.rotation.z=0))}}dispose(){for(let t of Object.values(this.geo))t.dispose();this.brass.dispose(),this.hull.dispose()}};function lo(i,t,e,n,s){t.x+=e,t.z+=n;for(let r=0;r<2;r++){let a=Math.floor((t.x-s)/2),o=Math.floor((t.x+s)/2),l=Math.floor((t.z-s)/2),c=Math.floor((t.z+s)/2),u=[],h=new Set;for(let m=l;m<=c;m++)for(let p=a;p<=o;p++){let d=i.at(p,m);if(d===1||!i.colGrid&&ii(d)){let x=p*2,f=m*2;u.push([x,f,x+2,f+2])}if(i.colGrid&&p>=0&&m>=0&&p<46&&m<46){let x=i.colGrid[m*46+p];if(x)for(let f of x)h.has(f)||(h.add(f),u.push([f.x0,f.z0,f.x1,f.z1]))}}for(let[m,p,d,x]of u)(t.x>=m&&t.x<=d||t.z>=p&&t.z<=x)&&Np(t,s,m,p,d,x);for(let[m,p,d,x]of u)t.x>=m&&t.x<=d||t.z>=p&&t.z<=x||Np(t,s,m,p,d,x)}}function Np(i,t,e,n,s,r){let a=Math.max(e,Math.min(i.x,s)),o=Math.max(n,Math.min(i.z,r)),l=i.x-a,c=i.z-o,u=l*l+c*c;if(!(u>=t*t))if(u>1e-8){let h=Math.sqrt(u),m=(t-h)/h;i.x+=l*m,i.z+=c*m}else{let h=i.x-e,m=s-i.x,p=i.z-n,d=r-i.z,x=Math.min(h,m,p,d);x===h?i.x=e-t:x===m?i.x=s+t:x===p?i.z=n-t:i.z=r+t}}function ad(i,t,e,n,s,r,a,o,l,c,u,h){let m=-1/0,p=1/0;for(let[d,x,f,g]of[[i,n,a,c],[t,s,o,u],[e,r,l,h]]){if(Math.abs(x)<1e-9){if(d<f||d>g)return-1;continue}let y=(f-d)/x,_=(g-d)/x;if(y>_&&([y,_]=[_,y]),m=Math.max(m,y),p=Math.min(p,_),m>p)return-1}return p<0?-1:Math.max(0,m)}var xe=D,Op=new xe,q_=new xe,Bp=new xe,$_=new xe,Up=new yn,ld=new Qt,Fp={guard:{camo:!1,cloth:2897484,pants:2040880,gear:1579551,skin:12094058,helmet:!1,vest:!0,lightVest:!0,iff:16738864},merc:{camo:!0,cloth:6052682,pants:4539962,gear:3684916,skin:11041370,helmet:!0,vest:!0,iff:16730666},elite:{camo:!0,cloth:2895670,pants:2171689,gear:1579550,accent:10231830,skin:10121304,helmet:!0,vest:!0,iff:16724512}},Y_=[["root",null,[0,0,0]],["pelvis","root",[0,.98,0]],["spine","pelvis",[0,.1,0]],["chest","spine",[0,.2,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.07,0]],["shL","chest",[.19,.14,0]],["elL","shL",[0,-.29,0]],["haL","elL",[0,-.26,0]],["shR","chest",[-.19,.14,0]],["elR","shR",[0,-.29,0]],["haR","elR",[0,-.26,0]],["hipL","pelvis",[.1,-.06,0]],["knL","hipL",[0,-.44,0]],["ftL","knL",[0,-.43,0]],["hipR","pelvis",[-.1,-.06,0]],["knR","hipR",[0,-.44,0]],["ftR","knR",[0,-.43,0]],["gun","root",[0,1.3,.3]]],Z_=.29,J_=.26,K_=.44,Q_=.43,Gc=null;function j_(){if(Gc)return Gc;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#8b9196",t.fillRect(0,0,256,256);for(let n=0;n<75;n++){t.fillStyle=["#484f56","#b8bec2","#343a40","#6d757a","#262b30"][n%5],t.beginPath();let s=Math.random()*256,r=Math.random()*256,a=10+Math.random()*24;for(let o=0;o<9;o++){let l=o/9*6.283,c=a*(.5+Math.random()*.6);t.lineTo(s+Math.cos(l)*c*1.35,r+Math.sin(l)*c)}t.fill()}let e=qn(128,{blur:0,mix:.9,fn:(n,s)=>{let r=s%64<38?.85:.25,a=n%32<4?-.25:0;return Math.max(0,Math.min(1,r+a))}});return Gc={camo:In(i,3,!0),weave:Bn(qn(128,{blur:0}),128,2.2,14),molle:Bn(e,128,2.4,10)},Gc}function kp(i,t,e,n,s,r){let a=$_.subVectors(t,i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+.001,a.length()));a.normalize();let l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),u=Bp.copy(s).addScaledVector(a,-s.dot(a)).normalize();return r.copy(i).addScaledVector(a,l).addScaledVector(u,c)}function es(i,t,e){let n=Op.copy(t).normalize(),s=q_.crossVectors(n,e).normalize();s.lengthSq()<1e-6&&s.set(1,0,0);let r=Bp.crossVectors(s,n);ld.makeBasis(s,n,r),Up.setFromRotationMatrix(ld),i.parent.getWorldQuaternion(i.quaternion).invert().multiply(Up),i.updateMatrixWorld(!0)}var Vc=(i,t=new xe)=>i.getWorldPosition(t),Wc=class{constructor(t,e,n="solstice"){let s=Fp[t]||Fp.guard,r=n==="matrix"?{...s,camo:!0,cloth:t==="elite"?1579806:2237995,pants:1382427,gear:1184791,helmet:!0,vest:!0,lightVest:t==="guard",iff:16720408}:s,a=j_();this.root=new ke,this.b={};let o=[];for(let[p,d,x]of Y_){let f=new Sr;f.name=p,f.position.set(...x),this.b[p]=f,o.push(f),(d?this.b[d]:this.root).add(f)}this.root.updateMatrixWorld(!0);let l={camo:[],cloth:[],vest:[],hard:[],emissive:[]},c=(p,d,x,f=.02)=>new ws(p,d,x,2,Math.min(f,p/2.01,d/2.01,x/2.01)),u=(p,d)=>new ks(p,d,3,10),h=(p,d,x,f,g=0,y=0,_=0,b=0,E=0,M=0,v=1,S=1,P=1,A=0)=>{let I=d.index?d.toNonIndexed():d;d!==I&&d.dispose(),I.applyMatrix4(ld.compose(new xe(g,y,_),new yn().setFromEuler(new Tn(b,E,M)),new xe(v,S,P)));let N=o.indexOf(this.b[p]),H=o.indexOf(this.b[p].parent),L=I.attributes.position.count,V=new Uint16Array(L*4),W=new Float32Array(L*4),R=new Float32Array(L*3),G=new kt(f);x==="emissive"&&G.multiplyScalar(2.4);for(let O=0;O<L;O++){let q=I.attributes.position.getY(O),K=A&&q>-A?.5*(1+q/A)*.5:0;V[O*4]=N,V[O*4+1]=H<0?N:H,W[O*4]=1-K,W[O*4+1]=K,R.set([G.r,G.g,G.b],O*3)}I.applyMatrix4(this.b[p].matrixWorld),I.setAttribute("skinIndex",new Ee(V,4)),I.setAttribute("skinWeight",new Ee(W,4)),I.setAttribute("color",new Ee(R,3)),I.attributes.uv||I.setAttribute("uv",new Ee(new Float32Array(L*2),2));for(let O of Object.keys(I.attributes))["position","normal","uv","color","skinIndex","skinWeight"].includes(O)||I.deleteAttribute(O);l[x==="camo"&&!r.camo?"cloth":x].push(I)};h("pelvis",c(.32,.21,.21,.06),"camo",r.pants,0,-.02,0),h("pelvis",c(.35,.052,.235,.02),"cloth",r.gear,0,.07,0);for(let p of[-.16,.16])h("pelvis",c(.055,.11,.095,.02),"cloth",r.gear,p,0,.02);for(let p of[1,-1]){let d=p>0?"hipL":"hipR",x=p>0?"knL":"knR",f=p>0?"ftL":"ftR";h(d,u(.092,.34),"camo",r.pants,0,-.21,0,0,0,0,1,1,1.05,.1),h(d,c(.055,.14,.125,.018),"cloth",r.gear,p*.078,-.22,0),p<0&&h(d,c(.045,.11,.08,.015),"hard",1447707,-.095,-.21,.015),h(x,u(.072,.32),"camo",r.pants,0,-.2,-.008,0,0,0,1,1,1.1,.1),h(x,c(.115,.13,.045,.02),"hard",r.gear,0,-.03,.072),h(f,c(.108,.095,.27,.032),"hard",1578259,0,-.03,.05),h(f,c(.112,.025,.276,.01),"hard",920844,0,-.07,.05),h(f,u(.068,.1),"cloth",2235416,0,.05,0)}if(h("spine",c(.29,.24,.195,.07),"camo",r.cloth,0,.1,0),h("chest",c(.38,.29,.225,.08),"camo",r.cloth,0,.06,0),r.vest){let p=r.lightVest?.34:.36,d=r.lightVest?.31:.34;h("chest",c(p,d,.072,.025),"vest",r.gear,0,.045,.128),h("chest",c(p,d,.068,.025),"vest",r.gear,0,.045,-.128);for(let x of[1,-1])h("chest",c(.058,.22,.23,.02),"vest",r.gear,x*.185,0,0),h("chest",c(.072,.032,.27,.012),"cloth",r.gear,x*.12,.21,0);if(!r.lightVest){for(let x=0;x<3;x++)h("chest",c(.082,.125,.052,.015),"vest",r.gear,-.095+x*.095,-.06,.178);h("chest",c(.24,.24,.06,.02),"vest",r.gear,0,.03,-.17)}h("chest",c(.068,.088,.048,.012),"cloth",r.gear,.12,.11,.175),h("chest",od(.004,.34),"hard",1118481,.145,.32,-.155,-.18,0,-.06),h("chest",c(.14,.016,.014,.005),"emissive",r.iff,0,.155,-.168),h("chest",c(.055,.012,.012,.004),"emissive",r.iff,.11,.165,.168),r.accent&&h("chest",c(.095,.042,.01,.005),"cloth",r.accent,-.1,.125,.168)}if(r.helmet||h("chest",c(.075,.045,.018,.008),"hard",13148746,.1,.12,.168),h("neck",u(.058,.07),"cloth",r.helmet?1710618:r.skin,0,.03,0),r.helmet)h("head",c(.12,.08,.05,.025),"cloth",2105636,0,.04,.08);else{h("head",c(.03,.05,.04,.012),"cloth",r.skin,0,.09,.115,-.2);for(let p of[1,-1])h("head",new tn(.028,8,6),"cloth",r.skin,p*.1,.1,0,0,0,0,.45,1,.8);h("head",c(.11,.05,.06,.02),"cloth",r.skin,0,.025,.07),h("head",c(.12,.02,.02,.008),"cloth",3811872,0,.14,.11)}if(h("head",new tn(.105,14,10),"cloth",r.helmet?1645084:r.skin,0,.1,.01,0,0,0,.95,1.15,1.05),r.helmet){h("head",new tn(.132,16,10,0,Math.PI*2,0,Math.PI*.56),"hard",r.gear,0,.122,-.005,0,0,0,1,.96,1.08),h("head",c(.052,.036,.024,.008),"hard",1118481,0,.205,.126);for(let p of[1,-1])h("head",od(.044,.036),"hard",1447706,p*.112,.09,0,0,0,Math.PI/2),h("head",c(.018,.022,.175,.006),"hard",1250327,p*.124,.15,-.005),h("head",c(.014,.016,.046,.004),"emissive",r.iff,p*.132,.155,-.04);h("head",c(.085,.016,.016,.005),"emissive",r.iff,0,.175,-.142),h("head",c(.17,.052,.04,.02),"hard",658446,0,.115,.1);for(let p of[1,-1])h("head",c(.032,.014,.014,.004),"emissive",r.iff,p*.036,.118,.122)}else h("head",od(.115,.07,18),"cloth",r.gear,0,.19,0),h("head",c(.16,.012,.1,.005),"cloth",r.gear,0,.165,.1),h("head",c(.13,.03,.03,.01),"hard",723723,0,.115,.1);for(let p of[1,-1]){let d=p>0?"shL":"shR",x=p>0?"elL":"elR",f=p>0?"haL":"haR";h(d,u(.068,.22),"camo",r.cloth,0,-.14,0,0,0,0,1,1,1,.08),h(d,c(.125,.075,.125,.038),"camo",r.cloth,0,-.01,0),h(x,u(.056,.2),"camo",r.cloth,0,-.12,0,0,0,0,1,1,1,.08),h(x,u(.048,.04),"cloth",1710618,0,-.23,0),h(f,c(.052,.105,.085,.022),"cloth",1710618,0,-.055,.01)}let m=pp(e);this.meta=m.meta;{let p=m.geo.clone(),d=p.attributes.position.count,x=o.indexOf(this.b.gun);p.applyMatrix4(this.b.gun.matrixWorld);let f=new Uint16Array(d*4),g=new Float32Array(d*4);for(let y=0;y<d;y++)f[y*4]=x,g[y*4]=1;p.setAttribute("skinIndex",new Ee(f,4)),p.setAttribute("skinWeight",new Ee(g,4)),l.hard.push(p)}this.skel=new fa(o),this.mats={camo:new pn({map:a.camo,vertexColors:!0,roughness:.9,normalMap:a.weave,normalScale:new ut(.6,.6)}),cloth:new pn({vertexColors:!0,roughness:.85,normalMap:a.weave,normalScale:new ut(.5,.5)}),vest:new pn({vertexColors:!0,roughness:.78,normalMap:a.molle,normalScale:new ut(1.1,1.1)}),hard:new pn({vertexColors:!0,roughness:.36,metalness:.45}),emissive:new Me({vertexColors:!0,toneMapped:!1})};for(let p of["camo","cloth","vest","hard","emissive"]){if(!l[p].length)continue;let d=Ss(l[p]);if(l[p].forEach(f=>f.dispose()),p==="camo"||p==="vest"){let f=d.attributes.position,g=d.attributes.normal,y=d.attributes.uv;for(let _=0;_<f.count;_++){let b=Math.abs(g.getX(_))>Math.abs(g.getZ(_));y.setXY(_,b?f.getZ(_):f.getX(_),f.getY(_))}}let x=new da(d,this.mats[p]);x.frustumCulled=!1,this.root.add(x),x.bind(this.skel)}this.flash=new Ht(new tn(.07,6,4),new Me({color:new kt(3,2.2,1.2)})),this.flash.position.set(0,(this.meta.sightH||.03)*.4,this.meta.muzzleU+.04),this.flash.visible=!1,this.b.gun.add(this.flash),this.feet=null,this.ck=0,this.aimK=0,this.t=Math.random()*10,this.dead=!1,this.rag=null,this.spr={px:0,pv:0,rx:0,rv:0,hx:0,hv:0},this.pistol=!this.meta.fore}hit(t,e,n){let s=this.spr,r=n?1.4:1;s.pv+=e*5*r,s.rv+=-t*4*r,n&&(s.hv+=9),this.hitT=.12}update(t,e){if(this.rag)return this.ragdoll(t);let n=this.b,s=this.root,r=this.spr;this.t+=t,this.ck+=((e.crouch?1:0)-this.ck)*Math.min(1,t*5),this.aimK+=((e.aim?1:0)-this.aimK)*Math.min(1,t*(e.aim?7:3));for(let[M,v]of[["px","pv"],["rx","rv"],["hx","hv"]])r[v]+=(-r[M]*220-r[v]*18)*t,r[M]+=r[v]*t;this.hitT>0?(this.hitT-=t,this.mats.camo.emissive.setHex(3803136),this.mats.cloth.emissive.setHex(3803136)):(this.mats.camo.emissive.setHex(0),this.mats.cloth.emissive.setHex(0));let a=Math.hypot(e.vx,e.vz),o=new xe(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=this.ck,c=Math.sin(this.t*1.7)*.006,u=this.feet?Math.max(this.feet[0].s,this.feet[1].s):0;n.pelvis.position.y=.98-.3*l-Math.sin(Math.PI*u)*.03*Math.min(1,a/2),n.pelvis.rotation.set(.1*l,0,0),n.spine.rotation.set(Math.min(.25,a*.05)+.15*l+r.px*.6,0,r.rx*.6),n.chest.rotation.set(-e.pitch*.35*this.aimK+r.px*.5+c,0,r.rx*.5),n.neck.rotation.set(-e.pitch*.25*this.aimK,0,0),n.head.rotation.set(-e.pitch*.25*this.aimK-r.hx*.35+(1-this.aimK)*.12,Math.sin(this.t*.4)*.25*(1-this.aimK),0);let h=this.aimK,m=e.reloadP==null?0:Math.sin(Math.PI*Math.min(1,e.reloadP*1.15)),p=1.43-.3*l;if(this.pistol)n.gun.position.set(-.05*h-.12*(1-h),p-.02-.32*(1-h),.48*h+.22*(1-h)),n.gun.rotation.set(-e.pitch*h+1*(1-h)+.4*m+r.px*.5,.05*h,0);else{let M=-e.pitch*h+.6*(1-h)+.25*m+r.px*.4;n.gun.rotation.set(M,.06*h+.55*(1-h),-.5*m);let v=new xe(-.15,p+.01,.1),S=new xe(.01,.065,.27).applyEuler(n.gun.rotation);n.gun.position.copy(v).add(S).add(new xe(.05*(1-h),-.08*(1-h),-.05*(1-h)))}s.updateMatrixWorld(!0);let d=this.meta,x=new xe(0,1,0),f=n.gun.localToWorld(new xe(0,d.grip[1]+.03,d.grip[0]-.05)),g=this.pistol?n.gun.localToWorld(new xe(.03,d.grip[1]-.01,d.grip[0]-.02)):n.gun.localToWorld(new xe(0,d.fore[1]-.05,d.fore[0]-.02));if(e.reloadP!=null&&!this.pistol){let M=e.reloadP,v=n.gun.localToWorld(new xe(0,(d.magAt||d.fore)[1]-.06,(d.magAt||d.fore)[0])),S=s.localToWorld(new xe(0,p-.25,.25)),P=Math.min(1,M/.25),A=Math.min(1,Math.max(0,(M-.3)/.2)),I=Math.min(1,Math.max(0,(M-.55)/.2)),N=Math.min(1,Math.max(0,(M-.82)/.15));g=g.clone().lerp(v,P).lerp(S,A).lerp(v,I).lerp(g,N)}for(let[M,v,S,P,A]of[["shR","elR","haR",f,-1],["shL","elL","haL",g,1]]){let I=Vc(n[M]),N=new xe(A*.7,-1,-.3).applyQuaternion(s.quaternion),H=kp(I,P,Z_,J_,N,new xe);es(n[M],I.clone().sub(H),N),es(n[v],H.clone().sub(P),N),es(n[S],x.clone().lerp(H.clone().sub(P).normalize(),.7),o)}let y=M=>s.localToWorld(new xe(M*.12,.08,.03+.12*l*M*M-(M>0?.12*l:-.05*l)));this.feet||(this.feet=[1,-1].map(M=>({side:M,p:y(M),from:new xe,to:new xe,s:0,step:!1})));let _=new xe(e.vx,0,e.vz),b=a>.2?.2+a*.06:.09,E=Math.max(.17,.34-a*.045);for(let M of this.feet){let v=this.feet[M.side>0?1:0],S=y(M.side);M.p.distanceTo(S)>1.5&&(M.p.copy(S),M.step=!1,M.s=0),M.step?(M.s=Math.min(1,M.s+t/E),M.to.copy(S).addScaledVector(_,E*(1.5-M.s)),M.p.lerpVectors(M.from,M.to,M.s*M.s*(3-2*M.s)),M.p.y=.08+Math.sin(Math.PI*M.s)*(.08+a*.025),M.s>=1&&(M.step=!1,M.s=0)):!v.step&&M.p.distanceTo(S)>b&&(M.step=!0,M.s=0,M.from.copy(M.p),M.to.copy(S).addScaledVector(_,E*.6),M.to.y=.08)}for(let[M,v,S,P]of[["hipL","knL","ftL",this.feet[0]],["hipR","knR","ftR",this.feet[1]]]){let A=Vc(n[M]),I=o.clone().addScaledVector(new xe(Math.cos(e.yaw),0,-Math.sin(e.yaw)),P.side*.15),N=kp(A,P.p,K_,Q_,I,new xe);es(n[M],A.clone().sub(N),o),es(n[v],N.clone().sub(P.p),o),es(n[S],x,o)}}die(t,e,n){let s=this.b,r=["pelvis","neck","head","shL","elL","haL","shR","elR","haR","hipL","knL","ftL","hipR","knR","ftR"];this.root.updateMatrixWorld(!0);let a=r.map(h=>Vc(s[h]));a[2].y+=.16,a[5].add(new xe(0,-.08,0)),a[8].add(new xe(0,-.08,0));let o=a.map((h,m)=>new xe(t,0,e).multiplyScalar(m<9?2.6:.8).add(new xe((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6))),l=a.map((h,m)=>h.clone().addScaledVector(o[m],-1/60)),c=[[0,1],[1,2],[1,3],[3,4],[4,5],[1,6],[6,7],[7,8],[0,9],[9,10],[10,11],[0,12],[12,13],[13,14],[3,6],[9,12],[0,3],[0,6],[3,9],[6,12],[9,1],[12,1],[2,3],[2,6]];this.rag={p:a,prev:l,c:c.map(([h,m])=>[h,m,a[h].distanceTo(a[m])]),t:0,map:n};let u=Vc(s.gun);this.gunDrop={y:u.y,v:0},this.flash.visible=!1}ragdoll(t){let e=this.rag,n=this.b;if(e.t>4)return;e.t+=t;let s=Math.max(1,Math.round(t*120)),r=t/s,a=e.map;for(let f=0;f<s;f++){e.p.forEach((g,y)=>{let _=e.prev[y],b=(g.x-_.x)*.99,E=(g.y-_.y)*.99,M=(g.z-_.z)*.99;_.copy(g),g.x+=b,g.y+=E-9.8*r*r,g.z+=M;let v=y===2?.12:.07;if(g.y<v){g.y=v;let S=.6;g.x=_.x+(g.x-_.x)*S,g.z=_.z+(g.z-_.z)*S}ii(a.at(Math.floor(g.x/2),Math.floor(_.z/2)))&&g.y<1.2&&(g.x=_.x),ii(a.at(Math.floor(g.x/2),Math.floor(g.z/2)))&&g.y<1.2&&(g.z=_.z)});for(let g=0;g<4;g++)for(let[y,_,b]of e.c){let E=e.p[y],M=e.p[_],v=Op.subVectors(M,E),S=v.length()||1e-4,P=(S-b)/S*.5;E.addScaledVector(v,P),M.addScaledVector(v,-P)}}let o=e.p,l=this.root;l.updateMatrixWorld(!0);let c=new xe().subVectors(o[3],o[6]),u=new xe().subVectors(o[1],o[0]),h=new xe().crossVectors(c,u).normalize();n.pelvis.position.copy(l.worldToLocal(o[0].clone()));let m=new xe().subVectors(o[9],o[12]),p=new xe().crossVectors(m,u).normalize();es(n.pelvis,u,p),n.spine.quaternion.identity(),n.chest.quaternion.identity(),n.spine.updateMatrixWorld(!0),es(n.neck,new xe().subVectors(o[2],o[1]),h),n.head.quaternion.identity(),n.head.updateMatrixWorld(!0);for(let[f,g,y]of[["shL",3,4],["elL",4,5],["shR",6,7],["elR",7,8],["hipL",9,10],["knL",10,11],["hipR",12,13],["knR",13,14]])es(n[f],new xe().subVectors(o[g],o[y]),h);let d=this.gunDrop,x=Math.min(1,t*6);d.y>.04&&(d.v+=9.8*t,d.y=Math.max(.04,d.y-d.v*t),n.gun.position.y=d.y),n.gun.rotation.x+=(0-n.gun.rotation.x)*x,n.gun.rotation.z+=(Math.PI/2-n.gun.rotation.z)*x}},od=(i,t,e=10)=>new kn(i,i,t,e);var zp=.36,tb=0,Xc=class{constructor(t,e,n,s,r="solstice"){this.id=++tb,this.raid=t,this.type=e,this.T=J0[e],this.x=n,this.z=s,this.yaw=Math.random()*Math.PI*2,this.hp=this.T.hp,this.maxHp=this.T.hp,this.W=On[this.T.weapon],this.mag=this.W.mag,this.armor=this.T.armor?cn(this.T.armor):null,this.state="patrol",this.path=null,this.wait=Math.random()*3,this.aware=0,this.react=0,this.fireT=0,this.burst=0,this.reloadT=0,this.lastSeen=null,this.searchT=0,this.strafe=0,this.strafeT=0,this.walk=0,this.dead=!1,this.hitFlash=0,this.stagger=0,this.m=new Wc(e,this.T.weapon,r),this.crouch=!1,this.px=n,this.pz=s,this.hitDir=[0,0],this.home={x:n,z:s},this.homeRoom=Ka(t.map,n,s),this.m.root.position.set(n,0,s),this.m.root.rotation.y=this.yaw,t.scene.add(this.m.root)}get eyeY(){return 1.68}hearNoise(t,e,n,s=!1){if(this.dead||this.state==="engage"||s&&Math.hypot(t-this.home.x,e-this.home.z)>24)return;let r=s?t+(Math.random()-.5)*3.6:t,a=s?e+(Math.random()-.5)*3.6:e;this.state="investigate",this.lastSeen={x:r,z:a},this.path=null,this.aware=Math.max(this.aware,s?.25:n?.5:.3)}damage(t,e,n,s){if(this.dead)return{killed:!1,dmg:0};let r=t*(e?2.2:1);if(this.armor&&!e&&this.armor.dur>0){let h=qt[this.armor.key].armor,m=r*h.cut;r-=m,this.armor.dur=Math.max(0,this.armor.dur-m*.35)}this.hp-=r,this.hitFlash=.12;let a=this.x-n,o=this.z-s,l=Math.hypot(a,o)||1,c=Math.cos(this.yaw),u=Math.sin(this.yaw);return this.hitDir=[a/l,o/l],this.m.hit((a*c-o*u)/l,(a*u+o*c)/l,e),this.state="engage",this.aware=1,this.react=Math.min(this.react,.25),this.lastSeen={x:n,z:s},this.hp<=0?(this.die(),{killed:!0,dmg:r}):{killed:!1,dmg:r}}die(){this.dead=!0,this.m.die(this.hitDir[0],this.hitDir[1],this.raid.map);let t=Di(6,5),e=cn(this.T.weapon);e.mag=this.mag,Ie(t,e),this.armor&&Ie(t,this.armor);for(let n of rp(this.T.loot,1+Math.floor(Math.random()*3)))Ie(t,n);this.raid.addBody(this,t)}canSee(t){let e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n);if(s>34)return 0;let r=Math.atan2(e,n);if(Math.abs((r-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>1.15&&s>4||!Ja(this.raid.map,this.x,this.z,t.x,t.z))return 0;let o=s<6?3:s<15?1.4:s<28?.75:.4;return t.crouch&&(o*=.6),t.sprinting&&(o*=1.3),o}goTo(t,e){let n=cp(this.raid.map,Math.floor(this.x/2),Math.floor(this.z/2),Math.floor(t/2),Math.floor(e/2));this.path=n&&n.length?n:null}followPath(t,e){if(!this.path||!this.path.length)return!0;let[n,s]=this.path[0],r=n-this.x,a=s-this.z,o=Math.hypot(r,a);if(o<.35)return this.path.shift(),!this.path.length;let l=Math.min(o,e*t),c=this.x,u=this.z;if(lo(this.raid.map,this,r/o*l,a/o*l,zp),this.turnTo(Math.atan2(r,a),t*6),this.walk+=Math.hypot(this.x-c,this.z-u)*3.2,Math.hypot(this.x-c,this.z-u)<l*.2){if(this.stuck=(this.stuck||0)+t,this.stuck>.8)return this.path=null,this.stuck=0,!0}else this.stuck=0;return!1}turnTo(t,e){let n=(t-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=n*Math.min(1,e)}update(t){if(this.dead){this.m.update(t,null);return}let e=this.raid,n=e.player,s=n.dead?0:this.canSee(n);s?this.aware=Math.min(1.2,this.aware+s*t*(this.state==="engage"?3:1)):this.aware=Math.max(0,this.aware-t*.12),s&&this.aware>=1?(this.state!=="engage"&&(this.react=this.T.react*(.8+Math.random()*.5),e.alert(this)),this.state="engage",this.lastSeen={x:n.x,z:n.z},this.searchT=0):this.state==="engage"&&!s?(this.state="chase",this.path=null):s&&this.aware>.35&&this.state==="patrol"&&(this.state="investigate",this.lastSeen={x:n.x,z:n.z},this.path=null);let r=!1;switch(this.state){case"patrol":{if(this.wait>0){this.wait-=t;break}if(!this.path){let m=e.map.rooms,p=m.filter(x=>Math.hypot((x.x+x.w/2)*2-this.home.x,(x.y+x.h/2)*2-this.home.z)<22),d=this.homeRoom&&(Math.random()<.75||!p.length)?this.homeRoom:p.length?p[Math.floor(Math.random()*p.length)]:m[0];d&&this.goTo((d.x+1+Math.random()*Math.max(1,d.w-2))*2,(d.y+1+Math.random()*Math.max(1,d.h-2))*2),this.path||(this.wait=1)}this.followPath(t,1.5)&&(this.path=null,this.wait=2+Math.random()*4),r=!0;break}case"investigate":case"chase":{!this.path&&this.lastSeen&&this.goTo(this.lastSeen.x,this.lastSeen.z);let m=this.followPath(t,this.state==="chase"?3.4:2.2);r=!0,m&&(this.searchT+=t,this.yaw+=t*1.6,this.searchT>5&&(this.state="patrol",this.path=null,this.searchT=0,this.lastSeen=null));break}case"engage":{let m=n.x-this.x,p=n.z-this.z,d=Math.hypot(m,p);this.turnTo(Math.atan2(m,p),t*10),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.8+Math.random()*1.6,this.strafe=Math.random()<.35?0:Math.random()<.5?-1:1);let x=this.W.range*.5,f=0,g=0;if(d>x?(f+=m/d,g+=p/d):d<4&&(f-=m/d,g-=p/d),f+=-p/d*this.strafe*.8,g+=m/d*this.strafe*.8,f||g){let y=this.x,_=this.z;lo(e.map,this,f*1.9*t,g*1.9*t,zp),this.walk+=Math.hypot(this.x-y,this.z-_)*3.2,r=!0}this.shoot(t,d);break}}this.stagger>0&&(this.stagger-=t,this.react=Math.max(this.react,Xa.pause)),this.state==="engage"?(this.crouchT=(this.crouchT||0)-t,this.crouchT<=0&&(this.crouchT=2+Math.random()*3,this.crouch=!r&&Math.hypot(n.x-this.x,n.z-this.z)>12&&Math.random()<.5)):this.crouch=!1,r&&(this.crouch=!1);let a=t>0?(this.x-this.px)/t:0,o=t>0?(this.z-this.pz)/t:0;this.px=this.x,this.pz=this.z,this.m.root.position.set(this.x,0,this.z),this.m.root.rotation.y=this.yaw;let l=Math.hypot(this.x-n.x,this.z-n.z),c=-Math.sin(n.yaw),u=-Math.cos(n.yaw),h=l<44&&(l<5||(this.x-n.x)*c+(this.z-n.z)*u>-2.5);if(this.m.root.visible=h,h){let m=this.state==="engage"?Math.atan2(n.eye-.2-(1.45-.3*this.m.ck),l):0;this.m.update(t,{vx:a,vz:o,yaw:this.yaw,aim:this.state==="engage"||this.state==="chase",crouch:this.crouch,pitch:m,reloadP:this.reloadT>0?1-this.reloadT/(this.W.reload*1.2):null})}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.m.flash.visible=!1)),r&&Math.floor(this.walk/Math.PI)!==this.lastStep&&(this.lastStep=Math.floor(this.walk/Math.PI),e.enemyStep(this))}shoot(t,e){let n=this.raid.player,s=Z0,r=this.raid.elapsed;if(r-(this.aimSeen||-9)>.5&&(this.aimT=0),this.aimSeen=r,this.aimT=(this.aimT||0)+t,this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=this.W.mag);return}if(this.react>0){this.react-=t;return}if(this.fireT-=t,this.fireT>0||e>this.W.range*1.4)return;if(this.mag<=0){this.reloadT=this.W.reload*1.2;return}let a=60/this.W.rpm;this.burst<=0&&(this.burst=this.W.auto?3+Math.floor(Math.random()*4):1,this.burstI=0),this.burst--,this.mag--,this.fireT=this.burst>0?a*1.15:a+.35+Math.random()*.5,this.m.flash.visible=!0,this.flashT=.05;let o=e<s.near?s.nearBonus:Math.max(s.minFar,Math.pow(Math.max(0,1-e/this.W.range),s.falloff)),l=s.start+(1-s.start)*Math.min(1,this.aimT/s.settle),c=this.T.acc*o*l*Math.pow(s.burstDecay,this.burstI++||0);n.sprinting?c*=s.sprint:n.moving&&(c*=s.moving),n.crouch&&(c*=s.crouch);let u=Math.random()<Math.min(s.cap,c);this.raid.enemyFire(this,u,e)}};var We=null,As=null,ns=null,qc=null,cd=null,Vp=.6;function eb(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++)o=o*.6+(Math.random()*2-1)*.4,a[l]=o*Math.pow(1-l/n,e);for(let l=0;l<6;l++){let c=Math.floor(i.sampleRate*(.008+Math.random()*.05));a[c]+=(Math.random()-.5)*.9}}return s}function Hn(){if(We)return We;try{We=new(window.AudioContext||window.webkitAudioContext)}catch{return null}let i=We.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.002,i.release.value=.18,ns=We.createBiquadFilter(),ns.type="lowpass",ns.frequency.value=2e4,ns.Q.value=.5,As=We.createGain(),As.gain.value=Vp,As.connect(ns),ns.connect(i),i.connect(We.destination);let t=We.createConvolver();t.buffer=eb(We,1.7,3.2),qc=We.createGain(),qc.gain.value=.32,qc.connect(t),t.connect(As),cd=We.createBuffer(1,We.sampleRate*1.2,We.sampleRate);let e=cd.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return We}function hd(){let i=Hn();i&&i.state==="suspended"&&i.resume()}function ud(i){Vp=i,As&&(As.gain.value=i)}function $n(i,{gain:t=1,pan:e=0,lp:n=2e4,send:s=0}){let r=We.createGain();r.gain.value=t;let a=We.createBiquadFilter();a.type="lowpass",a.frequency.value=n,r.connect(a);let o=We.createStereoPanner?We.createStereoPanner():null;if(o?(o.pan.value=Math.max(-1,Math.min(1,e)),a.connect(o),o.connect(As)):a.connect(As),s>0){let l=We.createGain();l.gain.value=s,a.connect(l),l.connect(qc)}return r}function De(i,t,e,{type:n="bandpass",f:s=1e3,f2:r=0,q:a=.8,gain:o=1,att:l=.001,rate:c=1}={}){let u=We.createBufferSource();u.buffer=cd,u.playbackRate.value=c;let h=We.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,t),r&&h.frequency.exponentialRampToValueAtTime(r,t+e),h.Q.value=a;let m=We.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.linearRampToValueAtTime(o,t+l),m.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(h),h.connect(m),m.connect(i),u.start(t,Math.random()*.8,e+.05)}function Dn(i,t,e,n,s,r,a="sine",o=.002){let l=We.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+e);let c=We.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.02)}var $c=(i,t,e={})=>{let n=Math.min(1,i/50);return{gain:1/(1+i/14),pan:t,lp:16e3*(1-n*.9)+600,send:.35+n*.9,...e}},Hp={pistol:{crack:.75,cf:3600,bf:1800,bd:.11,bg:.6,tf:150,td:.09,tg:.7,mech:.22,tail:.5},smg:{crack:.55,cf:4200,bf:2200,bd:.08,bg:.5,tf:170,td:.07,tg:.55,mech:.14,tail:.4},rifle:{crack:.95,cf:3e3,bf:1500,bd:.14,bg:.7,tf:115,td:.12,tg:.85,mech:.18,tail:.65},shotgun:{crack:.8,cf:2200,bf:900,bd:.26,bg:.95,tf:72,td:.2,tg:1,mech:0,tail:.85},dmr:{crack:1,cf:2600,bf:1300,bd:.22,bg:.85,tf:82,td:.18,tg:1,mech:.2,tail:.95}};function dd(i,t=0,e=0){let n=Hn();if(!n)return;let s=Hp[i]||Hp.pistol,r=n.currentTime+e/343,a=Math.min(1,e/50),o=.94+Math.random()*.12,l=$n(r,$c(e,t,{send:s.tail*(.5+a*.9)}));De(l,r,.014,{type:"highpass",f:s.cf*o,q:.5,gain:s.crack*(1-a*.7)}),De(l,r,s.bd,{f:s.bf*o,f2:s.bf*.45,q:.7,gain:s.bg}),Dn(l,r,s.td,s.tf*1.7*o,s.tf*.45,s.tg,"sine",.001),s.mech&&e<25&&De(l,r+.035,.045,{f:2600,q:5,gain:s.mech*(1-a)})}var Gp={magOut:i=>{De(i.out,i.t,.05,{f:1900,q:3,gain:.35}),De(i.out,i.t+.03,.14,{type:"lowpass",f:1300,gain:.18})},magIn:i=>{De(i.out,i.t,.03,{f:2800,q:5,gain:.35}),De(i.out,i.t+.055,.05,{f:1600,q:4,gain:.5}),Dn(i.out,i.t+.055,.06,260,120,.25)},slap:i=>{Dn(i.out,i.t,.07,220,90,.35),De(i.out,i.t,.03,{f:2200,q:3,gain:.25})},bolt:i=>{De(i.out,i.t,.035,{f:3300,q:8,gain:.5}),Dn(i.out,i.t,.12,1850,1700,.06),De(i.out,i.t+.07,.04,{f:2500,q:6,gain:.4})},shellIn:i=>{De(i.out,i.t,.05,{f:1400,q:3,gain:.35}),Dn(i.out,i.t,.05,520,300,.2)},pumpBack:i=>De(i.out,i.t,.1,{f:900,f2:1700,q:2,gain:.45}),pumpFwd:i=>{De(i.out,i.t,.09,{f:1700,f2:900,q:2,gain:.45}),De(i.out,i.t+.08,.03,{f:3e3,q:6,gain:.4})},cloth:i=>De(i.out,i.t,.16,{f:1500,q:1,gain:.12,att:.04}),draw:i=>{De(i.out,i.t,.12,{f:1200,q:1,gain:.12,att:.03}),De(i.out,i.t+.1,.03,{f:3e3,q:6,gain:.2})}};function Gr(i){let t=Hn();!t||!Gp[i]||Gp[i]({out:$n(t.currentTime,{send:.08}),t:t.currentTime})}function Wp(i,t=0,e=0){let n=Hn();if(!n||t>22)return;let s=n.currentTime,r=$n(s,$c(t,e,{send:.15}));if(i==="12g"){Dn(r,s,.06,420,260,.2),De(r,s,.04,{type:"lowpass",f:900,gain:.15});return}let a=.9+Math.random()*.25;for(let[o,l,c]of[[3150,.07,.22],[4970,.05,.16],[7380,.03,.1]])Dn(r,s,c,o*a,0,l)}function fd(i,t=0,e=0){let n=Hn();if(!n)return;let s=n.currentTime,r=$n(s,$c(t,e,{send:.2}));i==="flesh"?(De(r,s,.09,{type:"lowpass",f:700,gain:.5}),Dn(r,s,.08,140,70,.35)):(De(r,s,.07,{type:"lowpass",f:1600,gain:.35}),De(r,s,.02,{f:2900,q:2,gain:.25}))}function Xp(i=0){let t=Hn();if(!t)return;let e=t.currentTime,n=$n(e,{pan:i,send:.1});De(n,e,.012,{type:"highpass",f:3500,gain:.45}),De(n,e,.16,{f:3200,f2:900,q:3,gain:.35,att:.01})}function qp(i){let t=Hn();if(!t)return;let e=t.currentTime,n=$n(e,{});Dn(n,e,.08,880,0,.12,"triangle"),Dn(n,e+.06,.14,1320,0,.12,"triangle"),i&&Dn(n,e,.25,2400,2300,.07)}function $p(i=1){let t=Hn();if(!t)return;let e=t.currentTime;Dn($n(e,{}),e,1.4*i,3600,0,.04*i,"sine",.01),ns.frequency.cancelScheduledValues(e),ns.frequency.setValueAtTime(700,e),ns.frequency.exponentialRampToValueAtTime(2e4,e+1.3*i)}function pd(){let i=Hn();i&&De($n(i.currentTime,{}),i.currentTime,.04,{type:"highpass",f:4e3,gain:.25})}function Yp(){Gr("cloth")}function Zp(i){let t=Hn();if(!t)return;let e=t.currentTime,n=$n(e,{});De(n,e,.05,{f:i?5200:3600,q:6,gain:i?.5:.35}),i&&Dn(n,e,.12,2600,0,.06)}function Jp(){let i=Hn();if(!i)return;let t=i.currentTime,e=$n(t,{});De(e,t,.18,{type:"lowpass",f:500,gain:.7}),Dn(e,t,.14,95,45,.6)}function md(i=0,t=0){let e=Hn();if(!e)return;let n=e.currentTime;De($n(n,$c(i,t,{send:.05})),n,.05,{type:"lowpass",f:500+Math.random()*200,gain:.16})}function Kp(){let i=Hn();i&&De($n(i.currentTime,{}),i.currentTime,.12,{f:1800,q:1.2,gain:.18})}function Qp(i){let t=Hn();if(!t)return;let e=t.currentTime;Dn($n(e,{}),e,.25+i*.1,[440,520,660,880,1100][i]||440,0,.12+i*.03,"triangle",.01)}function gd(i=880,t=.08){let e=Hn();if(!e)return;let n=e.currentTime;Dn($n(n,{}),n,t,i,0,.12,"square",.002)}var tm=1.62,nb=1.08,ib=.34,Yc=class{constructor(t,e="solstice"){this.app=t,this.hud=t.hud,this.lo=t.profile.loadout,this.mapId=e;let n=bs[e]||bs.solstice;this.seed=Math.random()*1e9|0,this.map=vc(this.seed,e),this.objs=Cc(this.map,t.renderer),this.scene=this.objs.scene,this.setLights(ao(t.settings).lights),this.camera=new Ke(74,innerWidth/innerHeight,.05,120),this.scene.add(this.camera),this.baseFov=74,this.vmx=new kc(t.renderer),this.vmx.setTheme(e),this.vmCam=this.vmx.cam,this.puffs=new oo(this.scene,360,!1),this.glow=new oo(this.scene,220,!0),this.decals=new zc(this.scene),this.shells=new Hc(this.scene,this.map,(l,c)=>{let u=this.rel(c.x,c.z);Wp(l,u.dist,u.pan)}),this.mLight=new Yi(16756832,0,9,2),this.scene.add(this.mLight),this.shake=0,this.sched=[],this.relPrev=0;let s=this.map.spawn;this.player={x:(s.x+.5)*2,z:(s.y+.5)*2,yaw:Math.random()*6.28,pitch:0,hp:100,stamina:100,crouch:!1,sprinting:!1,moving:!1,dead:!1,bob:0,eye:tm},this.timeLeft=Q0,this.elapsed=0,this.kills=0,this.dmgDealt=0,this.shots=0,this.hits=0,this.killList=[],this.active=this.lo.primary?"primary":"sidearm",this.fireT=0,this.reloadT=0,this.reloadDur=1,this.healT=0,this.healDur=1,this.healItem=null,this.recAcc=0,this.sprayN=0,this.lastShot=-9,this.bloom=0,this.ads=!1,this.adsK=0,this.mdx=0,this.mdy=0,this.reloadEmpty=!1,this.extractT=0,this.effects=[],this.loot=null,this.searchT=0,this.ended=!1,this.containers=this.map.containers.map(l=>({...l,wx:(l.x+.5)*2,wz:(l.y+.5)*2,name:qa[l.kind].name,grid:null,opened:!1})),this.bodies=[],this.piles=[],this.enemies=[];let r=this.map.floorCells.filter(l=>this.map.at(l.x,l.y)===0&&Math.hypot((l.x+.5)*2-this.player.x,(l.y+.5)*2-this.player.z)>26),a=n.enemies||11;for(let l=0;l<a&&r.length;l++){let c=r.splice(Math.floor(Math.random()*r.length),1)[0],u=Ka(this.map,(c.x+.5)*2,(c.y+.5)*2),h=Math.random()<(e==="matrix"?.35:.55)?"guard":"merc";u&&(u.type==="vault"||u.type==="security"||u.type==="suite"||u.type==="dome"||u.type==="server")&&Math.random()<.72&&(h="elite"),this.enemies.push(new Xc(this,h,(c.x+.5)*2,(c.y+.5)*2,e))}this.buildViewmodel(),this.hud.bakeMap(this.map);let o=this.map.extracts.filter(l=>l.active).map(l=>l.name).join(" / ");this.hud.banner(`<span>${n.name} \xB7 \u672C\u5C40\u5F00\u653E\u64A4\u79BB\u70B9</span><b>${o}</b>`,"big",5),this.spotT=0}setLights(t){this.pool&&this.pool.dispose(),this.pool=Pc(this.scene,this.objs.anchors,t),this.objs.hemi.intensity=1.1+Math.max(0,10-t)*.05,this.player&&this.pool.update(this.player.x,this.player.z)}rel(t,e){let n=this.player,s=Math.atan2(t-n.x,e-n.z)-n.yaw;return{dist:Math.hypot(t-n.x,e-n.z),pan:Math.sin(-s)*-.9}}later(t,e){this.sched.push({t,fn:e})}itemName(t){return qt[t.key].name}grids(){let t=[this.lo.pockets],e=bn(this.lo.backpack);return e&&t.push(e),t}curWeapon(){let t=this.lo[this.active];return t?{item:t,W:On[qt[t.key].weapon],slot:this.active}:null}reserve(){let t=this.curWeapon();return t?yc(this.grids(),t.W.caliber):0}carriedValue(){let t=0;for(let e of[...this.grids(),this.lo.secure])t+=wi(e);return t}zoneName(){let t=Ka(this.map,this.player.x,this.player.z);return t?t.name:"\u8D70\u5ECA"}spreadNow(){let t=this.curWeapon();if(!t)return 0;let e=this.player,n=t.W.spread*(1-this.adsK*.7)+this.bloom;return e.moving&&(n*=this.ads?1.4:1.9),e.sprinting&&(n*=2.6),e.crouch&&(n*=.75),n}noise(t,e,n,s){for(let r of this.enemies){if(r.dead)continue;let a=Math.hypot(r.x-t,r.z-e);a>=n||(Ja(this.map,r.x,r.z,t,e)?r.hearNoise(t,e,s,!1):n>5&&a<Math.min(n*.38,s?14:8)&&r.hearNoise(t,e,s,!0))}}alert(t){this.noise(t.x,t.z,10,!1)}buildViewmodel(){let t=this.curWeapon();this.vmx.set(t?qt[t.item.key].weapon:null),this.vm=this.vmx.gun?this.vmx.root:null,this.fireT=t?t.W.draw:.25,t&&Gr("draw")}onGearChanged(){this.lo[this.active]||(this.active=this.lo.primary?"primary":"sidearm"),this.reloadT=0,this.buildViewmodel()}switchTo(t){t===this.active||!this.lo[t]||(this.active=t,this.reloadT=0,this.cancelHeal(),this.buildViewmodel(),pd())}update(t,e){if(this.ended)return;let n=this.player;if(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0){this.finish("mia");return}this.mdx=this.mdy=0,e&&!n.dead?this.controls(t):(n.moving=!1,n.sprinting=!1,this.ads=!1);let s=this.curWeapon();if(this.adsK=Math.max(0,Math.min(1,this.adsK+(this.ads?1:-1)*t/(s?s.W.adsTime:.25))),this.bloom=Math.max(0,this.bloom-t*.09),this.elapsed-this.lastShot>.09&&this.recAcc>0){let r=this.recAcc*Math.min(1,t*Y0);this.recAcc-=r,n.pitch-=r}for(let r of this.enemies)r.update(t);this.updateSpotting(t),this.updateInteract(e),this.updateSearch(t),this.updateHeal(t),this.updateExtract(t),this.updateEffects(t),this.updateCamera(t),this.hud.update(this,t)}controls(t){let e=this.player,n=.0022*(this.app.settings.sens||1)*(1-this.adsK*.45)/(this.adsK>.5&&this.curWeapon()?.W.scope?this.curWeapon().W.scope*.55:1);e.yaw-=ye.dx*n,e.pitch-=ye.dy*n,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch)),ye.dy>0&&(this.recAcc=Math.max(0,this.recAcc-ye.dy*n)),this.mdx=ye.dx,this.mdy=ye.dy,(Xn.has("KeyC")||Xn.has("ControlLeft"))&&(e.crouch=!e.crouch),Xn.has("Digit1")&&this.switchTo("primary"),Xn.has("Digit2")&&this.switchTo("sidearm"),Xn.has("KeyR")&&this.startReload(),Xn.has("Digit4")&&this.startHeal();let s=0,r=0;ei.has("KeyW")&&(r-=1),ei.has("KeyS")&&(r+=1),ei.has("KeyA")&&(s-=1),ei.has("KeyD")&&(s+=1);let a=Math.hypot(s,r);e.moving=a>0;let l=(ei.has("ShiftLeft")||ei.has("ShiftRight"))&&r<0&&!e.exhausted&&e.stamina>.5&&!this.ads&&this.healT<=0;e.sprinting=l&&e.moving,e.sprinting?(e.crouch=!1,e.stamina=Math.max(0,e.stamina-17*t),e.staminaDelay=.65,e.stamina<=.5&&(e.exhausted=!0)):((e.staminaDelay||0)>0?e.staminaDelay-=t:e.stamina=Math.min(100,e.stamina+14*t),e.exhausted&&e.stamina>=22&&(e.exhausted=!1));let c=e.sprinting?6.1:e.crouch?1.9:3.7;if(this.ads&&(c*=.62),this.healT>0&&(c*=.5),a){s/=a,r/=a;let h=Math.sin(e.yaw),m=Math.cos(e.yaw),p=s*m+r*h,d=-s*h+r*m;lo(this.map,e,p*c*t,d*c*t,ib);let x=e.bob;e.bob+=c*t*1.9,Math.floor(x/Math.PI)!==Math.floor(e.bob/Math.PI)&&(md(0,0),e.sprinting?this.noise(e.x,e.z,9,!1):e.crouch||this.noise(e.x,e.z,4,!1))}e.eye+=((e.crouch?nb:tm)-e.eye)*Math.min(1,t*10),this.ads=ye.right&&!e.sprinting&&this.reloadT<=0;let u=this.curWeapon();u&&(this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadFoley(),this.reloadT<=0&&this.finishReload()),(u.W.auto?ye.down:ye.pressed)&&this.fireT<=0&&this.reloadT<=0&&!e.sprinting&&(this.healT>0&&this.cancelHeal(),u.item.mag>0?this.fire(u):ye.pressed&&(pd(),this.fireT=.25,this.reserve()>0?this.startReload():this.hud.banner("<b>\u6CA1\u6709\u5B50\u5F39\u4E86</b>","warn",1.4)))),Xn.has("KeyM")&&(this.bigMap=!this.bigMap,this.hud.toggleBig(this.bigMap))}startReload(){let t=this.curWeapon();if(!(!t||this.reloadT>0)&&!(t.item.mag>=t.W.mag)){if(this.reserve()<=0){this.hud.banner("<b>\u80CC\u5305\u91CC\u6CA1\u6709\u5BF9\u5E94\u5F39\u836F</b>","warn",1.4);return}this.reloadEmpty=t.item.mag===0,this.cancelHeal(),this.reloadDur=this.reloadT=this.reloadEmpty?t.W.reloadEmpty:t.W.reload,this.relPrev=0,Yp()}}reloadFoley(){let t=this.curWeapon();if(!t)return;let e=1-this.reloadT/this.reloadDur,n=this.relPrev;this.relPrev=e;let s=(r,a)=>{n<r&&e>=r&&Gr(a)};if(t.W.caliber==="12g"){for(let r=0;r<4;r++)s(.2+r*.17,"shellIn");this.reloadEmpty&&(s(.86,"pumpBack"),s(.93,"pumpFwd"));return}s(.22,"magOut"),s(.58,"magIn"),s(.64,"slap"),this.reloadEmpty&&s(.82,"bolt")}finishReload(){let t=this.curWeapon();if(!t)return;let e=np(this.grids(),t.W.caliber,t.W.mag-t.item.mag);t.item.mag+=e,this.app.refreshLoot()}fire(t){let e=this.player,n=t.W;this.fireT=60/n.rpm,t.item.mag--,this.shots++,dd(n.sound),this.noise(e.x,e.z,30,!0),this.elapsed-this.lastShot>60/n.rpm*1.6+.12&&(this.sprayN=0);let s=this.sprayN++,r=$0,a=r.v.length,o=n.recoil*(1-this.adsK*.3)*(e.crouch?.8:1)*(s<a?r.v[s]:r.v[a-1])*(.93+Math.random()*.14),l=s<a?r.h[s]:(Math.random()-.5)*2*n.recoilH;e.pitch+=o,e.yaw-=o*l,this.recAcc+=o*n.ret,this.lastShot=this.elapsed,this.vmx.fire(this.adsK),this.muzzleFx(n),this.bloom=Math.min(.05,this.bloom+n.spread*.35);let c=this.camera;c.updateMatrixWorld();let u=new D;c.getWorldPosition(u);let h=this.spreadNow(),m=null;for(let p=0;p<n.pellets;p++){let d=new D((Math.random()-.5)*2*h,(Math.random()-.5)*2*h,-1).normalize().applyQuaternion(c.quaternion),x=this.trace(u,d,n.range*1.6);if(x.enemy){let f=Math.max(.45,1-Math.max(0,x.t-n.range*.6)/n.range),g=x.enemy.damage(n.dmg*f*(.92+Math.random()*.16),x.head,e.x,e.z);this.dmgDealt+=g.dmg,this.hits++,(p===0||Math.random()<.3)&&(Zp(x.head),fd("flesh")),this.blood(x.point,d,x.head),x.enemy.stagger=x.head?Xa.head:Xa.body,g.killed?(m="kill",this.onKill(x.enemy,x.head,t)):m!=="kill"&&(m=x.head?"head":"body")}else this.impactFx(x.point,x.normal,p===0||Math.random()<.35);p===0&&this.tracer(u.clone().add(new D(0,-.06,0)),x.point,16767392)}m&&this.hud.hitmark(m)}trace(t,e,n){let s=n,r=Math.hypot(e.x,e.z);r>1e-4&&(s=Math.min(s,zu(this.map,t.x,t.z,e.x/r,e.z/r,n*r)/r)),e.y<0?s=Math.min(s,t.y/-e.y):e.y>0&&(s=Math.min(s,(3.4-t.y)/e.y));let a=null,o=!1;for(let u of this.enemies){if(u.dead)continue;let h=.3*u.m.ck,m=ad(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.3,0,u.z-.3,u.x+.3,1.58-h,u.z+.3),p=ad(t.x,t.y,t.z,e.x,e.y,e.z,u.x-.17,1.58-h,u.z-.17,u.x+.17,1.98-h,u.z+.17);p>=0&&p<s&&(s=p,a=u,o=!0),m>=0&&m<s&&(s=m,a=u,o=!1)}let l=t.clone().addScaledVector(e,s),c;if(l.y<.02)c=new D(0,1,0);else if(l.y>3.4-.02)c=new D(0,-1,0);else{let u=l.x/2-Math.round(l.x/2),h=l.z/2-Math.round(l.z/2);c=Math.abs(u)<Math.abs(h)?new D(-Math.sign(e.x),0,0):new D(0,0,-Math.sign(e.z))}return{t:s,enemy:a,head:o,point:l,normal:c}}onKill(t,e,n){qp(e),this.kills++,this.killList.push(t.T.name),this.hud.feed(`<span class="you">\u4F60</span> <i>${qt[n.item.key].short}</i> ${e?'<b class="hs">\u7206\u5934</b>':""} <span class="foe">${t.T.name}</span>`,"me")}enemyFire(t,e,n){let s=this.player,r=Math.atan2(t.x-s.x,t.z-s.z)-s.yaw;dd(t.W.sound,Math.sin(-r)*-.9,n),this.noise(t.x,t.z,11,!1);let a=new D(t.x+Math.sin(t.yaw)*.9,1.4,t.z+Math.cos(t.yaw)*.9),o=new D(s.x,s.eye-.3,s.z);if(e||(o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.4)*1.2,o.z+=(Math.random()-.5)*2.4),this.tracer(a,o,16746581),this.flashAt(a,.5),!e&&n>4&&Math.random()<.55&&Xp(Math.sin(-(Math.atan2(t.x-s.x,t.z-s.z)-s.yaw))*-.9),!e||s.dead)return;let l=t.W.dmg*(.85+Math.random()*.25)*(t.W.pellets>1?3:1),c=Math.random()<.1;c&&(l*=1.8);let u=this.lo.armor;if(u&&!c&&u.dur>0){let h=qt[u.key].armor,m=l*h.cut*Math.min(1,.4+u.dur/h.dur);l-=m,u.dur=Math.max(0,u.dur-m*.4)}s.hp-=l,Jp(),this.cancelHeal(),this.shake=Math.min(1.2,this.shake+l/30),l>28&&$p(Math.min(1,l/50)),this.hud.damageFrom(t.x,t.z,l),s.pitch+=.02,s.yaw+=(Math.random()-.5)*.03,s.hp<=0&&(s.dead=!0,this.killer=t,this.finish("dead"))}enemyStep(t){let e=this.player,n=Math.hypot(t.x-e.x,t.z-e.z);n<16&&md(n*2.2,Math.sin(-(Math.atan2(t.x-e.x,t.z-e.z)-e.yaw))*-.8)}updateSpotting(t){this.spotT-=t;for(let n of this.enemies)n.spotted>0&&(n.spotted-=t);if(this.spotT>0)return;this.spotT=.2;let e=this.player;for(let n of this.enemies){if(n.dead)continue;let s=n.x-e.x,r=n.z-e.z;if(Math.hypot(s,r)>45)continue;let o=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw)),l=Math.atan2(s,r);Math.abs((l-o+Math.PI*3)%(Math.PI*2)-Math.PI)<.9&&Ja(this.map,e.x,e.z,n.x,n.z)&&(n.spotted=2.5)}}interactables(){return[...this.containers.map(t=>({c:t,x:t.wx,z:t.wz})),...this.bodies.map(t=>({c:t,x:t.wx,z:t.wz})),...this.piles.map(t=>({c:t,x:t.wx,z:t.wz}))]}updateInteract(t){let e=this.player;if(this.loot){this.hud.prompt("");return}let n=null,s=1e9,r=Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));for(let a of this.interactables()){let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>2.5)continue;let u=Math.abs((Math.atan2(o,l)-r+Math.PI*3)%(Math.PI*2)-Math.PI);if(u>.95&&c>1.2)continue;let h=c+u*1.5;h<s&&(s=h,n=a.c)}if(this.focus=n,n&&!e.dead){let a=n.kind==="body"?"\u641C\u7D22\u5C38\u4F53":n.kind==="pile"?"\u67E5\u770B":n.opened?"\u6253\u5F00":"\u641C\u7D22";this.hud.prompt(`<kbd>F</kbd> ${a} <b>${n.name}</b>`),t&&Xn.has("KeyF")&&this.openContainer(n)}else this.hud.prompt("");t&&Xn.has("Tab")&&this.app.openLoot(null)}openContainer(t){if(!t.grid){t.grid=sp(t.kind);for(let e of t.grid.items)e.item.hidden=!0}t.opened||(t.opened=!0,t.marker&&t.marker.material.color.setHex(6971480)),this.cancelHeal(),this.ads=!1,this.loot=t,this.searchT=0,Kp(),this.app.openLoot(t)}closeLoot(){this.loot=null}updateSearch(t){let e=this.loot;if(!e||!e.grid){this.app.lootProgress(null);return}let n=e.grid.items.find(a=>a.item.hidden);if(!n){this.app.lootProgress(null);return}let r=(e.kind==="body"?.55:e.kind==="pile"?.1:qa[e.kind].search)*(.55+qt[n.item.key].rarity*.38);this.searchT+=t,this.app.lootProgress(this.searchT/r),this.searchT>=r&&(n.item.hidden=!1,this.searchT=0,Qp(qt[n.item.key].rarity),qt[n.item.key].rarity>=3&&this.hud.banner(`<span>${Ki[qt[n.item.key].rarity].name}\u7269\u54C1</span><b style="color:${Ki[qt[n.item.key].rarity].color}">${qt[n.item.key].name}</b>`,"loot",2.2),this.app.refreshLoot())}addBody(t,e){for(let n of e.items)n.item.hidden=!0;this.bodies.push({kind:"body",name:t.T.name,wx:t.x,wz:t.z,grid:e,opened:!1})}dropItem(t){let e=this.player,n=this.piles.find(s=>Math.hypot(s.wx-e.x,s.wz-e.z)<1.5);if(!n){n={kind:"pile",name:"\u5730\u4E0A\u7684\u7269\u54C1",wx:e.x+-Math.sin(e.yaw)*.8,wz:e.z+-Math.cos(e.yaw)*.8,grid:Di(8,6),opened:!0};let s=new Ht(new je(.5,.2,.4),new Aa({color:5917242}));s.position.set(n.wx,.1,n.wz),this.scene.add(s),this.piles.push(n)}return Ie(n.grid,t)||(n.grid.w+=2,Ie(n.grid,t)),n}findMed(){let t=this.player,e=null;for(let n of this.grids())for(let s of n.items){let r=qt[s.item.key];if(r.type!=="med")continue;let a=100-t.hp>45?r.heal:-Math.abs(r.heal-(100-t.hp));(!e||a>e.s)&&(e={s:a,item:s.item,grid:n})}return e}startHeal(t,e){if(!(this.healT>0)){if(this.player.hp>=100){this.hud.banner("<b>\u751F\u547D\u503C\u5DF2\u6EE1</b>","warn",1.2);return}if(!t){let n=this.findMed();if(!n){this.hud.banner("<b>\u6CA1\u6709\u533B\u7597\u7269\u54C1</b>","warn",1.4);return}t=n.item,e=n.grid}this.reloadT=0,this.healItem={item:t,grid:e},this.healDur=this.healT=qt[t.key].time,this.hud.banner(`<span>\u6B63\u5728\u4F7F\u7528</span><b>${qt[t.key].name}</b>`,"",this.healDur)}}cancelHeal(){this.healT>0&&(this.healT=0,this.healItem=null)}updateHeal(t){if(!(this.healT<=0)&&(this.healT-=t,this.healT<=0&&this.healItem)){let e=qt[this.healItem.item.key];this.player.hp=Math.min(100,this.player.hp+e.heal),e.stamina&&(this.player.stamina=100),ni(this.healItem.grid,this.healItem.item),this.healItem=null,this.app.refreshLoot(),gd(660,.12)}}updateExtract(t){let e=this.player,n=null;for(let r of this.map.extracts)r.active&&Math.hypot(r.x*2-e.x,r.y*2-e.z)<2.5&&(n=r);let s=8;if(n&&!e.dead){let r=Math.ceil(s-this.extractT);this.extractT+=t;let a=Math.ceil(s-this.extractT);a!==r&&gd(a<=3?1100:880,.07),this.hud.extract(n.name,Math.max(0,s-this.extractT),s),this.extractT>=s&&(this.extractName=n.name,this.finish("extract"))}else this.extractT>0&&this.hud.extract(null),this.extractT=0;for(let r of this.map.extracts)r.ring&&(r.ring.material.opacity=.55+Math.sin(this.elapsed*3)*.3)}finish(t){this.ended||(this.ended=!0,this.hud.extract(null),this.hud.prompt(""),this.app.endRaid({result:t,kills:this.kills,killList:this.killList,killer:this.killer?this.killer.T.name:null,time:this.elapsed,value:this.carriedValue(),dmg:Math.round(this.dmgDealt),acc:this.shots?this.hits/this.shots:0,extractName:this.extractName}))}tracer(t,e,n){let s=e.clone().sub(t),r=s.length();if(r<.5)return;let a=new Ht(new je(.018,.018,Math.min(r,6)),new Me({color:n,transparent:!0,opacity:.9,blending:_i,depthWrite:!1}));a.position.copy(t).addScaledVector(s,.5*Math.min(1,6/r)+(r>6?(r-6)/r*.5:0)),a.lookAt(e),a.position.copy(t.clone().lerp(e,.55)),this.scene.add(a),this.effects.push({m:a,life:.06,t:.06})}muzzleFx(t){let e=this.camera,n=e.quaternion,s=e.getWorldPosition(new D),r=new D(0,0,-1).applyQuaternion(n),a=new D(1,0,0).applyQuaternion(n),o=new D(0,1,0).applyQuaternion(n),l=1-this.adsK,c=t.caliber==="9mm"?.45:.75,u=s.clone().addScaledVector(r,c).addScaledVector(a,.1*l).addScaledVector(o,-.07-.04*l);this.flashAt(u,1);let h=t.pellets>1?6:3;for(let p=0;p<h;p++)this.puffs.emit(u,r.clone().multiplyScalar(.4+Math.random()*.9).add(new D((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),{life:1+Math.random()*.8,s0:.05,s1:.35+Math.random()*.35,c:[.62,.6,.58],a:.22,grav:-.12,drag:1.6});let m=()=>{let p=s.clone().addScaledVector(r,.3).addScaledVector(a,.08+.05*l).addScaledVector(o,-.06),d=a.clone().multiplyScalar(1.6+Math.random()*.8).addScaledVector(o,1.4+Math.random()*.6).addScaledVector(r,-.3+Math.random()*.4);this.shells.spawn(t.caliber,p,d)};t.caliber==="12g"?(this.later(.12,()=>Gr("pumpBack")),this.later(.2,m),this.later(.33,()=>Gr("pumpFwd"))):m()}flashAt(t,e){this.mLight.position.copy(t),this.mLight.intensity=6*e,this.mFlashT=.05}impactFx(t,e,n){this.decals.add(t,e,.06+Math.random()*.03);let s=()=>new D(Math.random()-.5,Math.random()-.5,Math.random()-.5);for(let r=0;r<5;r++)this.glow.emit(t,e.clone().multiplyScalar(2+Math.random()*2).add(s().multiplyScalar(3)),{life:.18+Math.random()*.15,s0:.025,s1:.01,c:[1,.7,.35],grav:9.8});for(let r=0;r<3;r++)this.puffs.emit(t,e.clone().multiplyScalar(.5+Math.random()*.6).add(s().multiplyScalar(.4)),{life:.7+Math.random()*.5,s0:.06,s1:.4,c:[.55,.49,.42],a:.45,grav:.4,drag:2.5});if(n){let r=this.rel(t.x,t.z);fd("wall",r.dist,r.pan)}}blood(t,e,n){for(let s=0;s<(n?9:6);s++)this.puffs.emit(t,e.clone().multiplyScalar(.8+Math.random()*1.6).add(new D(Math.random()-.5,Math.random()*.6,Math.random()-.5)),{life:.35+Math.random()*.3,s0:.04,s1:n?.3:.22,c:[.42,.03,.02],a:.85,grav:3,drag:3})}updateEffects(t){for(let n=this.effects.length-1;n>=0;n--){let s=this.effects[n];s.t-=t,s.grow&&s.m.scale.setScalar(1+(1-s.t/s.life)*2),s.m.material.transparent&&(s.m.material.opacity=Math.max(0,s.t/s.life)),s.t<=0&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.effects.splice(n,1))}for(let n of this.containers)n.marker&&(n.marker.rotation.y+=t*2);let e=this.app.renderer.domElement.height;this.pool.update(this.player.x,this.player.z),this.puffs.update(t,e),this.glow.update(t,e),this.shells.update(t),this.mFlashT>0&&(this.mFlashT-=t,this.mFlashT<=0&&(this.mLight.intensity=0));for(let n=this.sched.length-1;n>=0;n--){let s=this.sched[n];s.t-=t,s.t<=0&&(this.sched.splice(n,1),s.fn())}}updateCamera(t){let e=this.player,n=this.camera,s=e.moving?e.sprinting?.055:.028:0;if(e.bobA=(e.bobA||0)+(s-(e.bobA||0))*Math.min(1,t*10),n.position.set(e.x,e.eye+Math.abs(Math.sin(e.bob))*e.bobA,e.z),n.rotation.order="YXZ",n.rotation.set(e.pitch,e.yaw,0),this.shake>0){let c=this.shake*this.shake*.02,u=this.elapsed*38;n.rotation.x+=Math.sin(u)*c,n.rotation.y+=Math.sin(u*1.3+1)*c,n.rotation.z=Math.sin(u*.9+2)*c*1.5,this.shake=Math.max(0,this.shake-t*2.2)}let r=this.curWeapon(),a=r?r.W.zoom:1,o=this.adsK*this.adsK*(3-2*this.adsK),l=this.baseFov/(1+(a-1)*o);Math.abs(n.fov-l)>.01&&(n.fov=l,n.updateProjectionMatrix()),this.vm&&this.vmx.update(t,{adsK:this.adsK,moving:e.moving,sprinting:e.sprinting,crouch:e.crouch,bob:e.bob,mdx:this.mdx,mdy:this.mdy,reloadP:this.reloadT>0?1-this.reloadT/this.reloadDur:null,reloadEmpty:this.reloadEmpty,healing:this.healT>0,empty:r&&r.item.mag===0})}teleport(t,e,n){this.player.x=t,this.player.z=e,n!=null&&(this.player.yaw=n)}dispose(){this.vmx.dispose(),this.puffs.dispose(),this.glow.dispose(),this.decals.dispose(),this.shells.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})})}};var sb=new yi(-1,1,1,-1,0,1),xd=class extends ze{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},rb=new xd,Zc=class{constructor(t){this._mesh=new Ht(rb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vr={bloom:.42,threshold:1.12,warm:.55,vignette:.38},ab="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ob=`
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
}`,lb=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  c += (texture2D(tSrc, vUv + uDir * 1.384615).rgb + texture2D(tSrc, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + uDir * 3.230769).rgb + texture2D(tSrc, vUv - uDir * 3.230769).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,cb=`
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig; uniform vec3 uSh, uHi; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv);
  if (uBloom > 0.0) c.rgb += texture2D(tBloom, vUv).rgb * uBloom;
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb *= mix(vec3(1.0), mix(uSh, uHi, smoothstep(0.05, 0.6, l)), uWarm);
  c.rgb = mix(vec3(l), c.rgb, 1.08);
  vec2 d = vUv - 0.5; d.x *= 1.25;
  c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.85, length(d));
  c.rgb = max(vec3(0.0), (c.rgb - 0.01) * 1.14);
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,yd=(i,t)=>new Rn({vertexShader:ab,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),Jc=class{constructor(t){this.r=t,this.bloomOn=!0;let e=t.getPixelRatio(),n=Math.max(1,innerWidth*e|0),s=Math.max(1,innerHeight*e|0),r=Math.max(1,n*.25|0),a=Math.max(1,s*.25|0);this.sceneRT=new Qe(n,s,{type:_n,samples:0}),this.bloomA=new Qe(r,a,{type:_n,depthBuffer:!1}),this.bloomB=new Qe(r,a,{type:_n,depthBuffer:!1}),this.brightMat=yd(ob,{tSrc:{value:null},uTexel:{value:new ut(1/n,1/s)},uThresh:{value:Vr.threshold}}),this.blurMat=yd(lb,{tSrc:{value:null},uDir:{value:new ut}}),this.finalMat=yd(cb,{tSrc:{value:null},tBloom:{value:null},uBloom:{value:Vr.bloom},uWarm:{value:Vr.warm},uVig:{value:Vr.vignette},uSh:{value:new D(.92,.98,1.06)},uHi:{value:new D(1.08,1,.86)}}),this.quad=new Zc(this.finalMat)}setTheme(t){let e=this.finalMat.uniforms;t==="matrix"?(e.uSh.value.set(.9,.99,1),e.uHi.value.set(.94,1.02,1.03),this.brightMat.uniforms.uThresh.value=1.18):(e.uSh.value.set(.92,.98,1.06),e.uHi.value.set(1.08,1,.86),this.brightMat.uniforms.uThresh.value=Vr.threshold)}setQuality(t){this.sceneRT.samples!==t.samples&&(this.sceneRT.samples=t.samples,this.sceneRT.dispose()),this.bloomOn=t.bloom,this.finalMat.uniforms.uBloom.value=t.bloom?Vr.bloom:0}setSize(t,e){let n=this.r.getPixelRatio(),s=Math.max(1,t*n|0),r=Math.max(1,e*n|0),a=Math.max(1,s*.25|0),o=Math.max(1,r*.25|0);this.sceneRT.setSize(s,r),this.bloomA.setSize(a,o),this.bloomB.setSize(a,o),this.brightMat.uniforms.uTexel.value.set(1/s,1/r)}render(t,e=!0){let n=this.r;if(!e){n.setRenderTarget(null),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov);return}if(n.setRenderTarget(this.sceneRT),n.render(t.scene,t.camera),t.vm&&!t.player.dead&&t.vmx.render(n,t.scene,t.camera,t.baseFov,this.sceneRT),this.bloomOn){let s=this.bloomA.width,r=this.bloomA.height;this.brightMat.uniforms.tSrc.value=this.sceneRT.texture,this.quad.material=this.brightMat,n.setRenderTarget(this.bloomA),this.quad.render(n),this.quad.material=this.blurMat,this.blurMat.uniforms.tSrc.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1.2/s,0),n.setRenderTarget(this.bloomB),this.quad.render(n),this.blurMat.uniforms.tSrc.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1.2/r),n.setRenderTarget(this.bloomA),this.quad.render(n)}this.finalMat.uniforms.tSrc.value=this.sceneRT.texture,this.finalMat.uniforms.tBloom.value=this.bloomA.texture,this.quad.material=this.finalMat,n.setRenderTarget(null),this.quad.render(n)}};var _d=document.getElementById("c"),Yn=new mc({canvas:_d,antialias:!0,powerPreference:"high-performance"});Yn.setPixelRatio(Math.min(devicePixelRatio||1,1.5));Yn.toneMapping=Da;Yn.toneMappingExposure=1.05;Yn.outputColorSpace=qe;Yn.shadowMap.enabled=!0;Yn.shadowMap.type=Tl;Yn.shadowMap.autoUpdate=!1;wp(Yn);var Xr=new Jc(Yn),nm="gh-extract-settings",ki={sens:1,vol:.6};try{Object.assign(ki,JSON.parse(localStorage.getItem(nm)||"{}"))}catch{}var Ut={renderer:Yn,post:Xr,settings:ki,profile:op(),raid:null,menu:null,selectedMap:"matrix",applyQuality(){th(),Ut.raid&&Ut.raid.setLights(ao(ki).lights)},saveSettings(){ud(ki.vol);try{localStorage.setItem(nm,JSON.stringify(ki))}catch{}}};ud(ki.vol);Ut.hud=new Uc(document.getElementById("hud"));Ut.screens=new Fc(Ut);X0(_d);function im(){let i=vc(20261213),t=Cc(i,Yn);Pc(t.scene,t.anchors,6).update(92/2,92/2);let e=new Ke(55,innerWidth/innerHeight,.1,200);Ut.menu={scene:t.scene,cam:e,map:i,t:0}}function th(){let i=ao(ki);Yn.setPixelRatio(Math.min(devicePixelRatio||1,i.maxDpr||1.5)*i.scale),Xr.setQuality(i),Yn.setSize(innerWidth,innerHeight,!1),Xr.setSize(innerWidth,innerHeight);for(let t of[Ut.raid?.camera,Ut.raid?.vmCam,Ut.menu?.cam])t&&(t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix())}addEventListener("resize",th);var Wr=document.getElementById("loading");Ut.toHideout=()=>{document.getElementById("hud").classList.add("hidden"),Ut.menu||im(),Ut.screens.tab=Ut.screens.tab||"stash",Ut.screens.show("hideout")};Ut.startRaid=()=>{hd(),Ms(Ut.profile),Ut.screens.hide(),Wr.classList.remove("hidden"),Wr.style.opacity=1,document.getElementById("ltxt").textContent=Ut.selectedMap==="matrix"?"\u6B63\u5728\u63A5\u5165\u77E9\u9635\u7A79\u9876":"\u6B63\u5728\u6F5C\u5165\u9152\u5E97",setTimeout(()=>{Xr.setTheme(Ut.selectedMap),Ut.raid=new Yc(Ut,Ut.selectedMap),th(),Wr.style.opacity=0,setTimeout(()=>Wr.classList.add("hidden"),350),document.getElementById("hud").classList.remove("hidden"),Ut.screens.mode=null,Uu(),ho=0},60)};Ut.openLoot=i=>{!Ut.raid||Ut.raid.ended||(Ut.raid.loot=i,Ut.screens.show("loot",i),Fu())};Ut.closeLoot=()=>{Ut.raid&&(Ut.raid.closeLoot(),Ut.screens.hide(),bd())};Ut.refreshLoot=()=>{Ut.screens.mode==="loot"&&Ut.screens.refresh()};Ut.lootProgress=i=>{Ut.screens.mode==="loot"&&Ut.screens.lootProgress(i)};Ut.resume=()=>{Ut.screens.hide(),bd()};var er=document.createElement("div");er.id="click-hint";er.textContent="\u70B9\u51FB\u753B\u9762\u7EE7\u7EED";er.className="hidden";document.body.appendChild(er);var uo=!1;function bd(){ho=-.6,Uu().then(i=>{!i&&Ut.raid&&!Ut.screens.mode&&(uo=!0,er.classList.remove("hidden"))})}_d.addEventListener("mousedown",()=>{uo&&Ut.raid&&!Ut.screens.mode&&bd()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(uo=!1,er.classList.add("hidden"))});Ut.endRaid=i=>{uo=!1,er.classList.add("hidden");let t=Ut.profile,e=t.loadout,n=t.stats;n.raids++,n.kills+=i.kills;let s=[e.pockets,bn(e.backpack),e.secure].filter(Boolean);i.items=[];for(let r of s)for(let a of r.items)a.item.key&&!a.item.hidden&&i.items.push(a.item.key);if(i.items.sort((r,a)=>0),i.result==="extract"){i.unloaded=0;for(let r of[e.pockets,bn(e.backpack),e.secure].filter(Boolean))for(let a of[...r.items])qt[a.item.key].type==="loot"&&(delete a.item.hidden,Ie(t.stash,a.item)&&(ni(r,a.item),i.unloaded++));n.extracts++,n.best=Math.max(n.best,i.value),n.earned+=i.value}else{n.deaths++,i.lost=[e.primary,e.sidearm,e.armor,e.backpack].filter(Boolean).reduce((a,o)=>a+Si(o),0)+wi(e.pockets)+(bn(e.backpack)?wi(bn(e.backpack)):0),i.saved=wi(e.secure),i.items=e.secure.items.map(a=>a.item.key);let r=e.secure;t.loadout=Ou(),t.loadout.secure=r}for(let r of[t.loadout.pockets,bn(t.loadout.backpack),t.loadout.secure].filter(Boolean))for(let a of r.items)delete a.item.hidden;Ms(t),Fu(),setTimeout(()=>{document.getElementById("hud").classList.add("hidden"),Ut.screens.show("result",i),Ut.raid&&(Ut.raid.dispose(),Ut.raid=null)},i.result==="dead"?1400:300)};W0(i=>{Ut.screens.mode==="loot"&&["Tab","KeyF","Escape"].includes(i.code)&&(i.preventDefault(),Ut.closeLoot())});var Kc=performance.now(),ho=0,Md=document.createElement("div");Md.id="fps";document.body.appendChild(Md);var vd=0,Qc=0,jc=0;function sm(i){requestAnimationFrame(sm);let t=Math.min(.05,(i-Kc)/1e3);vd++,Qc+=i-Kc,jc=Math.max(jc,i-Kc),Kc=i,Qc>500&&(Md.textContent=ki.fps?`${Math.round(vd*1e3/Qc)} FPS \xB7 \u6700\u6162 ${jc.toFixed(0)} ms`:"",vd=Qc=jc=0);let e=Ut.raid;if(e&&!e.ended){let n=Ut.screens.mode;!ye.locked&&!n&&!uo?(ho+=t,ho>.3&&Ut.screens.show("pause")):ye.locked&&(ho=0),Ut.screens.mode==="pause"||!ye.locked&&!Ut.screens.mode||e.update(t,ye.locked&&!Ut.screens.mode),Xr.render(e,ki.post!==!1)}else if(e&&e.ended)e.player.pitch-=t*.3,e.updateCamera(t),Xr.render(e,ki.post!==!1);else if(Ut.menu){let n=Ut.menu;n.t+=t*.04;let s=92/2,r=92/2,a=92*.18;n.cam.position.set(s+Math.cos(n.t)*a,2.2,r+Math.sin(n.t)*a),n.cam.lookAt(s+Math.cos(n.t+1.2)*a*1.6,1.6,r+Math.sin(n.t+1.2)*a*1.6),Yn.render(n.scene,n.cam)}q0()}var em=["<b>\u5B89\u5168\u7BB1</b>\u91CC\u7684\u4E1C\u897F\u9635\u4EA1\u4E5F\u4E0D\u4F1A\u4E22\uFF0C\u628A\u6700\u503C\u94B1\u7684\u5C0F\u7269\u4EF6\u653E\u8FDB\u53BB\u3002","\u6BCF\u5C40\u53EA\u6709<b>\u4E24\u4E2A</b>\u64A4\u79BB\u70B9\u5F00\u653E\uFF0C\u6309 <b>M</b> \u67E5\u770B\u5927\u5730\u56FE\u3002","\u641C\u7D22\u5BB9\u5668\u65F6\u6E38\u620F<b>\u4E0D\u4F1A\u6682\u505C</b>\uFF0C\u6CE8\u610F\u8EAB\u540E\u7684\u811A\u6B65\u58F0\u3002","<b>\u51B2\u523A</b>\u7684\u811A\u6B65\u58F0\u4F1A\u628A\u9644\u8FD1\u7684\u654C\u4EBA\u5F15\u8FC7\u6765\uFF0C<b>\u8E72\u4E0B</b>\u79FB\u52A8\u66F4\u5B89\u9759\u3002","<b>\u4FDD\u9669\u7BB1</b>\u548C<b>\u5C55\u67DC</b>\u91CC\u6709\u673A\u4F1A\u51FA\u73B0\u91D1\u6761\u548C\u300C\u81F3\u65E5\u4E4B\u5FC3\u300D\u3002"];document.getElementById("ltipp").innerHTML=em[Math.floor(Math.random()*em.length)];var co=0,hb=document.querySelector("#lbar b"),ub=document.getElementById("lpct"),db=setInterval(()=>{co=Math.min(100,co+9+Math.random()*14),hb.style.transform=`scaleX(${co/100})`,ub.textContent=Math.round(co)+"%",co>=100&&(clearInterval(db),fb())},70);function fb(){th(),im(),Wr.style.opacity=0,setTimeout(()=>Wr.classList.add("hidden"),350),Ut.toHideout(),addEventListener("pointerdown",()=>hd(),{once:!0})}requestAnimationFrame(sm);window.__app=Ut;Ut.input={mouse:ye,keys:ei,pressed:Xn};})();
