# dsh-wallpaper-studio

DeepSeek Harness（DSH）的动态壁纸插件：把图片、GIF、视频、http(s) 直链或 6 个内置实时着色器场景铺满整个界面，并配一套对比度安全、可逆、零上传的「通透 + 玻璃」视觉系统。

纯客户端实现，不改宿主源码、不依赖原生模块；素材只存本机浏览器，不上传。

## 功能

- **6 个内置实时场景**：极光 Aurora、绸缎 Silk、沙丘 Dune、潮汐 Tide、星云 Nebula、熔金 Ember。WebGL 片元着色器实时渲染，30fps 帧率封顶、DPR 封顶；无 WebGL 时自动回退 Canvas 2D；隐藏即暂停、减少动态时静态化。
- **本地素材库**：拖拽或多选上传图片（JPG/PNG/WebP/GIF/AVIF）与视频（MP4/WebM/MOV），存入 IndexedDB，仅本机；上限图片 50 MB、视频 200 MB。
- **http(s) 直链**：图片或视频直链，添加前校验协议。
- **画面效果**：壁纸可见度、背景模糊、胶片颗粒、暗角、环境光晕（从壁纸取主色）、自动遮罩（按壁纸亮度取样保证可读）、调色预设（原色 / 电影 / 暖调 / 冷调 / 黑白）、切换过渡（淡入淡出 / 缩放溶解 / 无）。壁纸统一 cover 填充。
- **动效**：指针视差、时段光影（清晨 / 白昼 / 黄昏 / 深夜环境色）。
- **自动化**：自动轮播（1–60 分钟、随机顺序、下一张），支持多素材库。
- **界面通透**：主背景遮底、输入框不透明度、弹层不透明度、磨砂玻璃强度；只改背景令牌，文字与强调色始终不透明；一键恢复可读。
- **场景预设**：阅读 / 沉浸 / 玻璃 / 柔和 / 影院，一键写入画面参数。
- **配置导入导出、恢复默认、保存失败提示、入口位置**（两边 / 仅侧栏 / 仅设置，至少保留一处）。
- **UI**：Hero 实时预览 + 场景胶囊 + 四个标签页（壁纸 / 效果 / 通透 / 高级）+ 玻璃卡片 + 进度条数字输入 + 完整键盘与读屏语义。

改动即时生效并自动保存；关闭或卸载后界面完整还原成原生外观（主题令牌、前景补丁、CSS 变量、壁纸层全部还原）。

> 本插件只做壁纸。早期版本内嵌的 Islands 浮岛玻璃皮肤、主题色（强调色）功能均已移除：不产出任何 `--isl-*` 变量，也不覆盖 `--dsw-alias-brand-primary` 之类的强调色令牌。需要玻璃皮肤请单独安装 dsh-islands-ui。

## 安装

不限制 DSH 版本（`engines.dsh: "*"`）。`--profile desktop` 对应桌面版，`dsh web` 用户换成 `--profile web`。

### 线上安装（推荐，预构建包，无需现场编译）

```bash
# 方式一：GitHub Release 预构建 tarball
dsh plugin --profile desktop add https://github.com/xiaojiuop/dsh-wallpaper-studio-apple/releases/download/v1.1.0/dsh-wallpaper-studio-1.1.0.tgz

# 方式二：GitHub 源码安装（lib/ 已入库，无 prepare 构建脚本）
dsh plugin --profile desktop add github:xiaojiuop/dsh-wallpaper-studio-apple#v1.1.0
```

也可以在界面里安装：**插件 → 添加插件**，粘贴上面的 tarball 地址或 `github:xiaojiuop/dsh-wallpaper-studio-apple#v1.1.0`，安装后启用。

装完重启宿主（客户端 bundle 在启动时组装；已开启 HMR 的宿主也可在插件页重载）。客户端入口随 `dsh.client` 自动注册到设置卡片、设置侧栏与主面板。

### 本地 tgz

```bash
dsh plugin --profile desktop add ./dsh-wallpaper-studio-1.1.0.tgz
```

## 使用

插件 → 已安装插件 → dsh-wallpaper-studio，点开即设置卡片；左侧导航栏也有「动态壁纸」入口，可打开整页面板。壁纸关掉时参数仍可调，方便先配好再开。

| 标签页 | 内容 |
| --- | --- |
| 壁纸 | 6 个内置场景、拖拽 / 多选上传、直链、素材库、自动轮播（间隔 / 随机 / 下一张） |
| 效果 | 壁纸可见度 · 背景模糊 · 胶片颗粒 · 暗角 · 环境光晕 · 调色预设 · 切换过渡 · 自动遮罩 · 指针视差 · 时段光影 · 一键恢复可读 |
| 通透 | 主背景遮底 · 输入框不透明度 · 弹层不透明度 · 磨砂玻璃强度 |
| 高级 | 入口展示位置 · 导出配置 · 导入配置 · 恢复默认 |

## 实现

- 前端插件是惰性 CJS 闭包工厂：`window.__ModuleLoader__.load({ id: "dsh-wallpaper-studio", factory: (require) => { … } })`；工厂返回 `{ name, inject: ['slots','locale','layout','theme'], apply }`，平台模块只 `require('react')`。
- 壁纸层 `#dws-bg` 固定定位、`z-index:0`、出血 48px，挂在 `body` 最前，宿主 `#root` 背景挖空后壁纸透上来。
- 透明度只走 `ctx.get('theme').overrideTokens(source, { name: { light, dark } })`；只覆盖背景令牌，不覆盖文字 / 强调色 / 状态 / 边框令牌。
- 前景色兼容层：宿主把背景令牌当反色文字用时，CSSOM 只把这些前景声明改指向 `--dws-solid-*` 实色变量，背景仍保持透明；新增样式表由 `MutationObserver` 补扫，关闭或卸载时逐条还原。
- 实时场景：WebGL 片元着色器，帧率封顶 30fps、DPR 封顶 1.5；每个场景用全新 canvas 元素（canvas 一旦绑定 2D 上下文就无法再切 WebGL）；切换时释放 GL 上下文。
- 配置存 localStorage（v5，自动迁移 v1–v4），壁纸素材存 IndexedDB；`apply` 的 DOM 副作用都在 `ctx.effect` 里，卸载即还原。

## 开发

```bash
npm run build      # src/parts/*.js → src/client.js → lib/client.js
npm run check      # 契约校验
npm run selfcheck  # DOM 桩自检（67 项）
npm run smoke      # 免宿主冒烟（15 项）
npm run progress   # 交互自检（37 项）
npm run contrast   # 对比度 / 令牌安全（14 项）
```

源码按职责拆在 `src/parts/`，`build-client.mjs` 按文件名排序拼接成 `src/client.js`，再包成 `lib/client.js`。构建幂等：同一份输入反复构建，`lib/client.js` 字节一致。

设计依据见 [docs/PROMPT.md](docs/PROMPT.md)，插件详情页文案见 [docs/DETAIL.zh.md](docs/DETAIL.zh.md)。

## 隐私

不上传文件、不请求外部接口、不读取系统壁纸；素材与配置全留本机浏览器。

MIT License.
