# GOLDEN HOUR · 撤离行动（搜打撤）

涉及美术、场景和渲染时，先阅读 [团队美术评审](ART_REVIEW.md)，按同机位对照和验收规则执行。

浏览器 3D 搜打撤游戏。Three.js + 原生 JS，无图片/模型/音频素材，全部代码生成。

## 命令
- `npm install` 首次安装
- `npm run dev` 开发服务器 http://localhost:5173 ，改代码后刷新浏览器
- `npm run build` 生成发布版：`index.html` + `dist/game.js`（这两个文件就是完整游戏）

## 结构
- `src/data.js` 物品、武器、容器掉落表、敌人、商人货架——平衡性调整都在这里
- `src/inventory.js` 格子背包逻辑（放置、叠加、找空位、掉落生成）
- `src/profile.js` 存档（localStorage）、配装、保底装备
- `src/raid/map.js` 随机楼层生成（BSP 房间 + 走廊）、网格射线、A* 寻路
- `src/raid/render.js` 场景搭建（墙、地面、家具、容器、窗外夕阳、敌人模型）
- `src/raid/enemy.js` 敌人 AI（巡逻/起疑/交火/追击/搜索）
- `src/raid/raid.js` 一局的主逻辑（移动、射击、搜刮、治疗、撤离）
- `src/ui/hud.js` 局内 HUD；`src/ui/grid-ui.js` 背包拖拽界面；`src/ui/screens.js` 局外与菜单
- `src/audio.js` WebAudio 合成音效
- `src/style.css` 全部样式（构建时内联进 index.html）

## 约定
- 地图单位：1 格 = 2 米（`CELL`），网格值 0 地面 / 1 墙 / 2 高障碍 / 3 低障碍
- 玩家朝向 yaw：前方 = (-sin yaw, -cos yaw)；敌人朝向：前方 = (sin yaw, cos yaw)
- 存档 key：`gh-extract-save-v1`；改动存档结构时在 `profile.js` 的 `sanitize` 里做兼容
- 界面文字用中文；1rem = 1080p 下 10px，界面随窗口缩放
- 调试：控制台里 `__app.raid` 是当前这局，`__app.raid.teleport(x, z)` 可传送
