# dsh-wallpaper-studio

DeepSeek Harness（DSH）的动态壁纸插件：把图片或视频铺满整个界面，用 Apple HIG 风格设置卡片调背景效果与面板透明度。

纯客户端实现，不改宿主源码、不依赖原生模块；素材只存本机，不上传。

## 功能

- **动态壁纸**：上传图片（JPG/PNG/WebP/GIF/AVIF）/ 视频（MP4/WebM/MOV）、http(s) 图片或视频直链；填充 / 适应 / 平铺。
- **Apple HIG 界面**：分组列表、胶囊按钮、51×31 系统开关、16:9 实时预览、容器自适应、完整键盘与读屏语义。
- **场景预设**：阅读、沉浸、玻璃、柔和，一键写入 8 项视觉参数。
- **配置导入导出**：JSON 配置导出与导入，导入后统一走设置归一化。
- **上传校验**：图片 50 MB、视频 200 MB 上限；格式、空文件、配额、并发上传都有明确状态。
- **进度条控件**：每个数值项都是一条进度条加一个可直接输入的数字框。输入框边打字边生效，进度条可点可按可拖，方向键 ±1 / Home / End 到两端。
- **背景效果**：壁纸可见度、背景模糊、界面磨砂、遮罩暗度。
- **界面通透**：主背景遮底、面板、输入框、弹层四档不透明度各自独立。
- **设置卡片按钮透明**：设置弹窗内计算背景为实色的按钮 / 链接按钮 / 实心胶囊标签自动改为透明底并切回主题前景色；开关与左侧导航保留选中态。图片生成设置卡片的保存按钮单独兜底。
- **两处入口**：设置 → 已安装插件 → 动态壁纸（设置卡片）；设置侧栏同一页；卡片上的「面板」可打开整页控制台。

改动即时生效并自动保存；卸载后界面完整还原成原生外观。

> 本插件只做壁纸。早期版本内嵌的 Islands 浮岛玻璃皮肤、以及主题色（强调色）功能均已移除：不产出任何 `--isl-*` 变量，也不覆盖 `--dsw-alias-brand-primary` 之类的强调色令牌，强调色完全交还宿主。需要玻璃皮肤请单独安装 dsh-islands-ui。

## 安装

不限制 DSH 版本（`engines.dsh: "*"`，在 `0.4.0-rc.2` 上验证）。`--profile desktop` 对应桌面版，`dsh web` 用户换成 `--profile web`。

### 线上安装（推荐，预构建包，无需现场编译）

```bash
# 方式一：GitHub Release 预构建 tarball
dsh plugin --profile desktop add https://github.com/xiaojiuop/dsh-wallpaper-studio-apple/releases/download/v0.3.2-apple.3/dsh-wallpaper-studio-0.3.2-apple.3.tgz

# 方式二：GitHub 源码安装（lib/ 已入库，无 prepare 构建脚本）
dsh plugin --profile desktop add github:xiaojiuop/dsh-wallpaper-studio-apple#v0.3.2-apple.3
```

也可以在界面里安装：**插件 → 添加插件**，粘贴上面的 tarball 地址或 `github:xiaojiuop/dsh-wallpaper-studio-apple#v0.3.2-apple.3`，安装后启用。

装完重启宿主（客户端 bundle 在启动时组装；已开启 HMR 的宿主也可在插件页重载）。客户端入口随 `dsh.client` 自动注册到设置卡片与设置侧栏。

### 本地 tgz

```bash
dsh plugin --profile desktop add ./dsh-wallpaper-studio-0.3.2-apple.3.tgz
```

> 包名 `dsh-wallpaper-studio` 的 npm 版本已撤下；线上安装请用上面的 GitHub Release / GitHub 地址。

## 使用

插件 → 已安装插件 → dsh-wallpaper-studio，点开即设置卡片；设置侧栏也有同一页入口。壁纸关掉时参数仍可调，方便先配好再开。

| 区块 | 控件 |
| --- | --- |
| ① 动态壁纸 | 16:9 实时预览、上传图片 / 视频、http(s) 直链校验、填充方式、移除 |
| ② 背景效果 | 壁纸可见度 · 背景模糊 · 界面磨砂 · 遮罩暗度（各一条进度条 + 输入框） |
| ③ 界面通透 | 主背景遮底 · 面板 · 输入框 · 弹层不透明度（各一条进度条 + 输入框） |
| 页脚 | 恢复默认、保存失败提示 |

## 实现

- 前端插件是惰性 CJS 闭包工厂：`window.__ModuleLoader__.load({ id: "dsh-wallpaper-studio", factory: (require) => { … } })`；工厂返回 `{ name, inject: ['slots','locale','layout'], apply }`，平台模块只 `require('react')`。
- 壁纸层 `#dws-bg` 固定定位、`z-index:0`、出血 48px；宿主 `#root` 背景挖空后壁纸透上来。
- 透明度只覆盖 alias 设计令牌（`--dsw-alias-*`，带 `!important`），不写宿主私有类名；深浅模式各一组值。强调色令牌**不覆盖**。
- 前景色兼容层：宿主 / 插件把背景令牌当反色文字用（如主按钮文字 `color: var(--dsw-alias-bg-layer-1)`）时，CSSOM 只把这些前景声明改指向 `--dws-opaque-*` 实色变量，背景仍保持透明；新增样式表由 `MutationObserver` 补扫，关闭壁纸或卸载时逐条还原。
- 进度条控件 `ProgressField`：输入框存草稿字符串（否则输入 "12" 的中途会被 clamp 回写打断），带 `role="slider"` 与 `aria-valuenow` 保持无障碍语义。
- 配置存 localStorage，壁纸素材存 IndexedDB；`apply` 的 DOM 副作用都在 `ctx.effect` 里，卸载即还原。

## 开发

```bash
npm run build      # src/parts/*.js → src/client.js → lib/client.js
npm run check      # 契约校验
npm run selfcheck  # DOM 桩自检（37 项）
npm run smoke      # 免宿主冒烟（28 项）
npm run progress   # 交互自检（25 项）
```

源码按职责拆在 `src/parts/`，`build-client.mjs` 按文件名排序拼接成 `src/client.js`，再包成 `lib/client.js`。构建幂等：同一份输入反复构建，`lib/client.js` 字节一致。

## 隐私

不上传文件、不请求外部接口、不读取系统壁纸；素材与配置全留本机浏览器。

MIT License.
