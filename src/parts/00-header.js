/**
 * dsh-wallpaper-studio — 浏览器半（client bundle 源文件）
 * -------------------------------------------------------------------------
 * 这个文件不是 ESM 模块，也不会被 tsc 编译：`scripts/build-client.mjs` 会把它
 * 原样包进 DSH 的「惰性 CJS 闭包工厂」外壳里（banner + intro + footer），产物是
 * `lib/client.js`。因此这里使用 `require('react')`，由外壳注入的 require 解析
 * 平台共享模块（react 是 platform.ts 白名单里的成员，也是本插件唯一的平台依赖）。
 *
 * 本插件只做壁纸：铺壁纸层、把设置投影成宿主的 alias 设计令牌、提供设置卡片与
 * 主区面板。早先内嵌的 Islands 浮岛皮肤已整体摘除 —— 没有 `src/islands` 切片、
 * 没有皮肤注入、也不再产出任何 `--isl-*` 变量。需要玻璃皮肤请单独安装
 * dsh-islands-ui，两者不再共享一份透明度。
 *
 * 设计边界（遵循 DSH 插件前端三条硬限制）：
 *  - 只用增量槽位：`plugins.bundle.config`（包详情页配置区，0.2.x）/ `settings.plugin.item`
 *    （旧版设置页，按 boot graph 自动二选一），以及 `main`（keyed，仅 key=wallpaper-studio，
 *    供设置卡片里的「面板」按钮打开整页控制台）；
 *  - 不替换 root / sidebar / rightbar / conversation 等父级 single 槽位；
 *  - 平台模块一律走外壳注入的 require。
 */

'use strict';

const React = require('react');
const h = React.createElement;

const PLUGIN_ID = 'dsh-wallpaper-studio';
const NS = 'dsh-wallpaper-studio';
const PANEL_ID = 'wallpaper-studio';
const STYLE_ID = 'dws-base-style';
const TOKENS_STYLE_ID = 'dws-tokens';
const LAYER_ID = 'dws-bg';
const GLASS_ATTR = 'data-dws-glass';
const SETTINGS_DIALOG_SELECTOR = '[role="dialog"][data-shortcut-modal="settings"]';
const FOREGROUND_PROPS = ['color', '-webkit-text-fill-color', 'fill', 'stroke', 'caret-color', 'text-decoration-color', 'border-color', 'outline-color', 'column-rule-color', 'text-emphasis-color'];
const FOREGROUND_TOKEN_REF = /var\(\s*(--dsw-[a-z0-9-]+)/g;
const STORAGE_KEY = 'dsh-wallpaper-studio:v1';
const DB_NAME = 'dsh-wallpaper-studio-db';
const DB_STORE = 'media';
const MAX_IMAGE_BYTES = 50 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;
const HAS_DOM = typeof document !== 'undefined' && typeof window !== 'undefined';
