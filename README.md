# Folio · 书架 v0.1.0

这是 M1 标准扩展，运行在 SillyTavern 里，读取当前用户的角色卡和存档。[M0 离线样板](https://github.com/Mio-Ame/Folio/raw/refs/heads/main/preview/visual-gate.html)使用演示数据。下载 HTML 后在浏览器打开即可体验界面。

## 安装与退出

先备份酒馆数据。在 SillyTavern 的「扩展」中选择「安装扩展」，粘贴下面的仓库地址，安装后刷新页面。仓库根目录已包含构建好的运行文件。

```text
https://github.com/Mio-Ame/Folio.git
```

如需手动安装，请选用以下步骤。两种方式只需选择一种。

1. [下载仓库 ZIP](https://github.com/Mio-Ame/Folio/archive/refs/heads/main.zip)，解压并将 Folio-main 文件夹改名为 st-folio，放进本机 SillyTavern 的 public/scripts/extensions/third-party/ 下。此路径对这个实例的所有用户生效。
2. 检查最终路径为 public/scripts/extensions/third-party/st-folio/manifest.json，旁边应有 index.js、style.css 和 assets。无需单独导入 CSS 或运行 npm。
3. 刷新酒馆页面，在扩展管理中确认「Folio · 书架」已启用。若已有其他界面外壳，建议只开启一个。
4. 在「书架」点角色，选择「继续对话」。进入原生聊天后，点右侧书本按钮返回。要完全退出本次加载的 Folio，在「我的」或调色盘里点「一键切回原生酒馆」。刷新后会再次加载。
5. 无法正常进入时，在酒馆地址末尾加 `?fl_safe=1` 后访问。已有查询参数时加 `&fl_safe=1`。可在原生扩展管理中停用 Folio，然后刷新。通过酒馆安装的扩展可从扩展管理中卸载。手动安装时只移除自己添加的 st-folio 文件夹。

iOS TauriTavern 的文件导入与实际显示尚待真机验证。

## M1 可以做什么

- 从首页、书架、统计、我的进入。桌面侧栏和窄屏底栏自适应。插件收纳坞可固定检测到的常用入口。支持明暗切换、强调色与隐藏调色盘。
- 在书架切换网格、流式、列表、仿真书脊。可调木架展示台、封面、列数、间距和角标。按角色名、作者、存档名搜索，按原生标签筛选。
- 长按或拖动自建分类调整顺序。支持下级分类、批量归类和收藏。卡片排序切换到「自定义」后可拖动卡片。收藏会修改真实酒馆星标。
- 空闲时分批读取存档并按角色累计字数和楼层。分支视为独立存档，共有内容会重复计入。首次扫描大书架需要时间。字数为估算，跳过系统消息、思考块和部分嵌入组件。
- 支持对已识别的同源聊天读取失败进行保护，阻止对应空档或只剩开场白的保存。若遇到提示，应刷新并检查原存档。此保护不能替代备份。
- 分类、图片、缩略图、存档名、统计和最近摘句保存在当前站点的 IndexedDB。扩展偏好由酒馆保存。清除浏览器站点数据或切换设备可能丢失本地分类和素材。Folio 不把角色或聊天上传到公开预览站。

本阶段沿用酒馆原生聊天、角色导入及管理界面。完整主题混搭和混传导入、沉浸阅读与笔记、游玩时长与年报、轻脚本构建分别留待 M2 至 M4。尚未验证所有第三方外壳或悬浮按钮的兼容性。

## 开发与复测

在源码包根目录使用 Node.js 22.13+，建议使用当前 LTS。

```sh
npm ci
npm test
npm run check
npm run build
```

- src/extension.js 管理生命周期、互斥和安全模式。src/core 放状态、桥接、缓存和保护逻辑，src/adapters 隔离浏览器与宿主接口。
- src/views/bookshelf 放分类、拖动、虚拟列表和设置。样式在 src/styles 下，运行时只装入 Folio 的 Shadow DOM。
- scripts/build-dual.mjs 生成根目录 index.js、style.css、dist/st-folio/ 和 dist/st-folio.zip。根目录的两个构建文件无需手改。preview/source 和 build.mjs 生成独立的 preview/visual-gate.html。样板数据不会打入扩展。
- 测试使用模拟接口和内存数据库。集成验证应使用隔离的酒馆测试账户。分别在桌面和窄屏切换四视图，搜索、批量归类、进入聊天再返回，双向点击星标并刷新检查，最后检查退出后原生界面及 fl_safe 参数。
- 本版联调环境为 SillyTavern 1.20.1 和 Chromium。无真实 iOS 设备。未使用外部模型生成聊天。

运行时依赖的 Phosphor、@noble/hashes 和 fflate 许可随包提供。
