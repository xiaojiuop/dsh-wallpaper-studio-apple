/* ======================================================================
 * 静态样式表（插件自己的命名空间 dws-*，不写裸选择器覆盖宿主）
 * ==================================================================== */

const SHEET = `
#${LAYER_ID}{position:fixed;inset:-48px;z-index:0;pointer-events:none;overflow:hidden;background-color:var(--dws-base-color,#111318);}
#${LAYER_ID}::before{content:"";position:absolute;inset:0;background-image:var(--dws-bg-image,none);background-position:center;background-repeat:var(--dws-repeat,no-repeat);background-size:var(--dws-fit,cover);opacity:var(--dws-wall-opacity,1);filter:blur(var(--dws-blur,0px));transition:opacity .22s ease,filter .22s ease,background-size .22s ease;}
#${LAYER_ID}>video{display:none;}
#${LAYER_ID}[data-video]>video{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:var(--dws-wall-opacity,1);filter:blur(var(--dws-blur,0px));transition:opacity .22s ease,filter .22s ease;}
#${LAYER_ID}[data-video]::before{display:none;}
#${LAYER_ID}::after{content:"";position:absolute;inset:0;pointer-events:none;background:rgba(255,255,255,var(--dws-scrim,0));}
body[data-ds-dark-theme] #${LAYER_ID}::after,body[data-theme="dark"] #${LAYER_ID}::after,html[data-theme="dark"] #${LAYER_ID}::after{background:rgba(6,8,14,var(--dws-scrim,0));}

/* 壁纸生效时把宿主的整页底挖空，让壁纸透出来。
 *
 * 层级不用负 z-index：z-index:-1 的固定层在某些宿主 / 皮肤下会被背景填充压到
 * 看不见（DOM 里有、一个像素都不显示）。改用「壁纸和 #root 都进定位层，靠 DOM
 * 顺序决定前后」： #dws-bg 是 body 的第一个子节点，#root 在它后面，两者
 * z-index 都是 0，于是 #root 天然画在壁纸之上；而挂到 body 的浮层（菜单、弹窗
 * portal）也在 #root 之后，仍然在最上面。绝不使用 z-index:1，那会把 portal
 * 压到应用底下。
 * 壁纸层 pointer-events:none，抬高不会挡住任何交互。 */
html[data-dws-active]{background:transparent!important;}
html[data-dws-active] body{background-color:transparent!important;}
html[data-dws-active] #root{position:relative;z-index:0;background-color:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]{background:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]::before{background:transparent!important;}
/* 界面磨砂：只模糊「面板背后」那一层壁纸，壁纸本身保持清晰。宿主（DockKit
   / dsh-client-ui-layout）把面板画在 [class*="_tabHost_"] / [class*="_sidebarCol"] /
   [class*="_rightbarCol"] / [class*="_bottomRow"] 上，类名形态是 _tabHost_<hash>_<line>，
   取语义片段即可命中，不依赖 hash，宿主升级后依然有效。 */
html[data-dws-active] :is([class*="_tabHost_"],[class*="_sidebarCol"],[class*="_rightbarCol"],[class*="_bottomRow"],[class*="_float_"]){-webkit-backdrop-filter:blur(var(--dws-ui-blur,0px));backdrop-filter:blur(var(--dws-ui-blur,0px));}
/* 输入区并入同一档磨砂。之前漏了它，输入框和面板的模糊量因此对不上：
   面板有 backdrop-filter、输入卡没有，视觉上就像「输入框更清楚」。
   宿主里输入区带 _composer* / _inputScroll* 类名，另外再认 [data-composer-card]
   这个语义标法，宿主换类名也不会漏。 */
html[data-dws-active] :is([class*="_composer"],[class*="_input"],[data-composer-card],[data-input-scroll]){-webkit-backdrop-filter:blur(var(--dws-ui-blur,0px));backdrop-filter:blur(var(--dws-ui-blur,0px));}
/* backdrop-filter 会让元素变成 position:fixed 后代的包含块，而浮窗面板（_float_）正是
   fixed 定位：只要某列/某面板里存在浮窗（_floatingCell_），就摘掉它的磨砂，
   免得浮窗被推到偏移位置。 */
html[data-dws-active] :is([class*="_tabHost_"],[class*="_sidebarCol"],[class*="_rightbarCol"],[class*="_bottomRow"]):has([class*="_floatingCell_"]){-webkit-backdrop-filter:none;backdrop-filter:none;}

/* Apple Design 版设置卡片：内容层用分组列表，功能层用胶囊控件；
 * 颜色只标交互，不装饰静态内容；深浅色完全走宿主的语义令牌。 */
.dws-card,.dws-page{
  --dws-accent:#007aff;
  --dws-accent-2:#007aff;
  --dws-green:#34c759;
  --dws-red:#ff3b30;
  --dws-ease:cubic-bezier(.28,.11,.32,1);
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,"Helvetica Neue",Arial,sans-serif;
  -webkit-font-smoothing:antialiased;
}
.dws-card{margin:0 0 16px;padding:0;border-radius:18px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.12));background:var(--dsw-alias-bg-layer-2,#fff);box-shadow:0 1px 2px rgba(0,0,0,.04);overflow:hidden;container-type:inline-size;container-name:dws-card;}
.dws-head{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer;user-select:none;}
.dws-head__mark{display:grid;place-items:center;width:44px;height:44px;flex:0 0 auto;border-radius:13px;color:var(--dsw-alias-label-primary,inherit);background:var(--dsw-alias-bg-layer-3,#f2f2f7);border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));}
.dws-head__tt{display:flex;flex-direction:column;gap:3px;min-width:0;}
.dws-head__title{font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.01em;color:var(--dsw-alias-label-primary,inherit);}
.dws-head__sub{font-size:13px;line-height:18px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-head__right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.dws-switch{position:relative;width:51px;height:31px;flex:0 0 auto;border-radius:999px;border:0;background:var(--dsw-alias-bg-layer-3,#e9e9eb);cursor:pointer;transition:background .2s var(--dws-ease);}
.dws-switch.is-on{background:var(--dws-green);}
.dws-switch__knob{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:transform .2s var(--dws-ease);box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.08);}
.dws-switch.is-on .dws-switch__knob{transform:translateX(20px);}
.dws-switch:focus-visible,.dws-btn:focus-visible,.dws-input:focus-visible,.dws-openbtn:focus-visible{outline:3px solid rgba(0,122,255,.28);outline-offset:2px;}
.dws-body{padding:0 16px 16px;display:flex;flex-direction:column;gap:14px;}
.dws-off{padding:0 18px 18px;font-size:13px;line-height:18px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-offBanner{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:var(--dsw-alias-bg-layer-3,#f2f2f7);color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));font-size:12px;line-height:17px;}
.dws-offBanner>span{flex:1;min-width:0;}
.dws-sec{display:flex;flex-direction:column;gap:14px;padding:16px;border-radius:14px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));background:var(--dsw-alias-bg-layer-1,#fff);}
.dws-sec__title{display:flex;align-items:center;gap:8px;font-size:15px;line-height:20px;font-weight:600;letter-spacing:-.005em;color:var(--dsw-alias-label-primary,inherit);}

/* 设置行：标签、数值胶囊、轨道、边界值。行间用内缩发丝线，不用卡片堆叠。 */
.dws-prog{display:flex;flex-direction:column;gap:10px;min-width:0;padding:12px 0;}
.dws-prog+.dws-prog{border-top:.5px solid var(--dsw-alias-border-l2,rgba(60,60,67,.22));}
.dws-prog__top{display:flex;align-items:center;gap:12px;min-width:0;}
.dws-prog__label{font-size:13px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary,inherit);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-prog__box{margin-left:auto;display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;height:32px;padding:0 10px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.16));background:var(--dsw-alias-bg-layer-3,#f2f2f7);transition:border-color .18s var(--dws-ease),box-shadow .18s var(--dws-ease);}
.dws-prog__box:focus-within{border-color:var(--dws-accent);box-shadow:0 0 0 3px rgba(0,122,255,.18);}
.dws-prog__input{width:46px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary,inherit);font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;text-align:right;outline:none;-webkit-appearance:none;appearance:textfield;}
.dws-prog__input::-webkit-outer-spin-button,.dws-prog__input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
.dws-prog__unit{font-size:12px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-prog__track{position:relative;height:6px;border-radius:999px;background:var(--dsw-alias-bg-layer-3,#e5e5ea);cursor:pointer;touch-action:none;overflow:visible;}
.dws-prog__fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--dws-accent);transition:width .1s linear;}
.dws-prog__thumb{position:absolute;top:50%;width:20px;height:20px;margin-left:-10px;transform:translateY(-50%);border-radius:50%;background:#fff;border:0;box-shadow:0 1px 4px rgba(0,0,0,.18),0 0 0 .5px rgba(0,0,0,.06);pointer-events:none;transition:left .1s linear;}
.dws-prog__track:focus-visible{outline:3px solid rgba(0,122,255,.28);outline-offset:4px;}
.dws-prog__foot{display:flex;align-items:center;gap:6px;font-size:11px;line-height:16px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary,rgba(60,60,67,.3));}
.dws-prog__foot>span:last-child{margin-left:auto;}
.dws-progGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 24px;}

.dws-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.14));background:var(--dsw-alias-bg-layer-3,#f2f2f7);color:var(--dsw-alias-label-primary,inherit);font-size:13px;font-weight:500;cursor:pointer;transition:opacity .18s var(--dws-ease),transform .18s var(--dws-ease),background .18s var(--dws-ease);}
.dws-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(60,60,67,.09));}
.dws-btn:active{opacity:.8;transform:scale(.97);}
.dws-btn--ghost{background:transparent;border-color:transparent;color:var(--dws-accent);}
.dws-btn--primary{background:var(--dws-accent);color:#fff;border-color:transparent;}
.dws-btn--danger{color:var(--dws-red);}
.dws-btn[disabled]{opacity:.42;cursor:default;transform:none;}
.dws-input{flex:1;min-height:34px;padding:0 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.16));background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,inherit);font-size:13px;outline:none;min-width:0;}
.dws-input:focus{border-color:var(--dws-accent);box-shadow:0 0 0 3px rgba(0,122,255,.18);}
.dws-note{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-note--warn{color:var(--dws-red);}
.dws-segment{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:999px;background:var(--dsw-alias-bg-layer-3,#e5e5ea);}
.dws-segment__item{min-height:28px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));font-size:12px;font-weight:500;cursor:pointer;transition:background .18s var(--dws-ease),color .18s var(--dws-ease),box-shadow .18s var(--dws-ease);}
.dws-segment__item.is-active{background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,inherit);box-shadow:0 1px 3px rgba(0,0,0,.1);}
.dws-segment__item:focus-visible{outline:3px solid rgba(0,122,255,.28);outline-offset:1px;}
.dws-fitRow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;}
.dws-fitRow>.dws-segment{margin-left:auto;}
.dws-scene{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.dws-scene__item{min-height:32px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.14));background:var(--dsw-alias-bg-layer-2,#fff);color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));font-size:12px;font-weight:500;cursor:pointer;}
.dws-scene__item.is-active{border-color:var(--dws-accent);color:var(--dws-accent);box-shadow:0 0 0 2px rgba(0,122,255,.12);}
.dws-configRow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.dws-configRow>.dws-note{margin-left:auto;}
.dws-settingsPage{display:flex;flex-direction:column;gap:18px;padding:4px 0 32px;}
.dws-settingsPage .dws-card--bare{margin:0;}
.dws-files{display:flex;flex-wrap:wrap;gap:8px;}

/* 壁纸预览：静态上是内容卡，圆角与媒体比例统一；状态胶囊只承载文字。 */
.dws-preview{position:relative;width:100%;aspect-ratio:16/9;min-height:150px;border-radius:16px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));background:var(--dsw-alias-bg-layer-3,#f2f2f7);display:flex;align-items:center;justify-content:center;}
.dws-preview__media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background-size:cover;background-position:center;}
.dws-preview__none{position:relative;font-size:13px;color:var(--dsw-alias-label-tertiary,rgba(60,60,67,.3));}
.dws-preview__tag{position:absolute;left:12px;bottom:12px;min-height:26px;padding:0 11px;border-radius:999px;display:inline-flex;align-items:center;font-size:12px;font-weight:500;color:#fff;background:rgba(0,0,0,.48);-webkit-backdrop-filter:blur(12px) saturate(160%);backdrop-filter:blur(12px) saturate(160%);}

/* 左侧栏面板页：分组列表布局，页面背景是内容层；没有玻璃卡片堆叠。 */
.dws-page{display:flex;flex-direction:column;height:100%;min-height:0;overflow:auto;background:var(--dsw-alias-bg-base,#f2f2f7);color:var(--dsw-alias-label-primary,inherit);}
.dws-page__inner{display:flex;flex-direction:column;gap:20px;width:100%;max-width:1040px;margin:0 auto;box-sizing:border-box;padding:28px clamp(20px,4vw,48px) 56px;}
.dws-hero{display:flex;align-items:center;gap:14px;flex-wrap:wrap;}
.dws-hero__mark{display:grid;place-items:center;width:52px;height:52px;flex:0 0 auto;border-radius:15px;color:var(--dsw-alias-label-primary,inherit);background:var(--dsw-alias-bg-layer-2,#fff);border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));}
.dws-hero__tt{display:flex;flex-direction:column;gap:3px;min-width:0;}
.dws-hero__title{margin:0;font-size:28px;line-height:34px;font-weight:600;letter-spacing:-.02em;color:var(--dsw-alias-label-primary,inherit);}
.dws-hero__sub{margin:0;font-size:13px;line-height:18px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-hero__actions{display:flex;align-items:center;gap:10px;margin-left:auto;}
.dws-hero__switch{display:flex;align-items:center;gap:10px;padding:6px 8px 6px 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));background:var(--dsw-alias-bg-layer-2,#fff);}
.dws-hero__switch>span{font-size:13px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));}
.dws-banner{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:14px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));background:var(--dsw-alias-bg-layer-2,#fff);}
.dws-banner .dws-note{margin-right:auto;font-size:13px;}
.dws-openbtn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:34px;padding:0 12px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));font-size:13px;cursor:pointer;}
.dws-openbtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(60,60,67,.09));color:var(--dsw-alias-label-primary,inherit);}

.dws-card--bare{margin:0;background:transparent;border:0;border-radius:0;overflow:visible;box-shadow:none;}
.dws-card--bare .dws-body{display:flex;flex-direction:column;gap:14px;padding:0;}
.dws-panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;align-items:start;}
.dws-card--bare .dws-sec{gap:14px;padding:16px 18px;border-radius:16px;border:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.1));background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 1px 2px rgba(0,0,0,.03);}
.dws-card--bare .dws-sec__title{font-size:15px;font-weight:600;}
.dws-card--bare .dws-sec__meta{margin-left:auto;min-width:0;font-size:12px;font-weight:400;color:var(--dsw-alias-label-tertiary,rgba(60,60,67,.3));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}

.dws-pick{display:grid;grid-template-columns:minmax(220px,320px) minmax(0,1fr);gap:16px;align-items:stretch;}
.dws-pick__left{display:flex;min-width:0;}
.dws-pick__left>.dws-preview{height:100%;min-height:150px;aspect-ratio:auto;}
.dws-pick__right{display:flex;flex-direction:column;gap:10px;min-width:0;justify-content:center;}
.dws-pick__actions{display:flex;flex-wrap:wrap;gap:8px;}
.dws-pick__url{display:flex;gap:8px;align-items:center;}

.dws-foot{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 2px;}
.dws-foot>.dws-note{flex:1 1 240px;min-width:0;}
.dws-details{border-top:1px solid var(--dsw-alias-border-l2,rgba(60,60,67,.14));padding-top:10px;}
.dws-details>summary{cursor:pointer;font-size:12px;color:var(--dsw-alias-label-secondary,rgba(60,60,67,.6));list-style:none;}
.dws-details>summary::-webkit-details-marker{display:none;}
.dws-details>summary::before{content:"›";display:inline-block;margin-right:5px;transform:rotate(90deg);transition:transform .18s var(--dws-ease);}
.dws-details[open]>summary::before{transform:rotate(-90deg);}
.dws-details .dws-note{margin-top:8px;}

@container dws-card (max-width:620px){
  .dws-pick{grid-template-columns:1fr;}
  .dws-pick__left>.dws-preview{min-height:132px;aspect-ratio:16/9;}
  .dws-progGrid{grid-template-columns:1fr;}
  .dws-fitRow>.dws-segment{margin-left:0;width:100%;justify-content:space-between;}
  .dws-segment__item{flex:1;}
}
@media (max-width:900px){.dws-hero__actions{width:100%;margin-left:0;justify-content:flex-end;}}
@media (prefers-reduced-motion:reduce){
  .dws-switch,.dws-switch__knob,.dws-btn,.dws-prog__fill,.dws-prog__thumb,.dws-segment__item,.dws-scene__item,.dws-details>summary::before{transition:none!important;}
}

/* 设置卡片里的实心按钮 / 胶囊改为透明底，让壁纸透出来。
 * 由 markGlassButtons() 只给「计算背景为实色」的按钮打标，避免误伤本来就透明的 ghost / link。 */
html[data-dws-active] [data-dws-glass]{background:transparent!important;background-image:none!important;color:var(--dsw-alias-label-primary)!important;}
/* 图片生成插件的设置卡片挂在插件详情页（不在设置弹窗里），单独兜底。 */
html[data-dws-active] .dsh-ig-save{background:transparent!important;background-image:none!important;color:var(--dsw-alias-label-primary)!important;}
`;
