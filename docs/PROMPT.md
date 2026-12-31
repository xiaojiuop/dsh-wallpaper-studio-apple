# 动态壁纸插件重制 · 优化后的设计提示词（v2）

> 提示词先行：本文件是 dsh-wallpaper-studio v2 重制的唯一设计依据，代码与验收都以它为准。

## 角色
你是资深桌面端设计工程师，同时精通 DeepSeek Harness 客户端插件（Web Client 槽位 + 主题令牌）与高性能 Web 动效 / WebGL。

## 目标
在 DSH 0.4.1（桌面端）上把 dsh-wallpaper-studio 重制为「顶级桌面动态壁纸工作室」：图片 / GIF / 视频 / 直链 / 内置实时着色器场景铺满整个界面，配一套对比度安全、可逆、零上传的「通透 + 玻璃」视觉系统；设置体验对齐 macOS Sonoma 系统设置与 Linear / Raycast 的质感。

## 参考基准（公开可核实的成熟项目）
- Lively Wallpaper（开源，github.com/rocksdanister/lively）：视频 / GIF / 网页壁纸、播放列表轮播与随机、隐藏即暂停、性能优先。
- piko-wallpaper（开源 Windows 动态壁纸引擎，github.com/fursonek/piko-wallpaper）：着色器 / 视频 / 图片多来源，低占用。
- aura（开源 Rust 壁纸引擎，github.com/antwny/aura）：音频响应、深度视差、实时效果。
- Wallpaper Engine（Steam）：音频响应、视差、实时场景与调色。
- Apple macOS Sonoma / Sequoia HIG、Raycast、Linear、Arc：克制的层级、胶囊控件、51×31 开关、玻璃卡片、极细描边、环境光晕。
- 说明：公开检索未找到可核实的「gir 社区」项目，故以上述同类成熟开源项目与顶级设计体系为参考。

## 硬性约束
- 纯客户端 bundle：window.__ModuleLoader__.load({ id, factory: (require) => ... })，只 require('react')；不改宿主源码，不依赖原生模块。
- 透明度只走 ctx.get('theme').overrideTokens(source, { name: { light, dark } })；不覆盖文字 / 强调色 / 状态 / 边框令牌。
- 前景兼容层：宿主把背景令牌当反色文字用时，只把前景声明改指向 --dws-solid-* 实色，卸载逐条还原。
- 素材仅存本机 IndexedDB；除用户填写的直链外不发起任何网络请求。
- 性能：document.hidden 暂停 rAF 与视频；prefers-reduced-motion 静态化（场景只渲染一帧）；实时场景走 WebGL 片元着色器，DPR 封顶、帧率封顶 30fps，无 WebGL 时回退 Canvas 2D。
- 无障碍：slider / switch / tab / radiogroup 语义、aria 值、focus-visible、方向键与 Home/End；tablist 支持左右方向键。
- 可逆：关闭或卸载即还原 DOM、样式、令牌、监听器、CSS 变量、WebGL 上下文。

## 功能清单
1. 壁纸来源：素材库（拖拽 / 多选上传 图片 / GIF / 视频）、http(s) 直链、6 个内置实时着色器场景（极光 Aurora / 绸缎 Silk / 沙丘 Dune / 潮汐 Tide / 星云 Nebula / 熔金 Ember）。
2. 画面：统一 cover 填充；壁纸可见度；背景模糊；自动遮罩（亮度取样，自动维持可读）；胶片颗粒；暗角；环境光晕（从壁纸取主色）；调色预设（原色 / 电影 / 暖调 / 冷调 / 黑白）。
3. 动效：指针视差；时段光影（清晨暖金 / 白昼中性 / 黄昏洋红 / 深夜冷蓝）；切换过渡（淡入淡出 800ms / 缩放溶解 / 无）。
4. 自动化：自动轮播（间隔 1–60 分钟、随机顺序、下一张）。
5. 通透：主背景遮底、输入框不透明度、弹层不透明度、磨砂玻璃（backdrop-filter + 强度）；一键恢复可读；文字令牌始终不透明。
6. 场景预设：阅读 / 沉浸 / 玻璃 / 柔和 / 影院，一键写入画面参数。
7. 配置导出 / 导入、恢复默认、保存失败提示、入口位置（两边 / 仅侧栏 / 仅设置，至少保留一处）。
8. UI：Hero 实时预览（着色器场景 / 视频 / 图片）+ 当前壁纸信息 + 场景胶囊 + 四个标签页（壁纸 / 效果 / 通透 / 高级）+ 玻璃卡片 + 进度条数字输入 + 实时预览卡片 + 键盘可达。
9. 旧数据：v1 / v2 / v3 / v4 设置自动迁移归一化到 v5，不丢素材库与已选壁纸。

## 设计规范
- 画布：主面板最大宽度 1040，卡片圆角 22，内边距 20–24；卡片层级用主题令牌 bg-layer-1/2/3 + border-l1/l2，不用硬编码颜色。
- 玻璃：卡片在磨砂强度 > 0 时启用半透明背景 + backdrop-filter；hero 预览叠一层渐变高光。
- 字体：-apple-system / SF Pro / Inter；标题 15–17 600，正文 13，说明 12，数字等宽。
- 动效：cubic-bezier(.22,.61,.36,1)；hover 抬升 1px；标签切换 160ms；场景切换 600ms。
- 开关 51×31，滑块 6px 轨道 + 16px 拇指，分段控件为胶囊。

## 验收
- npm run build、check、selfcheck、smoke、progress、contrast 全部通过。
- 沙箱 profile 启动无 skipping profile bundle / did not activate，面板可见、可切换标签、可调滑块，WebGL 场景实时绘制。
- 关闭壁纸后页面恢复原生外观，主题令牌、前景补丁、CSS 变量、壁纸层全部还原。
