/* dsh-wallpaper-studio — client bundle (lazy CJS closure factory). */
'use strict';
const React = require('react');
const h = React.createElement;

const PLUGIN_ID = 'dsh-wallpaper-studio';
const NS = 'dsh-wallpaper-studio';
const PANEL_ID = 'wallpaper-studio';
const HUD_ID = 'dsh-wallpaper-studio.hud';
const STYLE_ID = 'dws-base-style';
const LAYER_ID = 'dws-bg';
const STORAGE_KEY = 'dsh-wallpaper-studio:v2';
const LEGACY_KEY = 'dsh-wallpaper-studio:v1';
const DB_NAME = 'dsh-wallpaper-studio-db';
const DB_STORE = 'media';
const MAX_IMAGE_BYTES = 50 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;
const MAX_UPLOAD_FILES = 12;
const HAS_DOM = typeof document !== 'undefined' && typeof window !== 'undefined';
const LIVE_FRAME_MS = 1000 / 30;
const FG_PROPS = ['color', '-webkit-text-fill-color', 'fill', 'stroke', 'caret-color', 'text-decoration-color'];
const FG_TOKEN_REF = /var\(\s*(--dsw-[a-z0-9-]+)/g;
