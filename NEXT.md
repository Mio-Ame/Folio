# Folio（`st-folio`）v2 交接文档

## 当前基线
- 仓库分支：`dev`（基于 `main` 基线 `bedd5222e3b3a4c5477dc611edf94d5c9b5de52e`）。
- 当前版本：`0.2.0-dev.1`（dev 分支保留诊断悬浮球，合入 `main` 前置 `DEV_QUICK_DIAG_BALL = false`）。
- 门禁状态：`npm test` 69/69 通过、`npm run check` 零超限（单文件最高 384 行）、`npm run build` 产出 `dist/st-folio.zip`（含 8 个按需懒加载 chunk）。
- 规格依据：`Folio_Spec_V2.md` & `Folio_Agent_Prompts.md`（未改动原文件）。

## 已完成
- **M1.5 底座与 10 项 P0 清零**：落地 `event-bus` / `module-registry` / `content-purifier` / `tracker` / `diagnostics` / `db` v2 分表；修复封面原生兜底与 WebP→JPEG 编码回退、TT 系统栏 `.fl-tt-cover` + 无参 `applyWindowBackdrop()`、收纳坞隐藏/容器/`*_wand_container` 过滤、iOS 左对齐与安全留白、首页单列最近在聊与 3 KPI、输入胶囊完整布局、详情页安全 Markdown、书架自定义分页与阅读页隐藏 FAB。
- **M2 统一工作台与「我的」页 4 大分组**：`drawer-host`（移动半屏抽屉 / 桌面 `>=1200px` 右停靠）；五合一环境快照（防重入 `seqLock` + 单卡绑/还原）；世界书高频工作台（分组、按角色名、记忆书折叠、DB 控制项只读保护、15 步撤回）；离线隔离预设工作台；API/Key 池测活与顺延；积木式人设（底稿+积木+单卡覆写）。
- **M3 阅读主舞台升级与 12+1 调色盘**：`text-anchor` 原文锚点消歧与保护区校验、仿 iOS 划词悬浮菜单与原地改字（遇正则改写安全退回整楼编辑）；剧情管家独立导演侧聊与临时引导注入（绝不污染主楼层）；结构化分章目录与 `perf-engine` 动态楼层窗口 + 第 0 楼 `<style>` 锚点守护；非阻塞实时调色盘与 `.folio-theme`/FL2 分享码。
- **M4 懒加载工坊与共存探测**：`excerpt-studio`（6 模板海报 + 敏感词/涂抹打码 + 纯净阅读 + TXT/MD/EPUB 导出）、`wo-advanced`（内存草稿单次写回缝合、换卡独占覆盖/共用另存保护、流式查重与校验改绑后删）、`multi-pane`（PC 双栏 / 手机多标签 + 兼容队列/极速并发）以及内置模块总开关与外部扩展共存探测。

## 红线
- `src/` 单文件 `<= 600` 行；`src/core/` 严禁直接操作 DOM。
- 聊天楼层选择器一律 `#chat .mes`，禁 `#chat > .mes`；零全局裸标签 `!important`；禁删原生节点。
- 打开角色卡、工作台或工具严禁调用 `suspend()`；仅保留显式「一键切回原生酒馆」「打开原生高级面板」与 `?fl_safe=1`。
- `src/modules/` 关闭时零预加载、零 DOM 注入、零常驻监听；关窗与切后台立即释放大 JSON 缓存。
- 合入 `main` 前必须关闭 `src/adapters/diag-ball.js` 中的 `DEV_QUICK_DIAG_BALL`。

## 阻塞
- 本机未连接真实 iOS TauriTavern 与 SillyTavern 运行实例，真机渲染/软键盘/虚拟滚动与 `applyWindowBackdrop()` 联动尚待实机验收。

## 下一步
- 将 `dist/st-folio.zip` 导入测试酒馆（PC Chrome + iOS TauriTavern）按 Prompt 5 与 P0-01~P0-10 清单逐项真机验收。
- 验证 `chunks/*.js` 静态资源在 TauriTavern 自定义协议下的动态 `import()` 加载与 `window-backdrop.js` 效果。
- 验证划词原地改字、剧情管家静默侧聊、WO 换卡差异对比在真实复杂前端卡上的兼容性。
- 若发现问题，使用右下角 dev 诊断悬浮球导出脱敏 JSON 报告并回查 `trace`；全部通过后再置 `DEV_QUICK_DIAG_BALL = false` 并合入 `main`。
