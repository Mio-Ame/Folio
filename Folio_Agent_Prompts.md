# Folio v2 编码 Agent 执行提示词手册

> **使用方式**：将 `Folio_Spec_v2.md` 放进仓库根目录（覆盖或替换旧版 `Folio_Spec.md`），按阶段把下方对应 Prompt 复制发给你的编码 Agent（如 Claude Code / Codex / Cursor）。每完成一个阶段，建议用文末的「只读审计 Prompt」跑一轮验收再进入下一阶段。

## Prompt 0：全局总控启动契约（首次开工或新开会话必贴）

```markdown
你现在是 SillyTavern / TauriTavern 扩展项目 **Folio（`st-folio`）** 的主程开发 Agent。
仓库地址：`https://github.com/Mio-Ame/Folio`
权威规格书：仓库根目录的 `Folio_Spec_v2.md`（一切设计、交互与工程边界以该文件为唯一真理源）。

在写任何代码前，请先执行 Phase 0 侦察：
1. 读取 `Folio_Spec_v2.md` 全文，并扫描当前仓库目录结构、现有代码行数与 `git rev-parse HEAD` 基线 commit SHA。
2. 严格遵守以下不可突破的硬红线：
   - 命名空间隔离：自建 DOM 一律 `.fl-` / `#fl-`，全局对象挂在 `window.__ST_FOLIO__`。
   - 兼容 TauriTavern 虚拟滚动：楼层选择器一律写 `#chat .mes`，严禁 `#chat > .mes`。
   - 零全局裸标签 `!important`，严禁破坏或 `remove()` 酒馆原生 `#top-bar` / `#chat` / `#send_form`。
   - 严禁在打开角色卡、API、世界书、预设、人设时调用 `suspend()` 退回原生酒馆。
   - 单文件行数红线：`src/` 下任何 `.js` / `.ts` / `.css` 文件理想 `150–350` 行，硬性上限 `600` 行，必须配套/运行 `scripts/check-file-size.mjs` 校验通过。
   - 所有进阶功能模块放进 `src/modules/`，通过 `ModuleRegistry` 走按需动态 `import()` 懒加载，关闭即零预加载、零 DOM 注入、零常驻监听。
   - iOS 低内存防护：重型大弹窗在触屏/iOS 端降级模糊半径，关闭弹窗或切后台立即释放大 JSON 快照。

完成侦察后，先输出一份简短的「当前代码现状 vs 本阶段目标」差异核对表，再直接按本阶段任务开始实现。
```

## Prompt 1：阶段一（M1.5）— 真机 P0 缺陷清零与常驻壳稳固

```markdown
请基于 `Folio_Spec_v2.md` 第 2、3、4 节，执行 **Milestone 1.5（M1 真机 P0 缺陷清零与底座稳固）**。不要提前堆砌 M2–M4 的重型功能，先把现有外壳和 10 项 P0 缺陷彻底修干净：

本阶段必须逐项交付并验证：
1. **书架封面加载（P0-01）**：`<img>` 渲染立刻带酒馆原生缩略图 `src` 兜底（优先 `getThumbnailUrl('avatar', id)`，兜底 `/thumbnail?type=avatar&file=...`），后台最大并发 2 压缩 600px WebP 存入 `coverCache`，禁止拦截 TauriTavern 非 http/https 协议。
2. **真实字数与 Token 统计（P0-02）**：落地 `src/core/content-purifier.js` 公共净化管线，过滤 `is_system`/隐藏楼层并剔除 `<think>` 及状态栏前端代码；Token 直读 `extra.token_count` 或 `getTokenCountAsync`；书架与统计列表默认展示当前活跃存档，角色详情单独列出全部分支合计。
3. **彻底禁止闪回原生酒馆（P0-03）**：移除进卡/点工具时的 `suspend()` 逻辑；进卡在 Folio 阅读主舞台内无缝嵌入原生 `#sheld`；保留「一键切回原生酒馆」与 `?fl_safe=1` 急救通道。
4. **TauriTavern 系统栏无缝适配（P0-04）**：检测 `window.__TAURI_RUNNING__` 时挂载 `.fl-tt-cover` 藏起 `#bg1` 并同步 `html`/`body` 底色，无参调用 `/scripts/window-backdrop.js` 的 `applyWindowBackdrop()`；退回原生时还原。
5. **插件收纳坞过滤（P0-05）**：严格过滤 `display: none`、`hidden`、零宽高节点与外层 `*_wand_container`，只提取真实可见可点击按钮，不暴露原始英文 DOM `id`。
6. **视觉与布局红线修复（P0-06 ~ P0-10）**：
   - 「我的」页所有列表项改为 iOS 左对齐 `justify-content: space-between`；
   - 首页「最近在聊」改为单列高信息密度列表（含存档名与完整最后一句摘录），KPI 改为「今日沉浸 / 连续陪伴 / 本月累计」，修复 Hero 摘录过短问题；
   - 阅读页底部输入胶囊补齐占位框、重 Roll 键、发送/停止键与快捷入口，阅读页隐藏全局右下角 FAB；
   - 角色详情页安全渲染/清洗 Markdown，禁止裸露 `###`、`---`；
   - 书架补齐自定义分页条（`12/24/36/48/60/全部` + 跳页），统计页右侧数值加 `white-space: nowrap` 并避让 FAB。
7. **底座基础设施**：落地 `src/core/event-bus.js`、`src/core/module-registry.js` 与 `scripts/check-file-size.mjs`。

完成后运行行数门禁与基础单测，汇报每项 P0 的修改文件与验证结果。
```

## Prompt 2：阶段二（M2）— 四合一工作台、环境快照、积木人设与「我的」页重构

```markdown
请基于 `Folio_Spec_v2.md` 第 4.5 节与第 5.1、5.2、5.4、5.6 节，执行 **Milestone 2**，重点实现“聊天时随时呼出、绝不退回我的页”的统一游玩中枢：

1. **统一工作台宿主（`src/views/workbenches/drawer-host.js`）**：
   - 支持从阅读页顶栏、首页快捷条和「我的」页呼出；移动端为液态玻璃半屏抽屉，桌面宽屏（`>= 1200px`）支持右侧停靠钉住。
   - 顶部横向 Tab 秒切：`环境快照 | 世界书(WO) | 预设 | API/Key池 | 积木人设`。每个工作台底部保留「打开酒馆原生高级面板」兜底入口。
2. **五合一环境快照（`src/modules/env-snapshot/`）**：
   - 打包记录预设及条目开关、全局/局部世界书开关、积木人设组合、API/Key 配置；支持一键切换、另存新快照，以及挂载到角色详情页的「本卡环境绑定」（进卡自动切、离卡还原，带防重入序号锁）。
3. **Worldbook Organizer 高频内核融入（`src/views/workbenches/worldbook/`）**：
   - 实现世界书分组、按角色名显示、一档多书、记忆书自动折叠、条目分组（含数据库控制项只读保护）、绿蓝灯批量切换与 15 步撤回栈。
4. **预设工作台 + API Key 池（`preset/` & `api/`）**：
   - 预设支持离线编辑、导入不切走当前对话预设、15 步撤回栈；API 支持多 Key 池备注、测活与快速顺延切换，双向同步酒馆原生 Connection Manager / TT `modelTarget`。
5. **积木式 User 人设（`persona/`）**：
   - 实现「核心底稿 + 常用词条积木库（可勾选开关）+ 仅本卡一句话覆写」，发送请求前实时拼装注入，不破坏原底稿、避免人设文件增殖。
6. **「我的」页 4 大玩家心智分组重构**：按 `酒馆核心 / 创作与分享 / 外观与美化 / 效率与收纳` 重排，严格 iOS 左对齐与四列宫格混排。

严格遵守单文件 `<= 600` 行并运行 `scripts/check-file-size.mjs` 通过。
```

## Prompt 3：阶段三（M3）— 阅读主舞台升级（划词原地改字 + 剧情管家）与 12 槽位实时调色盘

```markdown
请基于 `Folio_Spec_v2.md` 第 4.4、5.3、6.1 节，执行 **Milestone 3**：

1. **仿 iOS 划词悬浮菜单与原地改字（`src/views/reader/sel-menu.js` & `inline-edit.js`）**：
   - 划选楼层正文后弹出深色毛玻璃胶囊：`直接改字 | 复制 | 书摘 | 打码 | 批注`。
   - 原地改字弹窗仅展示选中句与前后半透明语境，保存后回写 `chat[i].mes` 并同步刷新显示与字数。
   - 必须实现上下文锚点消歧匹配（结合选区前后 15–25 字符定位）；若遇正则改写无法唯一映射，安全回退到带高亮定位的整楼编辑框，严禁破坏 HTML 状态栏与隐藏标签。
2. **剧情管家（`src/modules/plot-director/`，按需懒加载）**：
   - 独立导演侧聊框（只带入当前卡摘要与近期剧情梗概，严禁向主对话楼层写入 OOC）。
   - 可编辑阶段剧情线节点卡片（支持按风格生成或手动增改、勾选完成），选定「当前引导节点」后在主对话发送时以轻量临时指令注入，阅读页输入胶囊上方展示当前引导轻提示条。
3. **结构化分章目录与流畅渲染（`chapter-parser.js` & `perf-engine.js`）**：
   - 直读 `chat[i].mes` 提取状态栏章节，锚点永绑真实 `floorIndex`（兼容 TT 虚拟滚动）；落地动态楼层窗口（移动 24 / 桌面 60）与第 0 楼 `<style>` 锚点守护。
4. **半悬浮非阻塞实时调色盘 + 12+1 槽位 DIY（`floating-palette.js` & `src/theme/`）**：
   - 实现四档材质一键切换（`液态玻璃 / 轻磨砂 / 极简纸面 / 自定义`）、底部组件分类胶囊实时调节、基于 `Pie-FontManager` 二改的 `typography-engine.js`、`.folio-theme` 导出（含作者署名卡与托管正则联动）与 2,000+ 主题虚拟列表。

完成后运行 `scripts/check-file-size.mjs` 与核心单测，确保零全局 `!important` 泄漏。
```

## Prompt 4：阶段四（M4）— 创作分享工坊、WO 深度工坊懒加载与多线分屏

```markdown
请基于 `Folio_Spec_v2.md` 第 5.2、5.5、5.6 节，执行 **Milestone 4**（全部挂入 `ModuleRegistry` 走动态 `import()` 按需懒加载）：

1. **书摘 / Repo 打码工坊 + 纯净阅读 + 小说导出（`src/modules/excerpt-studio/`）**：
   - 复用 `content-purifier.js`；实现纯净阅读一键切换（隐藏顶底栏与输入框）、TXT/Markdown/EPUB 小说导出。
   - 实现多套分享模板（经典手札 / 日历 / 社媒截图 / 书单 Ledger）+ 内置 Repo 一键打码（隐藏 User 名、自定义敏感词脱敏、手动涂抹遮罩）并导出高清 PNG。
2. **WO 深度工坊懒加载模块（`src/modules/wo-advanced/`）**：
   - 实现双栏缝合与对比（内存草稿单次写回）、角色卡更新换卡差异对比与双向迁移（独占旧书默认原位覆盖，共用旧书强制另存保护）、流式去重与安全改绑（先校验改绑成功再删原书）；关闭弹窗或切后台立即释放大 JSON 缓存。
3. **多线分屏剧场（`src/modules/multi-pane/`）**：
   - PC 宽屏（`>= 1024px`）支持左右双栏分屏看不同角色；移动端阅读页顶部提供可折叠多标签胶囊条秒切 2–4 个角色。
   - 提供「极速并发」与「兼容队列」两种后台生成模式，并在 UI 明确提示重型前台 DOM 状态栏脚本建议使用兼容队列。
4. **模块总开关与外部插件共存探测**：在「我的 → 效率与收纳」提供全量模块开关面板与外部插件接管/退让引导。

完成后执行全量 `check-file-size.mjs` 检查与 `build-dual.mjs` 双形态构建验证。
```

## Prompt 5：每阶段完成后的「只读深度审计」提示词

```markdown
请作为只读代码审计 Agent，对照 `Folio_Spec_v2.md` 对当前仓库做一轮全库深度审计（本轮禁止修改任何文件）：

重点检查以下红线并按 **P0（阻断）/ P1（高优）/ P2（建议）** 输出报告：
1. 任意 `src/` 文件是否超过 600 行，或 `src/core/` 是否非法直接操作了 DOM。
2. 是否存在全局裸标签 `!important`、`#chat > .mes`、删除酒馆原生节点或调用 `suspend()` 退回原生酒馆的残留代码。
3. 进阶模块（`src/modules/`）是否真正做到关闭时零预加载、零 DOM 注入、零常驻监听，关闭大弹窗是否释放了内存快照。
4. 划词改字是否具备上下文消歧与回退保护，是否可能破坏 HTML 状态栏或隐藏标签。
5. iOS TauriTavern 兼容性：系统栏适配、底部安全留白、右侧数值防遮挡、防软键盘乱弹护盾、封面原生兜底 `src` 是否完备。

只输出定位到具体文件路径与行号的审计报告，不要自行改代码。
```
