# Folio（`st-folio`）M1.5 交接文档

## 当前基线
- `main` 分支：M1.5 **6 项专项返工修复版**（`0.1.5-dev.1`，单文件 `index.js`，零 `chunks/`）。
- `dev` 分支（`origin/dev`）：保留先前 M2–M4 草稿（`fdf4f3d`）。
- 门禁：`npm test` 60/60 通过、`npm run check` 零超限零警告、`npm run build` 单文件构建成功。
- 诊断球：`DEV_QUICK_DIAG_BALL = true`（发正式版前关闭）。

## 已完成（6 项专项返工）
- **1. 真可读写 5 Tab 工作台 + 唯一原生急救出口**：删掉「对话快捷控制」二级菜单与全部原生跳转按钮，只在「我的」页最底部保留唯一「切回原生酒馆」。阅读页控制键一步直开 `世界书 | 预设 | API | 人设 | 快照` 工作台，API（接口类型/Base URL/多 Key/模型拉取切换/连接）与世界书（角色书+全局书开关、全部条目展开编辑正文/关键词/绿蓝灯/位置/深度并写回原生）100% 闭环。
- **2. 性能彻底整改**：剥离 `#chat` 滚动区与列表卡片的 `backdrop-filter`；默认模糊半径降至 `14px` / `saturate(130%)`；移除 `.fl-halo` 实时大半径 `filter: blur(54px)` 改为纯 CSS 渐变；`.fl-card`/`.fl-recent-item`/`#chat` 加 `contain: layout style`；切页/恢复改用 `refreshActive()` 替代全库 `refreshCounts()`；`dockTargets()` 缓存结果避免每次重绘强制重排。
- **3. Hero 按钮对称**：`继续对话 →` 与 `角色详情` 统一 `42px` 等高、`border-radius: 999px`、居中对齐与移动端等宽；同时修复 `modals.css` 残留的 `.fl-profile .fl-line` 居中覆盖规则。
- **4. 拦截原生欢迎页**：新增 `welcome-guard.js`（仅 `#chat` `childList` + rAF 节流）及 CSS 隐藏 `.welcomePanel` 与 `#option_close_chat`，无活跃角色或关闭聊天时平滑退回 Folio 书架。
- **5. 重做插件收纳坞**：折叠态 `#extensionsMenu > *` 正常采集，并采集 `document.body` 角落真实可见第三方悬浮入口（排除 Folio），支持一键触发与可逆「隐藏原生浮标」。

## 红线
- `src/` 单文件 `<= 600` 行（无 450 行警告）；`src/core/` 零 DOM；禁用 `document.body` `subtree: true` 观察器；禁用 `#chat` 滚动区 `backdrop-filter`。
- 禁止在「我的」页底部之外增加跳原生按钮。

## 阻塞
- 待真机（iOS TauriTavern & PC Chrome）复核滚动流畅度、API/世界书读写闭环与插件收纳效果。

## 下一步
- 在手机 TauriTavern 拉取最新 `main` 复测上述 6 项修复并反馈截图或诊断报告。
- 界面与流畅度确认稳固后，再按需规划下一步功能。
