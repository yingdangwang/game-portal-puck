# 游匣装修工坊 · game-portal-puck

基于 [`@puckeditor/core`](https://github.com/puckeditor/puck)（原 `@measured/puck`，MIT 开源）打造的游戏门户模块化可视化装修面板。

## 核心体验

- **左栏（模块库）**：按「焦点展示」「游戏与评测」「内容与视频」分类，内置 7 套开箱即用的业务积木：
  1. **公告条**（活动 / 维护 / 更新 / 福利徽章、紧凑与标准密度）
  2. **大图轮播海报**（左右切换、指示器、自动轮播开关、16:9 / 21:9 / 3:4）
  3. **小游戏卡片墙**（2 / 3 / 4 / 5 列切换、16:9 / 3:4 / 1:1 比例、条目动态增删与排序）
  4. **网游深度评测卡**（杂志横排 / 多列卡片、评分徽章、亮点与待改进）
  5. **图文资讯流**（头条 + 列表 / 多列图文网格）
  6. **视频预告栏**（点击弹窗播放，支持嵌入 YouTube / Bilibili 播放器链接）
  7. **分栏横幅**（双栏 / 三栏、图底文字叠加 / 左图右文分栏）
- **中栏（实时画布）**：支持拖拽添加与排序、撤销/重做（`Ctrl+Z` / `Ctrl+Shift+Z`）、一键切换 **桌面 (1280px) / 平板 (768px) / 手机 (375px) / 自适应** 视口预览。
- **右栏（属性装修面板）**：选中任意模块自动渲染配置项，包含列数、封面比例、圆角大小（`0 / 8 / 14 / 22px`）、5 套精选主题色调色板、本地封面图拖拽上传（自动压缩存入本地存储）+ URL 输入 + 内置素材快选，以及数组条目增删排序。
- **整页预览与数据持久化**：支持一键切换 `<Render>` 纯净整页预览、本地草稿自动保存、JSON 布局导出/导入及恢复默认模板。

## 技术栈

- React 19 + TypeScript + Vite 8
- `@puckeditor/core`（Puck 最新官方包名，MIT License）
- `lucide-react` 图标库
- 原生 Vanilla CSS 设计系统（无 TailwindCSS 依赖）

## 本地开发与构建

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## GitHub Pages 自动部署

仓库已内置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，并将 `vite.config.ts` 的 `base` 设为 `'./'`，推送至 `main` 分支后在 GitHub 仓库的 **Settings → Pages → Source** 中选择 **GitHub Actions** 即可自动构建并上线。
