// 奥瑞莲主厅。局部原点为中轴中心，北侧为讲台，东侧为装饰性包厢。
import * as T from 'three';
import { wrapTex } from './proctex.js';

function canvas(w,h,draw){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;draw(c.getContext('2d'));
  return wrapTex(c,1,true);
}

export function fittings(M){
  const velvet=new T.MeshStandardMaterial({color:0x481620,roughness:.82,
    normalMap:M.fabric.normalMap,normalScale:new T.Vector2(.36,.36)});
  velvet.onBeforeCompile=sh=>{
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      float nap=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=vec3(.017,.003,.004)+vec3(.07,.028,.022)*nap*nap;
      #include <opaque_fragment>`);
  };
  const gilding=M.brass.clone();
  gilding.roughness=.42;gilding.metalness=.73;gilding.color.setHex(0xb58849);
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
  const frost=new T.MeshBasicMaterial({color:new T.Color(1.48,1.02,.52)});
  const label=new T.MeshStandardMaterial({map:canvas(256,128,c=>{
    c.fillStyle='#ddc298';c.fillRect(0,0,256,128);
    c.strokeStyle='#4b2615';c.lineWidth=4;c.strokeRect(7,7,242,114);
    c.fillStyle='#2d1810';c.textAlign='center';c.font='bold 34px serif';c.fillText('奥 瑞 莲',128,52);
    c.font='26px serif';c.fillText('秋 季 拍 卖 会',128,95);
  }),roughness:.53});
  const brocade=velvet.clone();
  brocade.color.setHex(0x49191e);
  brocade.roughness=.91;
  const enamel=M.bottleG.clone();
  enamel.color.setHex(0x34615d);enamel.metalness=.32;
  enamel.roughness=.21;enamel.envMapIntensity=1.5;
  const catalog=new T.MeshStandardMaterial({map:canvas(512,384,c=>{
    ['翡翠长颈瓶','红丝绒项链匣','春日卷轴'].forEach((name,i)=>{
      const y=i*128;
      c.fillStyle='#bd914c';c.fillRect(0,y,512,128);
      c.strokeStyle='#48301e';c.lineWidth=4;c.strokeRect(7,y+7,498,114);
      c.fillStyle='#30190d';c.font='bold 54px serif';c.fillText('0'+(i+1),26,y+82);
      c.font='bold 44px serif';c.fillText(name,143,y+78);
    });
  }),metalness:.4,roughness:.48});
  return {velvet,gilding,frost,label,brocade,enamel,catalog};
}

export function salon(g,M,a,b,H){
  // 封闭墙体的上半部，入口与后排保持原净高
  const {gilding:gold,onyx,wood,velvet,frost}=M;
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
  for(const [h,y,m] of [[.42,3.55,wood],[.09,3.34,gold],[.12,3.83,gold],[.055,3.42,frost]])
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
    box(13.9,.13,7.95,M.cream,0,H-.075,z);
    for(const [i,m] of [wood,gold,frost,M.cream,gold].entries()){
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
      drum(rad-.1,.28,M.back,0,y-.16,z);
      const n=36-6*tier;
      for(let j=0;j<n;j++){
        const t=j*Math.PI*2/n;
        const crystal=box(rad*5/n,.29+.11*(j%2),.086,j%3?frost:M.shade,rad*.96*Math.sin(t),y-.19,z+rad*.96*Math.cos(t));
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
    box(5.1,8.7,.1,M.brocade,s*8.45,4.35,-b+.19);
    for(let i=0;i<15;i++){
      const x=5.11+i*.344;
      const fold=drum(.253,8.78,M.brocade,s*x,4.26,-b+.52+.117*Math.cos(i*2));
      fold.rotation.z=s*.16;
      box(.357,.092,.032,gold,s*(x+.27),2.6,-b+.798+.117*Math.cos(i*2));
    }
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
      const phase=(y-x*.125+160)%303;
      const sunlight=Math.max(0,Math.min(1,(86-Math.abs(phase-141))/25))*(.62+.38*Math.min(1,Math.abs(phase-138)/11));
      const gain=(.63+sunlight*.52)*(1+.11*Math.sin(x*271+y*377));
      const p=(y*w+x)*4;
      for(let k=0;k<3;k++)data.data[p+k]*=gain;
    }
    c.putImageData(data,0,0);
  });
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x362827,roughness:.92});
}
