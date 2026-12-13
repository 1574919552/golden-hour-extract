// 奥瑞莲主厅。局部原点为中轴中心，北侧为讲台，东侧为装饰性包厢。
import * as T from 'three';
import { wrapTex } from './proctex.js';

function canvas(w,h,draw){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;draw(c.getContext('2d'));
  return wrapTex(c,1,true);
}

// 灯光烘进木纹本身，细线随漫反射贴图一起做 mip 过滤。
// 局部随机序列不消耗地图、敌人和战利品的随机数。
function wallPanel(lit){
  let seed=127;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const texture=canvas(512,896,c=>{
    c.fillStyle='#542e22';c.fillRect(0,0,512,896);
    for(let i=0;i<2600;i++){
      const x=rand()*512, y=rand()*1000-250, f=.004+rand()*.009;
      c.strokeStyle=rand()<.52?'#efae691c':'#10060530';
      c.lineWidth=.4+rand()*1.5;c.beginPath();
      for(let j=0;j<=400;j+=12)c.lineTo(x+Math.sin((j+y)*f+x*.07)*4,y+j);
      c.stroke();
    }
    for(const [x,y,w,h] of [[21,48,470,527],[21,621,470,213]]){
      const edge=c.createLinearGradient(x,y,x+w,y+h);
      edge.addColorStop(0,'#775036');edge.addColorStop(.42,'#e2af62');edge.addColorStop(1,'#926639');
      for(const [d,color,width] of [[0,'#240f0c',17],[4,'#814a2b',6],[16,edge,5],[24,edge,2]]){
        c.strokeStyle=color;c.lineWidth=width;c.strokeRect(x+d,y+d,w-2*d,h-2*d);
      }
      for(const sx of [-1,1])for(const sy of [-1,1]){
        c.save();c.translate(x+(sx<0?w:0),y+(sy<0?h:0));c.scale(sx,sy);
        c.strokeStyle='#c39855';c.lineWidth=4;c.strokeRect(12,12,53,53);c.strokeRect(32,32,20,20);c.restore();
      }
    }
    c.save();c.translate(256,548);
    for(let i=-9;i<=9;i++){
      c.save();c.rotate(i*.113);c.fillStyle=i%2?'#966737':'#d7ad62';
      c.fillRect(-2,-(i%2?124:167),4,i%2?106:149);c.restore();
    }
    c.restore();
    if(lit){
      const halo=c.createRadialGradient(256,360,0,256,360,245);
      halo.addColorStop(0,'#ffdea4aa');halo.addColorStop(.46,'#ffb65c38');halo.addColorStop(1,'#ffbe7800');
      c.fillStyle=halo;c.fillRect(0,0,512,630);
    }
    const shade=c.createLinearGradient(0,0,0,896);
    for(const [t,a] of [[0,.78],[.22,.06],[.55,.03],[.68,.37],[.74,.17],[1,.77]])shade.addColorStop(t,'rgba(18,9,7,'+a+')');
    c.fillStyle=shade;c.fillRect(0,0,512,896);
  });
  texture.anisotropy=4;
  return new T.MeshStandardMaterial({map:texture,roughness:.48,emissiveMap:texture,emissive:lit?0xb99472:0x967d6a});
}

export function panelBay(group,M,lit){
  function box(w,h,d,m,x,y,z){
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);
    o.position.set(x,y,z);group.add(o);
  }
  const face=new T.Mesh(new T.PlaneGeometry(2,3.4),lit?M.warmPanel:M.panel);
  face.position.set(0,1.7,.019);group.add(face);
  box(2,.17,.07,M.onyx,0,.085,.035);
  box(2,.075,.09,M.wood,0,1.11,.045);
  box(2,.018,.1,M.gilding,0,1.15,.05);
  box(2,.12,.1,M.wood,0,3.29,.05);
  if(!lit)return;
  box(.14,.46,.075,M.gilding,0,1.94,.07);
  box(.055,.058,.19,M.gilding,0,1.81,.16);
  for(const s of [-1,0,1]){
    const h=s?.24:.36;
    box(.062,h,.079,M.frost,s*.073,1.85+h/2,.222);
    box(.071,.034,.09,M.gilding,s*.073,1.85+h,.222);
  }
  box(.24,.055,.12,M.gilding,0,1.846,.222);
}

// 同一个窗洞投影函数供椅排、地毯与地面调用。米制坐标以厅西北角为原点。
export function westLight(u,v,height=0){
  const phase=v-.31*u+.28*height;
  const lane=Math.abs(phase-8*Math.round((phase-4)/8)-4);
  const half=Math.min(1,Math.max(0,(2.25-lane)*1.8));
  return half*(.34+.66*Math.min(1,lane*3))*Math.max(0,1-u/25);
}

// 在静态合并后按顶点烘焙，不增加逐帧灯光、采样或屏幕空间通道。
export function bakeSalonLight(geo,material){
  const p=geo.attributes.position,n=geo.attributes.normal;
  const colors=new Float32Array(p.count*3);
  const seat=material.userData.hall==='seat';
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)-34,v=p.getZ(i)-4,h=p.getY(i);
    const incident=.2+.8*Math.max(0,-n.getX(i)*.83+n.getY(i)*.47+n.getZ(i)*.2);
    const sun=westLight(u,v,h)*incident;
    const indirect=.55+.47*Math.min(1,h/.98)+.24*Math.max(0,1-u/14);
    const k=seat?2.45:1.04;
    colors[i*3]=indirect+sun*k;
    colors[i*3+1]=indirect+sun*k*.81;
    colors[i*3+2]=indirect+sun*k*.65;
  }
  geo.setAttribute('color',new T.BufferAttribute(colors,3));
}

// 带周期边界的多尺度色差，避免重复方向条纹
function fibers(size,seed){
  const values=new Float32Array(size*size);
  for(let n=4;n<=size;n*=2){
    const grid=new Float32Array(n*n);
    for(let i=0;i<grid.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      grid[i]=seed/4294967296-.5;
    }
    const step=size/n;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const i=Math.floor(x/step),j=Math.floor(y/step),k=(i+1)%n,l=(j+1)%n;
      const u=x%step/step,v=y%step/step;
      values[y*size+x]+=(1-v)*((1-u)*grid[j*n+i]+u*grid[j*n+k])+v*((1-u)*grid[l*n+i]+u*grid[l*n+k]);
    }
  }
  return values;
}

function harbor(){
  const paint=canvas(384,512,c=>{
    c.fillStyle='#e2cea0';c.fillRect(0,0,384,512);
    c.strokeStyle='#836238';c.lineWidth=4;c.strokeRect(17,19,350,474);
    c.save();c.beginPath();c.rect(30,34,324,440);c.clip();
    const sky=c.createLinearGradient(0,34,0,474);
    for(const [t,col] of [[0,'#274950'],[.6,'#edc486'],[.62,'#cc894a'],[1,'#213d47']])sky.addColorStop(t,col);
    c.fillStyle=sky;c.fillRect(0,0,384,512);
    c.fillStyle='#ffe0a2';c.beginPath();c.arc(241,201,57,0,7);c.fill();
    for(let i=0;i<22;i++){
      const x=14+i*18,h=45+Math.sin(i*19)*34+(i===5?120:0);
      c.fillStyle=i%2?'#253f42':'#71513d';c.fillRect(x,306-h,23,h);
      c.fillRect(x+4,291-h,15,16);c.fillRect(x+9,272-h,4,20);
      c.fillStyle='#dfb56b';
      for(let j=0;j<h-9;j+=11)c.fillRect(x+6,301-h+j,4,5);
    }
    for(let i=0;i<50;i++){
      c.fillStyle=i%2?'#e7b76b':'#9a6543';
      c.fillRect(218+Math.sin(i*32)*23,309+i*3,20+i*.84,2);
    }
    c.fillStyle='#182a30';c.beginPath();c.ellipse(177,129,86,18,-.17,0,7);c.fill();
    c.fillRect(171,141,33,10);
    c.beginPath();c.moveTo(117,131);c.lineTo(91,106);c.lineTo(91,167);c.fill();
    c.restore();
  });
  paint.anisotropy=4;
  return new T.MeshStandardMaterial({map:paint,emissiveMap:paint,emissive:0x938063,roughness:.71});
}

export function fittings(M){
  // 有方向的绒毛与深浅斑驳，纹理仅在拍卖厅使用
  const pile=canvas(256,256,c=>{
    const d=c.createImageData(256,256),grain=fibers(256,1928);
    for(let i=0;i<65536;i++){
      const n=209+grain[i]*23;
      d.data.set([n,n,n,255],i*4);
    }
    c.putImageData(d,0,0);
  });
  pile.repeat.set(2,2);pile.anisotropy=4;
  const velvet=new T.MeshStandardMaterial({color:0x5c2530,map:pile,roughness:.82,vertexColors:true,
    normalMap:M.fabric.normalMap,normalScale:new T.Vector2(.36,.36)});
  velvet.userData={box:true,hall:'seat'};
  velvet.onBeforeCompile=sh=>{
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      float nap=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=diffuseColor.rgb*.24+vec3(.115,.048,.036)*nap*nap;
      #include <opaque_fragment>`);
  };
  const gilding=M.brass.clone();
  gilding.roughness=.42;gilding.metalness=.6;gilding.color.setHex(0xb58849);
  // 细碎擦痕只影响粗糙度，不在高光上绘制固定白线
  const patina=canvas(256,256,c=>{
    c.fillStyle='#dedede';c.fillRect(0,0,256,256);
    for(let i=0;i<540;i++){
      const v=145+Math.floor(Math.random()*91);
      c.fillStyle='rgb('+v+','+v+','+v+')';
      c.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*54,.6);
    }
  });
  patina.colorSpace=T.NoColorSpace;gilding.roughnessMap=patina;gilding.roughness=.57;
  const frost=new T.MeshBasicMaterial({color:new T.Color(.92,.63,.31)});
  const label=new T.MeshStandardMaterial({map:canvas(256,128,c=>{
    c.fillStyle='#ddc298';c.fillRect(0,0,256,128);
    c.strokeStyle='#4b2615';c.lineWidth=4;c.strokeRect(7,7,242,114);
    c.fillStyle='#2d1810';c.textAlign='center';c.font='bold 34px serif';c.fillText('奥 瑞 莲',128,52);
    c.font='26px serif';c.fillText('秋 季 拍 卖 会',128,95);
  }),roughness:.53});
  const brocade=velvet.clone();
  brocade.color.setHex(0x642328);
  brocade.emissiveMap=pile;
  brocade.emissive.setHex(0x391412);
  brocade.roughness=.91;
  const enamel=M.bottleG.clone();
  enamel.color.setHex(0x34615d);enamel.metalness=.32;
  enamel.roughness=.21;enamel.envMapIntensity=1.5;
  const catalog=new T.MeshStandardMaterial({map:canvas(512,384,c=>{
    ['翡翠长颈瓶','红丝绒项链匣','海港暮色卷'].forEach((name,i)=>{
      const y=i*128;
      c.fillStyle='#bd914c';c.fillRect(0,y,512,128);
      c.strokeStyle='#48301e';c.lineWidth=4;c.strokeRect(7,y+7,498,114);
      c.fillStyle='#30190d';c.font='bold 54px serif';c.fillText('0'+(i+1),26,y+82);
      c.font='bold 44px serif';c.fillText(name,143,y+78);
    });
  }),metalness:.4,roughness:.48});
  const blackStone=M.onyx.clone();
  blackStone.map=canvas(512,512,c=>{
    const f=fibers(512,1932),ink=c.createImageData(512,512);
    for(let i=0;i<f.length;i++){
      const x=i%512,y=i>>9;
      const wave=Math.sin((x*2+y*3)*Math.PI/256+f[i]*.32);
      const vein=Math.max(0,1-Math.abs(wave)*13);
      const n=32+f[i]*9+vein*49;
      ink.data.set([n+vein*27,n-2,n-3-vein*12,255],i*4);
    }
    c.putImageData(ink,0,0);
  });
  blackStone.map.repeat.set(.36,.36);
  blackStone.emissiveMap=blackStone.map;
  blackStone.emissive.setHex(0xb7aa9e);
  blackStone.roughness=.38;blackStone.envMapIntensity=.46;
  blackStone.map.anisotropy=4;
  gilding.envMapIntensity=.58;
  gilding.emissive.setHex(0x261909);
  for(const mat of [blackStone,gilding,brocade]){
    mat.userData.hall='trim';mat.vertexColors=true;
  }
  // 玻璃棱边与暖白磨砂罩分开，保留灯笼框架的暗部
  const opal=new T.MeshStandardMaterial({color:0xd6ac76,roughness:.38,emissive:0xd6ac78});
  const plaster=new T.MeshStandardMaterial({color:0xd7cbb4,map:pile,roughness:.94,emissive:0x463b32});
  plaster.userData.box=true;
  return {painting:harbor(),velvet,gilding,frost,label,brocade,enamel,catalog,blackStone,opal,plaster,panel:wallPanel(false),warmPanel:wallPanel(true)};
}

export function salon(g,M,a,b,H){
  // 封闭墙体的上半部，入口与后排保持原净高
  const {gilding:gold,blackStone:onyx,wood,velvet,frost}=M;
  function put(geo,mat,x,y,z,rz=0){
    const m=new T.Mesh(geo,mat);
    m.position.set(x,y,z);m.rotation.z=rz;g.add(m);return m;
  }
  const box=(w,h,d,...args)=>put(new T.BoxGeometry(w,h,d),...args);
  const drum=(r,h,...args)=>put(new T.CylinderGeometry(r,r,h,12),...args);
  box(a*2,H-3.4,.15,wood,0,(H+3.4)/2,b-.075);
  box(.12,H-3.4,2*b,wood,-a+.064,(H+3.4)/2,0);
  box(2*a,.68,.3,wood,0,H-.34,-b+.15);
  for(let j=-5;j<=4;j++)box(.085,H,.15,gold,j*2+1,H/2,-b+.12);
  // 西侧深窗、金色窗楣、纵向窗棂
  for(let i=0;i<=7;i++){
    const z=-b+i*4;
    box(.32,8,.28,wood,-a+.33,4,z);
    box(.05,7.85,.055,gold,-a+.506,4,z);
    for(const s of [-1,1])for(let j=0;j<3;j++){
      if((!i&&s<0)||(i===7&&s>0))continue;
      box(.055,.92,.05,gold,-a+.39,7.52-j*.25,z+s*(.44+j*.22));
      box(.055,.05,.62,gold,-a+.39,7.1-j*.25,z+s*(.26+j*.22));
    }
  }
  // 东侧挑台及拱券，室内二层不参与寻路
  for(const [h,y,m] of [[.42,3.55,wood],[.09,3.34,gold],[.12,3.83,gold],[.022,3.42,gold]])
    box(2.94,h,2*b,m,a-1.47,y,0);
  for(let j=0;j<7;j++){
    const z=-b+2+j*4;
    box(.25,4.7,3.89,M.dark,a-.33,6.2,z);
    for(let i=-5;i<=5;i++)box(.19,3.6,.33,velvet,a-.57+.077*Math.cos(i*2),5.87,z+i*.3);
    for(const s of [-1,1]){
      box(.52,3.1,.22,onyx,a-2.45,5.17,z+s*1.83);
      box(.05,3.1,.05,gold,a-2.73,5.17,z+s*1.81);
    }
    for(let i=0;i<16;i++){
      const t=(i+.5)*Math.PI/16;
      const stone=box(.48,.25,.385,i===7||i===8?gold:onyx,a-2.47,6.68+1.79*Math.sin(t),z+1.79*Math.cos(t));
      stone.rotation.x=Math.PI/2-t;
    }
    box(.12,.09,4,gold,a-2.82,4.79,z);
    for(let i=0;i<8;i++){
      const p=z-1.75+i*.5;
      box(.05,.97,.04,gold,a-2.82,4.32,p);
      for(const s of [-1,1])box(.04,.51,.025,gold,a-2.82,4.32,p+s*.12).rotation.x=s*.51;
    }
  }
  // 四层凹入式灯槽，使用暗边把发光面隔开
  for(const z of [-8,0,8]){
    box(13.9,.13,7.95,M.plaster,0,H-.075,z);
    for(const [i,m] of [wood,gold,M.opal,M.plaster,gold].entries()){
      const w=13.8-i*.44,d=7.98-i*.44,y=H-.66+i*.114;
      for(const s of [-1,1]){
        box(w,.15,.23,m,0,y,z+s*d/2);
        box(.23,.15,d,m,s*w/2,y,z);
      }
    }
    drum(.64,.12,gold,0,H-.19,z);
    drum(.46,.13,wood,0,H-.29,z);
    drum(.051,2.1,gold,0,H-1.34,z);
    for(const [tier,rad] of [1.32,1.04,.74,.43].entries()){
      const y=H-2.43-tier*.29;
      drum(rad+.02,.08,gold,0,y,z);
      drum(rad-.1,.28,M.opal,0,y-.16,z);
      drum(rad,.039,gold,0,y-.305,z);
      const n=36-6*tier;
      for(let j=0;j<n;j++){
        const t=j*Math.PI*2/n;
        const crystal=box(rad*5/n,.29+.11*(j%2),.086,j%3?frost:gold,rad*.96*Math.sin(t),y-.19,z+rad*.96*Math.cos(t));
        crystal.rotation.y=t;
      }
    }
    drum(.19,.28,gold,0,H-3.7,z);
  }
  // 柱间嵌套的扇形浮雕
  for(const z of [-11,-3,5,11])for(const s of [-1,1]){
    const x=s*8;
    for(const y of [2.78,5.08,7.56])for(let i=-4;i<=4;i++){
      const t=i*.146;
      box(.032,.42,.04,gold,x+.27*Math.sin(t),y+.27*Math.cos(t),z+.608,-t);
    }
  }
  // 柱间壁灯，利用原有泛光，不额外分配点光
  for(const s of [-1,1])for(const z of [-11,-3,5,11]){
    const x=s*8;
    box(.19,.62,.06,gold,x,2.24,z+.64);
    for(const j of [-1,0,1]){
      const h=j?.35:.51;
      drum(.054,h,frost,x+j*.122,2.15+h*.5,z+.727);
      drum(.062,.066,gold,x+j*.122,2.12,z+.727);
    }
  }
  // 拉开的深红幕布，收腰处用黄铜束带
  for(const s of [-1,1]){
    // 连续布面在束腰处收紧，襟边与铜绳共用同一条曲线
    const point=(u,y)=>{
      const pinch=Math.exp(-((y-2.55)**2)/3.2);
      const edge=4.04+1.23*pinch+.72*(1-y/8.65);
      const phase=u*26*Math.PI+.59*Math.sin(u*19+y*.34);
      return new T.Vector3(s*(edge+(10.94-edge)*u),y,-b+.63+(.156-.068*pinch)*Math.cos(phase));
    };
    const cloth=new T.PlaneGeometry(1,1,104,28);
    const pos=cloth.attributes.position,uv=cloth.attributes.uv;
    for(let i=0;i<pos.count;i++){
      const p=point(s>0?uv.getX(i):1-uv.getX(i),uv.getY(i)*8.65);
      pos.setXYZ(i,p.x,p.y,p.z);
    }
    cloth.computeVertexNormals();
    put(cloth,M.brocade,0,0,0);
    const cord=Array.from({length:25},(_,j)=>{
      const p=point(j/24,2.6-.24*Math.sin(j*Math.PI/24));p.z=-b+.754;return p;
    });
    put(new T.TubeGeometry(new T.CatmullRomCurve3(cord),28,.039,6),gold,0,0,0);
    const hem=Array.from({length:23},(_,j)=>point(0,j*8.65/22));
    put(new T.TubeGeometry(new T.CatmullRomCurve3(hem),34,.026,6),gold,0,0,0);
    for(let j=0;j<4;j++){
      const x=s*(4.64-j*.42);
      box(.07,1.45,.07,gold,x,7.68-j*.36,-b+.46);
      box(.94,.07,.07,gold,x,6.99-j*.36,-b+.46);
    }
  }
  // 从台口延伸到窗台的台阶，深色踏面和细金属压边
  for(let j=0;j<3;j++){
    const w=9-j*.42,d=1.99-j*.23;
    box(w,.089,d,j===2?wood:onyx,0,.26+j*.089,-b+d/2);
    box(w,.016,.026,gold,0,.284+j*.089,-b+d+.008);
  }
  for(const s of [-1,1]){
    const x=s*3.59;
    box(.91,1,.91,onyx,x,.96,-b+1.16);
    box(1,.084,1,gold,x,1.49,-b+1.16);
    const urn=put(new T.LatheGeometry([[.16,0],[.12,.16],[.27,.39],[.29,.57],[.11,.76],[.16,.85]].map(v=>new T.Vector2(...v)),24),M.enamel,x,1.54,-b+1.16);
    for(const dy of [.04,.84])drum(.164,.03,gold,x,urn.position.y+dy,-b+1.16);
  }
  // 两侧为贴地石材镶边，保留玩家活动净空
  for(const s of [-1,1]){
    box(.34,.008,2*b,onyx,s*1.34,.005,0);
    box(.03,.012,2*b,gold,s*1.19,.007,0);
  }
}

// 入射光、窗棂投影和软接触阴影在生成时烘到一张普通画布
export function aisle(){
  const map=canvas(256,2048,c=>{
    const w=256,h=2048;
    c.fillStyle='#571f26';c.fillRect(0,0,w,h);
    c.strokeStyle='#926744';c.lineWidth=2;
    for(let y=-128;y<h+128;y+=128){
      c.save();c.translate(128,y);c.scale(1,.666);
      for(const r of [55,64,108,116]){
        c.beginPath();c.moveTo(-r,0);c.lineTo(0,r);c.lineTo(r,0);c.lineTo(0,-r);c.closePath();c.stroke();
      }
      c.restore();
    }
    c.fillStyle='#875c39';
    for(const x of [6,10,26,30,226,230,246,250])c.fillRect(x,0,2,h);
    for(const x of [18,238])for(let y=0;y<h;y+=24)c.strokeRect(x-4,y,8,17);
    const data=c.getImageData(0,0,w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const sunlight=westLight(9.82+2.36*x/w,27.8-27.6*y/h);
      const gain=(.64+sunlight*1.03)*(1+.11*Math.sin(x*271+y*377));
      const p=(y*w+x)*4;
      for(let k=0;k<3;k++)data.data[p+k]*=gain;
    }
    c.putImageData(data,0,0);
  });
  map.anisotropy=8;
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x362827,roughness:.92});
}
