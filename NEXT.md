# Folio（`st-folio`）交接文档

## 当前基线
- `main` 分支：`0.1.5-dev.1` 单文件 `index.js`（零 `chunks/`），已合入 4 层宿主主题隔离、透传开关与紧凑侧栏顶栏。
- `dev` 分支（`origin/dev`）：保留先前 M2–M4 草稿（`fdf4f3d`）。
- 门禁：`npm test` 64/64 通过、`npm run check` 零超限零警告、`npm run build` 构建成功。
- 诊断球：`DEV_QUICK_DIAG_BALL = true`（发正式版前关闭）。

## 已完成
- **4 层宿主主题 CSS 隔离**：默认「Folio 纸书模式」下无损挂起 `<style id="custom-style">`（`disabled = true`，不改写 `custom_css` 原值）并以极窄 `document.head` `{ childList: true }` 观察器维持 `#fl-stage-style` 置底；切回原生、开启透传或退出时 100% 还原。
- **全套 `--SmartTheme*` 接管与角色卡豁免**：`html.fl-paper-mode` 分明/暗两套强制接管 `--SmartTheme*` 与 `--white20a..70a`；接管 `#chat .mes`、`.mes_text`、`q`、`em`、`#send_form`、`#send_textarea` 并彻底禁用 `#chat/#send_form/.mes` 的 `backdrop-filter`；豁免 `[style]`、`details`、`table` 与 `iframe { color-scheme: only light; }`。
- **透传开关**：调色盘新增「透传外部酒馆美化」（默认关），开启后恢复 `#custom-style` 并移除 `html.fl-paper-mode`。
- **侧栏去 Logo 与桌面折叠**：移除左上角 `.fl-logo` 大号 `Folio` 图标标题，改为紧凑人设切换 + 快捷搜卡 + 桌面收起/展开侧栏按钮；同步清理 `shell.js`/`reading.js` 死代码。
- **保留原生功能与遗留 Bug 复核**：阅读顶栏直达 `世界书 / 预设 / API / 人设`、工作台 `×`/`Esc`/遮罩关闭与 Tab 高度、Hero 无断层与首字修复、暗色弹窗高不透明底全部保留并通过单测。

## 红线
- `src/` 单文件 `<= 600` 行；`src/core/` 零 DOM；禁用 `document.body` `subtree: true`；禁用 `#chat` 滚动区 `backdrop-filter`。
- 禁止改写 `power_user.custom_css` 原值；禁止在「我的」页底部之外增加跳原生按钮；聊天楼层选择器只用 `#chat .mes`。

## 阻塞
- 待真机（iOS TauriTavern & PC Chrome）复测暗色模式对比度、`#custom-style` 挂起/透传切换、侧栏收起展开与角色卡内嵌组件表现。

## 下一步
- 在手机 TauriTavern 拉取最新 `main` 实测纸书隔离与透传开关。
- 实测确认稳定后，按需决定下一阶段增强功能与工作台体验细节。
