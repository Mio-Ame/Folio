# Folio（`st-folio`）M1.5 交接文档

## 当前基线
- `main` 分支：干净的 **M1.5 界面精修与 10 项 P0 修复版**（`0.1.5-dev.1`，单文件 `index.js`，零 `chunks/` 风险）。
- `dev` 分支（`origin/dev`）：完整封存了先前已构建的 M2–M4 重型模块草稿（`fdf4f3d`），待界面验收满意后再按需分批合入。
- 门禁：`npm test` 54/54 通过、`npm run check` 退出码 0、`npm run build` 产出单文件 `dist/st-folio.zip`。
- dev 诊断悬浮球当前开启（`DEV_QUICK_DIAG_BALL = true`），便于 iOS TauriTavern 实测导出报告。

## 已完成（仅界面与 P0 修复）
- **P0-01 封面兜底**：立即带酒馆原生缩略图 `src`，后台并发 2 压 600px WebP 并含 JPEG 编码回退（保留 Tauri 同源缓存）。
- **P0-02 统计与净化**：落地 `content-purifier.js` 公共净化管线，`chat-counts.js` 复用并保持原口径与 `extra.token_count` 准确统计。
- **P0-03 零闪回原生酒馆**：新增轻量 `quick-controls.js`（预设/世界书/API/人设在 Folio 液态玻璃弹层内直接看/切），底部才留显式原生高级面板入口。
- **P0-04 系统栏适配**：`stage.js` 检测 TauriTavern 时给 `html`/`body` 挂 `.fl-tt-cover`、同步底色与 `theme-color` 并无参调用 `applyWindowBackdrop()`。
- **P0-05~P0-10 界面精修**：收纳坞过滤隐藏/`*_wand_container`/包装容器/英文 ID 并支持改名隐藏；iOS 左对齐与 `112px + safe-area` 留白；首页单列「最近在聊」与 3 非重复 KPI/7 日柱状图/年度手账；阅读页完整 Flex 输入胶囊与极简辅助条（重 Roll/插件收纳），隐藏阅读页 FAB；详情页安全 Markdown 渲染；书架 `12/24/36/48/60/全部` 自定义分页；调色盘三档材质一键切换（液态玻璃 / 轻磨砂 / 极简纸面）。

## 红线
- 当前阶段聚焦界面打磨，**不往 `main` 堆叠 M2–M4 重型插件模块**。
- `src/` 单文件 `<= 600` 行；`src/core/` 零 DOM；楼层选择器一律 `#chat .mes`；零全局裸标签 `!important`。
- 合入正式发布版前须关闭 `src/adapters/diag-ball.js` 的 `DEV_QUICK_DIAG_BALL`。

## 阻塞
- 尚待你在手机 iOS TauriTavern 上拉取最新 `main` 实测并反馈截图/诊断报告。

## 下一步
- 在手机 TauriTavern 更新 `Mio-Ame/Folio` `main` 分支，逐项核对 10 项 P0 与首页/书架/阅读页视觉细节。
- 发回截图或右下角「诊」悬浮球导出的诊断报告，继续按真机反馈精修界面。
- 待界面与基础阅读体验完全稳固后，再从 `dev`（`fdf4f3d`）按需挑出并逐步验收 M2–M4 模块。
