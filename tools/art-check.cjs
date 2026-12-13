// 项目外安装 playwright-core，通过 NODE_PATH 加载。使用隔离浏览器，不读玩家存档。
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const label = process.argv[2] || 'check';
if (!/^[a-z0-9_-]+$/i.test(label)) throw Error('请使用简短的英文版本名');
const out = path.join('shots',label);
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu']});
  try {
    const page=await browser.newPage({viewport:{width:1920,height:1080}});
    const fail=e=>{console.error(e);process.exitCode=1;};
    page.on('pageerror',fail);
    page.on('console',m=>{if(m.type()==='error')fail(m.text());});
    await page.addInitScript(()=>{
      let seed=719;
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    });
    // 只在隔离测试浏览器内固定地形种子，不修改磁盘上的发布包。
    await page.route('**/dist/game.js',route=>{
      const js=fs.readFileSync('dist/game.js','utf8');
      const body=js.replace('this.seed=Math.random()*1e9|0','this.seed=830875091');
      return route.fulfill({contentType:'application/javascript',body});
    });
    await page.goto(pathToFileURL(path.resolve('index.html')).href);
    await page.waitForFunction(()=>window.__app?.menu);
    await page.evaluate(()=>{__app.selectedMap='solstice';__app.startRaid();});
    await page.waitForFunction(()=>__app.raid);
    const report=await page.evaluate(()=>{
      const a=__app,r=a.raid,gl=a.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
      a.screens.mode='pause';
      let lights=0;
      for(const scene of [r.scene,r.vmx.scene])scene.traverse(o=>{if(o.isPointLight)lights++;});
      return {gpu:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),seed:r.seed,lights,width:gl.drawingBufferWidth};
    });
    if(report.seed!==830875091)throw Error('地形种子未锁定');
    if(report.lights>4||report.width!==1920)fail('点光或分辨率不符');
    for(const [name,...pose] of [['axis',45,29,0,.08],['gallery',38.6,26,-.46,.17],['lots',38.8,11.3,.73,-.17],['stage',45,11,0,.04]]){
      const jpg=await page.evaluate(([x,z,yaw,pitch])=>{
        const a=__app,r=a.raid;
        r.teleport(x,z,yaw);r.player.pitch=pitch;r.pool.update(x,z);
        for(let i=0;i<60;i++)r.updateCamera(1/60);
        a.post.render(r,true);
        return a.renderer.domElement.toDataURL('image/jpeg',.95).split(',')[1];
      },pose);
      fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(jpg,'base64'));
    }
    if(!process.argv.includes('--still')) Object.assign(report,await page.evaluate(async()=>{
      const a=__app,r=a.raid,t=[];
      a.screens.mode='qa';a.screens.root.style.display='none';
      for(let i=0;i<961;i++){
        const now=await new Promise(requestAnimationFrame);
        if(i>=360)t.push(now);
        r.player.hp=100;r.teleport(45,26+3*Math.cos(i/92),.18*Math.sin(i/35));r.player.pitch=.08;
      }
      const d=t.slice(1).map((v,i)=>v-t[i]).sort((a,b)=>a-b);
      return {fps:600000/(t[600]-t[0]),p95:d[569],max:d[599],slow:d.filter(x=>x>25).length,ended:r.ended,error:a.renderer.getContext().getError()};
    }));
    if(report.error||report.ended)fail('采样无效');
    const verdict=process.exitCode?'检查失败':!report.fps?'仅预览':
      !String(report.gpu).includes('GTX 1650')?'待目标机复测':
      report.fps<59.5||report.p95>17?'性能返工':report.slow?'慢帧待复测':'性能通过';
    report.verdict=verdict;
    console.log(report);
    fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(report,null,2));
    if(verdict==='性能返工')process.exitCode=1;
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
