/* Namespaced stylesheet: wallpaper layer + studio design system. */
const SHEET = `/* Namespaced stylesheet: wallpaper layer + studio design system. */
#dws-bg{position:fixed;inset:-48px;z-index:0;pointer-events:none;overflow:hidden;background-color:var(--dws-base-color,transparent);}
#dws-bg .dws-stage{position:absolute;inset:0;opacity:var(--dws-wall-opacity,1);transform:translate3d(var(--dws-px,0px),var(--dws-py,0px),0);transition:transform .5s var(--dws-ease,cubic-bezier(.22,.61,.36,1)),opacity .35s ease;will-change:transform;}
#dws-bg .dws-media{position:absolute;inset:0;background-position:center;background-repeat:no-repeat;background-size:cover;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);opacity:0;transition:opacity .8s cubic-bezier(.22,.61,.36,1);}
#dws-bg .dws-media.is-in{opacity:1;}
#dws-bg[data-transition="zoom"] .dws-media{transform:scale(1.06);transition:opacity .8s cubic-bezier(.22,.61,.36,1),transform 1.1s cubic-bezier(.22,.61,.36,1);}
#dws-bg[data-transition="zoom"] .dws-media.is-in{transform:scale(1);}
#dws-bg[data-transition="none"] .dws-media{transition:none;}
#dws-bg .dws-live,#dws-bg video.dws-video{display:none;}
#dws-bg[data-kind="scene"] canvas.dws-live{display:block;position:absolute;inset:0;width:100%;height:100%;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);}
#dws-bg[data-kind="video"] video.dws-video{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);}
#dws-bg .dws-tint{position:absolute;inset:0;background:var(--dws-tint,transparent);mix-blend-mode:soft-light;}
#dws-bg .dws-glow{position:absolute;inset:0;opacity:var(--dws-glow,0);mix-blend-mode:screen;background:radial-gradient(58% 52% at 16% 12%,rgba(var(--dws-accent,120,150,255),.55),transparent 72%),radial-gradient(46% 46% at 86% 82%,rgba(var(--dws-accent,120,150,255),.38),transparent 70%);transition:opacity .4s ease;}
#dws-bg .dws-scrim{position:absolute;inset:0;background:rgba(255,255,255,var(--dws-scrim,0));}
body[data-ds-dark-theme] #dws-bg .dws-scrim{background:rgba(6,8,14,var(--dws-scrim,0));}
#dws-bg .dws-vignette{position:absolute;inset:0;opacity:var(--dws-vignette,0);background:radial-gradient(ellipse at center,transparent 42%,rgba(0,0,0,.62) 100%);}
#dws-bg .dws-grain{position:absolute;inset:0;opacity:var(--dws-grain,0);mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>");background-size:140px 140px;}

/* Background cutout: only geometry, never token !important. */
html[data-dws-active]{background:transparent!important;}
html[data-dws-active] body{background-color:transparent!important;}
html[data-dws-active] #root{position:relative;z-index:0;background-color:transparent!important;}
html[data-dws-active] [class*="_frame"],html[data-dws-active] [class*="_centerCol"]{background:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]{background:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]::before{background:transparent!important;}
/* Optional interface frost: only active when glassBlur > 0. */
html[data-dws-glass] [class*="_frame"]{-webkit-backdrop-filter:blur(var(--dws-glass-blur,0px)) saturate(1.18);backdrop-filter:blur(var(--dws-glass-blur,0px)) saturate(1.18);}
html[data-dws-glass] .dws-card{-webkit-backdrop-filter:blur(calc(var(--dws-glass-blur,0px) * .6)) saturate(1.1);backdrop-filter:blur(calc(var(--dws-glass-blur,0px) * .6)) saturate(1.1);}

/* Design system — text always uses label tokens. */
.dws-root,.dws-page{
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,"Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;
  color:var(--dsw-alias-label-primary);
  --dws-ease:cubic-bezier(.22,.61,.36,1);
  --dws-radius:20px;
}
.dws-page{width:100%;height:100%;max-height:100%;box-sizing:border-box;padding:22px 26px 64px;max-width:1040px;margin:0 auto;align-self:stretch;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2,var(--dsw-alias-border-l2)) transparent;}
.dws-page::-webkit-scrollbar{width:10px;height:10px;}
.dws-page::-webkit-scrollbar-track{background:transparent;}
.dws-page::-webkit-scrollbar-thumb{background:var(--dsw-alias-scrollbar-bg-l2,var(--dsw-alias-border-l2));border-radius:999px;border:3px solid transparent;background-clip:padding-box;}
.dws-settingsPage{padding:4px 2px 28px;width:100%;box-sizing:border-box;}
.dws-stack{display:flex;flex-direction:column;gap:16px;width:100%;}

.dws-card{border-radius:var(--dws-radius);border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);overflow:hidden;container-type:inline-size;container-name:dws-card;box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px -18px rgba(0,0,0,.25);}
.dws-cardHead{display:flex;align-items:center;gap:12px;padding:16px 20px 10px;}
.dws-cardMark{display:grid;place-items:center;width:40px;height:40px;flex:0 0 auto;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);}
.dws-cardTitles{display:flex;flex-direction:column;gap:2px;min-width:0;}
.dws-cardTitle{font-size:15px;line-height:21px;font-weight:600;letter-spacing:-.01em;color:var(--dsw-alias-label-primary);}
.dws-cardSub{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-cardHead__right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.dws-cardBody{padding:4px 20px 20px;display:flex;flex-direction:column;gap:14px;}

/* Hero */
.dws-hero{display:grid;grid-template-columns:minmax(200px,1.05fr) minmax(220px,1fr);gap:20px;align-items:center;}
@container dws-card (max-width:620px){.dws-hero{grid-template-columns:1fr;}}
.dws-hero__preview{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);display:grid;place-items:center;box-shadow:0 10px 30px -18px rgba(0,0,0,.45);}
.dws-hero__media,.dws-hero__live{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.dws-hero__empty{font-size:12px;color:var(--dsw-alias-label-secondary);}
.dws-hero__badge{position:absolute;left:10px;bottom:10px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:600;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l1);max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-hero__kind{position:absolute;right:10px;top:10px;padding:3px 8px;border-radius:999px;font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);}
.dws-hero__side{display:flex;flex-direction:column;gap:12px;min-width:0;}
.dws-hero__name{font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-hero__meta{font-size:12px;color:var(--dsw-alias-label-secondary);}

/* Switch */
.dws-switch{position:relative;width:51px;height:31px;flex:0 0 auto;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);cursor:pointer;transition:background .2s var(--dws-ease);padding:0;}
.dws-switch.is-on{background:var(--dsw-alias-brand-primary);border-color:transparent;}
.dws-switch__knob{position:absolute;top:2px;left:2px;width:25px;height:25px;border-radius:50%;background:var(--dws-solid-dsw-alias-bg-layer-1,var(--dsw-alias-bg-layer-1));box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .2s var(--dws-ease),background .2s ease;}
.dws-switch.is-on .dws-switch__knob{transform:translateX(20px);background:var(--dsw-alias-label-primary-foreground);}

/* Buttons */
.dws-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;transition:opacity .16s var(--dws-ease),transform .16s var(--dws-ease),background .16s ease;}
.dws-btn:hover{opacity:.86;}
.dws-btn:active{transform:scale(.97);}
.dws-btn[disabled]{opacity:.42;cursor:default;transform:none;}
.dws-btn--primary{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}
.dws-btn--ghost{background:transparent;border-color:transparent;color:var(--dsw-alias-brand-primary);}
.dws-btn--danger{color:var(--dsw-alias-state-error-primary);}
.dws-btn--sm{min-height:28px;padding:0 11px;font-size:12px;}
.dws-input{flex:1;min-width:0;min-height:34px;padding:0 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;font-family:inherit;outline:none;box-sizing:border-box;}
.dws-input::placeholder{color:var(--dsw-alias-label-secondary);}
.dws-input:focus{border-color:var(--dsw-alias-brand-primary);}
.dws-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.dws-row__label{font-size:13px;color:var(--dsw-alias-label-primary);}
.dws-note{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);}
.dws-note--warn{color:var(--dsw-alias-state-error-primary);}
.dws-banner{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-banner>span{flex:1;}
.dws-field{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.dws-field__text{display:flex;flex-direction:column;gap:2px;min-width:160px;flex:1;}
.dws-field__label{font-size:13px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary);}

/* ProgressField */
.dws-prog{display:flex;flex-direction:column;gap:7px;min-width:0;padding:9px 0;}
.dws-prog+.dws-prog{border-top:.5px solid var(--dsw-alias-border-l1);}
.dws-prog__top{display:flex;align-items:center;gap:10px;min-width:0;}
.dws-prog__label{font-size:13px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-prog__box{margin-left:auto;display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;height:30px;padding:0 9px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-prog__box:focus-within{border-color:var(--dsw-alias-brand-primary);}
.dws-prog__input{width:42px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;text-align:right;outline:none;-webkit-appearance:none;appearance:textfield;font-family:inherit;}
.dws-prog__input::-webkit-outer-spin-button,.dws-prog__input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
.dws-prog__unit{font-size:11px;color:var(--dsw-alias-label-secondary);}
.dws-prog__track{position:relative;height:6px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);cursor:pointer;touch-action:none;}
.dws-prog__fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .08s linear;}
.dws-prog__thumb{position:absolute;top:50%;width:16px;height:16px;margin-left:-8px;transform:translateY(-50%);border-radius:50%;background:var(--dsw-alias-bg-layer-1);border:2px solid var(--dsw-alias-brand-primary);box-shadow:0 1px 4px rgba(0,0,0,.16);pointer-events:none;transition:left .08s linear;}
.dws-prog__foot{display:flex;align-items:center;gap:6px;font-size:10px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);}
.dws-prog__foot>span:last-child{margin-left:auto;}
.dws-prog__reset{border:0;background:transparent;padding:0 4px;font:inherit;color:var(--dsw-alias-label-secondary);cursor:pointer;border-radius:4px;}
.dws-prog__reset:hover{color:var(--dsw-alias-label-primary);}
.dws-progGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 24px;}

/* Segmented, tabs, chips */
.dws-segment{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l1);}
.dws-segment__item{min-height:28px;padding:0 13px;border:0;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;}
.dws-segment__item.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(0,0,0,.08);}
.dws-tabs{display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:14px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);max-width:100%;overflow-x:auto;scrollbar-width:none;}
.dws-tabs::-webkit-scrollbar{display:none;}
.dws-tab{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 15px;border:0;border-radius:10px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap;transition:background .16s var(--dws-ease),color .16s var(--dws-ease);}
.dws-tab:hover{color:var(--dsw-alias-label-primary);}
.dws-tab.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.06),0 0 0 .5px var(--dsw-alias-border-l2);}
.dws-tabsWrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.dws-scenes{display:flex;gap:8px;flex-wrap:wrap;}
.dws-scene{padding:6px 13px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;transition:border-color .16s ease,color .16s ease;}
.dws-scene.is-active{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);}

/* Live scene tiles */
.dws-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;}
.dws-tile{position:relative;display:flex;flex-direction:column;gap:0;padding:0;border-radius:14px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);cursor:pointer;font-family:inherit;text-align:left;transition:transform .16s var(--dws-ease),border-color .16s ease;}
.dws-tile:hover{transform:translateY(-1px);}
.dws-tile.is-active{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary);}
.dws-tile__swatch{display:block;width:100%;aspect-ratio:16/9;}
.dws-tile__name{padding:8px 10px;font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary);}

/* Dropzone */
.dws-drop{display:flex;align-items:center;justify-content:center;gap:10px;min-height:64px;padding:10px 14px;border-radius:14px;border:1px dashed var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:12px;text-align:center;transition:border-color .16s ease,background .16s ease;}
.dws-drop.is-over{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);}

/* Library grid */
.dws-lib{display:grid;grid-template-columns:repeat(auto-fill,minmax(126px,1fr));gap:10px;}
.dws-lib__item{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-lib__item.is-active{border:2px solid var(--dsw-alias-brand-primary);}
.dws-lib__thumb{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border:0;padding:0;background:var(--dsw-alias-bg-layer-3);cursor:pointer;}
.dws-lib__meta{display:flex;align-items:center;gap:4px;padding:5px 7px;}
.dws-lib__name{flex:1;min-width:0;font-size:11px;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-lib__del{width:22px;height:22px;flex:0 0 auto;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-state-error-primary);cursor:pointer;font-size:13px;line-height:20px;}
.dws-lib__tag{position:absolute;left:6px;top:6px;padding:2px 6px;border-radius:999px;font-size:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);}

:is(.dws-btn,.dws-switch,.dws-input,.dws-prog__track,.dws-segment__item,.dws-scene,.dws-tab,.dws-tile,.dws-lib__thumb,.dws-lib__del):focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
@media (prefers-reduced-motion:reduce){.dws-btn,.dws-switch,.dws-switch__knob,.dws-tab,.dws-tile{transition:none;}}
`;