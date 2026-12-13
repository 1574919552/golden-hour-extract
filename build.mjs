// 构建：把 src/ 打包成 dist/game.js，并把样式内联进 index.html
// 用法：npm run build（发布版） / npm run dev（边改边看）
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const dev = process.argv.includes('--dev');
const html = () => readFileSync('src/index.html', 'utf8').replace('/*CSS*/', () => readFileSync('src/style.css', 'utf8'));
mkdirSync('dist', { recursive: true });
const opts = { entryPoints: ['src/main.js'], bundle: true, minify: !dev, sourcemap: dev, format: 'iife', target: 'es2020', outfile: 'dist/game.js', legalComments: 'none' };

if (dev) {
  const ctx = await esbuild.context({ ...opts, plugins: [{ name: 'html', setup(b) { b.onEnd(() => writeFileSync('index.html', html())); } }] });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: '.', port: 5173 });
  console.log(`开发服务器：http://localhost:${port}  （改代码后刷新浏览器即可）`);
} else {
  await esbuild.build(opts);
  writeFileSync('index.html', html());
  const kb = f => (readFileSync(f).length / 1024).toFixed(0) + ' KB';
  console.log('构建完成  dist/game.js', kb('dist/game.js'), ' index.html', kb('index.html'));
}
