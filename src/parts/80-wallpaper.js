/* Wallpaper layer: media, live scenes, slideshow, time-of-day, scrim, effects. */
let layerEl = null;
let stageEl = null;
let videoEl = null;
let liveCanvas = null;
let liveCtx = null;
let liveRaf = 0;
let liveScene = '';
let liveT0 = 0;
let mediaEls = [];
let parallaxHandler = null;
let visibilityHandler = null;
let mediaSeq = 0;
let slideTimer = 0;
let tintTimer = 0;
const mediaCache = Object.create(null);
let baseColor = '#151517';
let controllerRef = null;
let mountTimers = [];

function ensureBaseStyle() {
  if (!HAS_DOM) return;
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    el.dataset.plugin = PLUGIN_ID;
    document.head.append(el);
  }
  if (el.textContent !== SHEET) el.textContent = SHEET;
}
function purgeLayers(keep) {
  const nodes = document.querySelectorAll('#' + LAYER_ID);
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i] !== keep) { try { nodes[i].remove(); } catch (err) {} }
  }
}
function ensureLayer() {
  if (!HAS_DOM) return null;
  purgeLayers(layerEl);
  if (layerEl && layerEl.isConnected) return layerEl;
  const el = document.createElement('div');
  el.id = LAYER_ID;
  el.dataset.plugin = PLUGIN_ID;
  el.setAttribute('aria-hidden', 'true');
  stageEl = document.createElement('div');
  stageEl.className = 'dws-stage';
  videoEl = document.createElement('video');
  videoEl.className = 'dws-video';
  videoEl.muted = true; videoEl.loop = true; videoEl.autoplay = true; videoEl.playsInline = true;
  videoEl.setAttribute('playsinline', ''); videoEl.setAttribute('muted', ''); videoEl.setAttribute('aria-hidden', 'true');
  liveCanvas = createLiveCanvas();
  liveCtx = null;
  const tint = document.createElement('div'); tint.className = 'dws-tint';
  const glow = document.createElement('div'); glow.className = 'dws-glow';
  const scrim = document.createElement('div'); scrim.className = 'dws-scrim';
  const vignette = document.createElement('div'); vignette.className = 'dws-vignette';
  const grain = document.createElement('div'); grain.className = 'dws-grain';
  stageEl.append(videoEl, liveCanvas, tint, glow);
  el.append(stageEl, scrim, vignette, grain);
  document.body.insertBefore(el, document.body.firstChild);
  layerEl = el;
  mediaEls = [];
  return el;
}
function mountLayerToRoot() {
  /* Keep the layer as the first child of <body>, behind #root. React owns #root
   * children and clears unknown nodes on boot/hydration, which would delete a
   * layer mounted there. */
  if (!layerEl || !document.body) return;
  if (!layerEl.isConnected) { document.body.insertBefore(layerEl, document.body.firstChild); return; }
  if (layerEl.parentElement !== document.body || document.body.firstChild !== layerEl) {
    document.body.insertBefore(layerEl, document.body.firstChild);
  }
}
function scheduleLayerMount() {
  for (let i = 0; i < mountTimers.length; i++) clearTimeout(mountTimers[i]);
  mountTimers = [0, 120, 400, 1000, 2500].map(function (ms) { return setTimeout(mountLayerToRoot, ms); });
}
function revokeOne(key) {
  const url = mediaCache[key];
  if (url) { try { URL.revokeObjectURL(url); } catch (err) {} delete mediaCache[key]; }
}
function revokeAll() {
  Object.keys(mediaCache).forEach(revokeOne);
}
function mediaUrlFor(item, settings) {
  if (!item) return Promise.resolve(null);
  if (mediaCache[item.id]) return Promise.resolve(mediaCache[item.id]);
  return idbGet(item.id).then(function (blob) {
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    mediaCache[item.id] = url;
    return url;
  }).catch(function () { return null; });
}
function stopVideo() {
  if (videoEl) {
    try { videoEl.pause(); videoEl.removeAttribute('src'); videoEl.load(); } catch (err) {}
  }
}
function clearMediaEls() {
  for (let i = 0; i < mediaEls.length; i++) { try { mediaEls[i].remove(); } catch (err) {} }
  mediaEls = [];
}
function ensureVisibilityHandler() {
  if (visibilityHandler || !HAS_DOM) return;
  visibilityHandler = function () {
    if (videoEl) {
      if (document.hidden || prefersReducedMotion()) videoEl.pause();
      else if (videoEl.getAttribute('src')) { const p = videoEl.play(); if (p && p.catch) p.catch(function () {}); }
    }
    if (document.hidden) stopLiveLoop();
    else if (liveScene && layerEl && layerEl.getAttribute('data-kind') === 'scene') startLiveLoop();
  };
  document.addEventListener('visibilitychange', visibilityHandler);
}
function ensureParallax() {
  if (parallaxHandler || !HAS_DOM) return;
  parallaxHandler = function (e) {
    if (!layerEl || !layerEl.hasAttribute('data-parallax') || prefersReducedMotion()) return;
    const x = clamp((num(e.clientX, 0) / (window.innerWidth || 1)) * 2 - 1, -1, 1);
    const y = clamp((num(e.clientY, 0) / (window.innerHeight || 1)) * 2 - 1, -1, 1);
    layerEl.style.setProperty('--dws-px', (-x * 14).toFixed(1) + 'px');
    layerEl.style.setProperty('--dws-py', (-y * 10).toFixed(1) + 'px');
  };
  window.addEventListener('pointermove', parallaxHandler, { passive: true });
}
function applyFit(settings) {
  if (!layerEl) return;
  if (settings.parallax) { layerEl.setAttribute('data-parallax', ''); ensureParallax(); }
  else { layerEl.removeAttribute('data-parallax'); layerEl.style.setProperty('--dws-px', '0px'); layerEl.style.setProperty('--dws-py', '0px'); }
  layerEl.setAttribute('data-transition', TRANSITIONS.indexOf(settings.transition) >= 0 ? settings.transition : 'fade');
}
function sampleImage(url) {
  if (!url || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise(function (resolve) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      try {
        const c = document.createElement('canvas');
        c.width = 24; c.height = 14;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, 24, 14);
        const d = g.getImageData(0, 0, 24, 14).data;
        let sum = 0, r = 0, gg = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) {
          sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          r += d[i]; gg += d[i + 1]; b += d[i + 2];
        }
        const n = d.length / 4;
        resolve({ luminance: sum / n, accent: vividAccent(r / n, gg / n, b / n) });
      } catch (err) { resolve(null); }
    };
    img.onerror = function () { resolve(null); };
    img.src = url;
  });
}
function applyWallpaperVars(settings, sample) {
  if (!HAS_DOM || !document.body) return;
  const body = document.body;
  const dark = body.hasAttribute('data-ds-dark-theme');
  let scrim = clamp(settings.scrim, 0, 100) / 100;
  const luminance = sample ? sample.luminance : null;
  if (settings.autoScrim) {
    const floor = dark ? 0.14 : 0.18;
    if (luminance === null || luminance === undefined) scrim = Math.max(scrim, floor);
    else if (dark && luminance > 0.55) scrim = Math.max(scrim, Math.min(0.55, floor + (luminance - 0.55) * 0.9));
    else if (!dark && luminance < 0.45) scrim = Math.max(scrim, Math.min(0.5, floor + (0.45 - luminance) * 0.8));
  }
  body.style.setProperty('--dws-wall-opacity', String(clamp(settings.wallOpacity, 0, 100) / 100));
  body.style.setProperty('--dws-blur', clamp(settings.blurPx, 0, 40) + 'px');
  body.style.setProperty('--dws-scrim', String(Math.round(scrim * 1000) / 1000));
  body.style.setProperty('--dws-base-color', dark ? '#0b0d12' : '#ffffff');
  body.style.setProperty('--dws-glow', String(clamp(settings.glow, 0, 100) / 100));
  body.style.setProperty('--dws-vignette', String(clamp(settings.vignette, 0, 100) / 100));
  body.style.setProperty('--dws-grain', String(clamp(settings.grain, 0, 100) / 100 * 0.35));
  body.style.setProperty('--dws-accent', sample && sample.accent ? sample.accent : '120,150,255');
  body.style.setProperty('--dws-tint', settings.timeTint ? (TINTS[timePhase()] || 'transparent') : 'transparent');
  body.style.setProperty('--dws-glass-blur', clamp(settings.glassBlur, 0, 40) + 'px');
  body.style.setProperty('--dws-grade', GRADES[settings.grade] || 'none');
  if (settings.glassBlur > 0) document.documentElement.setAttribute('data-dws-glass', '');
  else document.documentElement.removeAttribute('data-dws-glass');
  baseColor = dark ? '#0b0d12' : '#ffffff';
}

/* ---------- Live scenes: WebGL fragment shaders (30fps, DPR capped) with Canvas 2D fallback ---------- */
const LIVE_ACCENTS = { aurora: '60,200,170', silk: '220,120,180', dune: '240,150,90', tide: '50,170,230', nebula: '150,110,255', ember: '240,120,50' };
const SHADER_VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const SHADER_COMMON = [
  'precision mediump float;',
  'uniform vec2 R;uniform float T;',
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return v;}',
  ''
].join('\n');
const SHADER_SCENES = {
  aurora: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.12;',
    'vec3 c=mix(vec3(.01,.035,.11),vec3(.02,.10,.20),smoothstep(-.6,.7,u.y));',
    'float band=fbm(vec2(u.x*1.6+t*2.,u.y*2.4-t*.6));',
    'float curtain=smoothstep(.42,.86,band+ .18*sin(u.x*3.+t*6.));',
    'float sway=.5+.5*sin(u.x*4.+t*3.+band*4.);',
    'vec3 g=mix(vec3(.10,.95,.72),vec3(.55,.35,1.),sway);',
    'float y=exp(-pow((u.y-.12-.22*sin(u.x*2.+t*2.))/.26,2.));',
    'c+=g*curtain*y*1.25;',
    'float s=n(u*90.+t);c+=vec3(.9,.95,1.)*step(.996,s)*.5;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  silk: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.25;',
    'vec3 c=mix(vec3(.10,.04,.18),vec3(.42,.12,.34),smoothstep(-.7,.7,u.y));',
    'for(int i=0;i<4;i++){float fi=float(i);float w=u.y+fi*.22;',
    'float f=fbm(vec2(u.x*1.2+t*.6+fi*3.1,w*2.6-t*.4));',
    'float band=smoothstep(.35,.75,f)*smoothstep(.95,.2,abs(w-.1*sin(u.x*2.+t+fi)));',
    'vec3 col=mix(vec3(1.,.42,.62),vec3(1.,.72,.45),f);',
    'c+=col*band*.55;}',
    'c+=vec3(.4,.15,.55)*.25*fbm(vec2(u.x*3.-t,u.y*3.));',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  dune: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.06;',
    'vec3 c=mix(vec3(.10,.05,.22),vec3(.90,.45,.42),smoothstep(-.7,.55,u.y));',
    'c=mix(c,vec3(1.,.80,.55),smoothstep(.1,.6,u.y)*.55);',
    'vec2 s=vec2(.30,.12);float d=length(u-s);',
    'c+=vec3(1.,.88,.65)*smoothstep(.20,.0,d)*.9;',
    'for(int i=0;i<4;i++){float fi=float(i);',
    'float ridge=.55-fi*.22+.08*sin(u.x*(3.+fi)+t*4.+fi*1.7)+.04*fbm(vec2(u.x*4.+fi,t+fi));',
    'float m=smoothstep(ridge+.008,ridge-.008,u.y-.6);',
    'vec3 rc=mix(vec3(.62,.22,.42),vec3(.16,.06,.18),fi/3.);',
    'c=mix(c,rc,m);}',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  tide: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.35;',
    'vec3 c=mix(vec3(.01,.05,.13),vec3(.05,.24,.38),smoothstep(-.7,.6,u.y));',
    'for(int i=0;i<6;i++){float fi=float(i);',
    'float y=-.55+fi*.20+.05*sin(u.x*(5.+fi)+t*(1.+fi*.2)+fi*1.3);',
    'float w=.012+.006*sin(u.x*9.-t*2.+fi);',
    'float line=smoothstep(w,0.,abs(u.y-y));',
    'c+=vec3(.35,.85,1.)*line*(.18+.07*fi);}',
    'float sp=fbm(vec2(u.x*3.+t*.3,u.y*6.-t));',
    'c+=vec3(.4,.8,1.)*smoothstep(.62,.85,sp)*.18;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  nebula: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.05;',
    'vec3 c=vec3(.015,.02,.06);',
    'for(int i=0;i<3;i++){float fi=float(i);',
    'vec2 p=u*(1.6+fi*.8)+vec2(t*(1.+fi),-t*.6)+fi*4.3;',
    'float f=fbm(p+fbm(p*1.7+t)*1.4);',
    'vec3 col=mix(vec3(.35,.2,.85),vec3(.95,.35,.65),smoothstep(.3,.8,f));',
    'c+=col*pow(f,2.2)*.9;}',
    'float s=n(u*110.+floor(t*3.));c+=vec3(1.)*step(.994,s)*.8;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  ember: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.18;',
    'vec3 c=mix(vec3(.05,.02,.02),vec3(.55,.18,.05),smoothstep(-.6,.55,u.y));',
    'float f=fbm(vec2(u.x*2.2+t*.4,u.y*3.2-t*.8));',
    'c+=vec3(1.,.55,.15)*pow(f,2.6)*1.4;',
    'float glow=exp(-length(u-vec2(.0,-.35))*3.2);',
    'c+=vec3(1.,.72,.3)*glow*.55;',
    'float sp=n(u*70.+vec2(0.,-t*3.));',
    'c+=vec3(1.,.6,.25)*step(.992,sp)*.9;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
};
const LIVE_ACCENTS_OLD = LIVE_ACCENTS;
let glState = null;
let liveMode = 'canvas';
function glCompile(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
  return s;
}
function initGL(canvas, sceneId) {
  if (!canvas || !SHADER_SCENES[sceneId]) return null;
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }); } catch (err) { gl = null; }
  if (!gl) return null;
  const vs = glCompile(gl, gl.VERTEX_SHADER, SHADER_VS);
  const fs = glCompile(gl, gl.FRAGMENT_SHADER, SHADER_COMMON + SHADER_SCENES[sceneId]);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl.deleteProgram(prog); return null; }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.useProgram(prog);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  return { gl: gl, prog: prog, buf: buf, uR: gl.getUniformLocation(prog, 'R'), uT: gl.getUniformLocation(prog, 'T'), scene: sceneId };
}
function glResize() {
  if (!glState || !liveCanvas) return;
  const gl = glState.gl;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.round((liveCanvas.clientWidth || window.innerWidth || 1280) * dpr * 0.6));
  const h = Math.max(1, Math.round((liveCanvas.clientHeight || window.innerHeight || 720) * dpr * 0.6));
  if (liveCanvas.width !== w || liveCanvas.height !== h) { liveCanvas.width = w; liveCanvas.height = h; }
  gl.viewport(0, 0, w, h);
}
function drawGLFrame(t) {
  if (!glState) return;
  const gl = glState.gl;
  glResize();
  gl.uniform2f(glState.uR, liveCanvas.width, liveCanvas.height);
  gl.uniform1f(glState.uT, t);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function disposeGL() {
  if (!glState) return;
  const gl = glState.gl;
  try {
    gl.deleteBuffer(glState.buf); gl.deleteProgram(glState.prog);
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
  } catch (err) {}
  glState = null;
}
/* A canvas element is permanently bound to its first context type, so every live
 * scene start gets a fresh element: WebGL first, Canvas 2D only as fallback. */
function createLiveCanvas() {
  const c = document.createElement('canvas');
  c.className = 'dws-live';
  c.width = 320; c.height = 180;
  c.setAttribute('aria-hidden', 'true');
  return c;
}
/* Fallback Canvas 2D scenes for hosts without WebGL. */
const LIVE_ACCENTS_C2D = LIVE_ACCENTS;
let liveBgCache = null;
let liveBgKey = '';
function liveBg(g, w, h, id) {
  const key = id + ':' + w + 'x' + h;
  if (liveBgKey === key && liveBgCache) return liveBgCache;
  const grad = g.createLinearGradient(0, 0, 0, h);
  if (id === 'silk') { grad.addColorStop(0, '#1a0f2e'); grad.addColorStop(0.5, '#3a1545'); grad.addColorStop(1, '#6a1f4a'); }
  else if (id === 'dune') { grad.addColorStop(0, '#2a1636'); grad.addColorStop(0.45, '#a8446e'); grad.addColorStop(0.75, '#f0a26a'); grad.addColorStop(1, '#ffe0b0'); }
  else if (id === 'tide') { grad.addColorStop(0, '#03101f'); grad.addColorStop(0.5, '#0a2c4c'); grad.addColorStop(1, '#0d4a6b'); }
  else if (id === 'nebula') { grad.addColorStop(0, '#05060f'); grad.addColorStop(0.5, '#1e1550'); grad.addColorStop(1, '#5a1a5e'); }
  else if (id === 'ember') { grad.addColorStop(0, '#0d0605'); grad.addColorStop(0.55, '#4a1608'); grad.addColorStop(1, '#a8401a'); }
  else { grad.addColorStop(0, '#06142b'); grad.addColorStop(1, '#0b1f3a'); }
  liveBgKey = key; liveBgCache = grad;
  return grad;
}
function liveAurora(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#06142b'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const base = h * (0.22 + i * 0.12);
    const amp = h * (0.10 + i * 0.03);
    const grad = g.createLinearGradient(0, base - amp, 0, base + amp * 2.4);
    grad.addColorStop(0, 'rgba(60,255,200,0)');
    grad.addColorStop(0.35, i % 2 ? 'rgba(130,110,255,0.5)' : 'rgba(50,240,200,0.55)');
    grad.addColorStop(1, 'rgba(20,80,160,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) {
      const y = base + Math.sin(x * 0.012 + t * (0.5 + i * 0.13) + i * 1.7) * amp + Math.sin(x * 0.027 - t * 0.7 + i) * amp * 0.4;
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
}
function liveSilk(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'silk'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) {
    const y0 = h * (0.15 + i * 0.17);
    const grad = g.createLinearGradient(0, y0 - 20, 0, y0 + 30);
    grad.addColorStop(0, i % 2 ? 'rgba(255,170,120,0)' : 'rgba(255,140,180,0)');
    grad.addColorStop(0.5, i % 2 ? 'rgba(255,170,120,0.34)' : 'rgba(255,140,190,0.38)');
    grad.addColorStop(1, 'rgba(120,60,200,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y = y0 + Math.sin(x * 0.02 + t * (0.6 + i * 0.1) + i * 2.1) * 22 + Math.sin(x * 0.05 - t * 0.9 + i) * 8;
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
}
function liveDune(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'dune'); g.fillRect(0, 0, w, h);
  const sun = g.createRadialGradient(w * 0.68, h * 0.42, 2, w * 0.68, h * 0.42, h * 0.36);
  sun.addColorStop(0, 'rgba(255,240,200,0.9)'); sun.addColorStop(1, 'rgba(255,200,140,0)');
  g.fillStyle = sun; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) {
    const base = h * (0.55 + i * 0.12);
    const cols = ['#7a2a52', '#5a1f42', '#3d1633', '#26102a'];
    g.fillStyle = cols[i];
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y = base + Math.sin(x * (0.014 + i * 0.004) + t * (0.25 + i * 0.06) + i * 1.3) * (14 - i * 2);
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
}
function liveTide(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'tide'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) {
    const y0 = h * (0.18 + i * 0.095);
    g.strokeStyle = 'rgba(120,220,255,' + (0.05 + (i % 3) * 0.035) + ')';
    g.lineWidth = 1 + (i % 3) * 0.6;
    g.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = y0 + Math.sin(x * 0.03 + t * (0.7 + i * 0.12) + i * 1.9) * 5 + Math.sin(x * 0.08 - t * 0.5 + i) * 2.2;
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  }
  const sheen = g.createLinearGradient(0, 0, w, 0);
  sheen.addColorStop(0, 'rgba(60,200,255,0)'); sheen.addColorStop(0.5 + Math.sin(t * 0.3) * 0.3, 'rgba(120,230,255,0.12)'); sheen.addColorStop(1, 'rgba(60,200,255,0)');
  g.fillStyle = sheen; g.fillRect(0, 0, w, h);
}
function liveNebula(g, w, h, t) {
  g.fillStyle = liveBg(g, w, h, 'nebula'); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const cx = w * (0.3 + 0.2 * i) + Math.sin(t * 0.2 + i) * 20;
    const cy = h * (0.35 + 0.12 * i) + Math.cos(t * 0.17 + i) * 12;
    const rad = w * (0.34 + 0.08 * i);
    const rg = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
    rg.addColorStop(0, i % 2 ? 'rgba(150,110,255,0.32)' : 'rgba(255,120,190,0.28)');
    rg.addColorStop(1, 'rgba(20,20,60,0)');
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }
  g.globalCompositeOperation = 'source-over';
}
function liveEmber(g, w, h, t) {
  g.fillStyle = liveBg(g, w, h, 'ember'); g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(w * 0.5, h * 0.9, 4, w * 0.5, h * 0.9, h * 0.9);
  glow.addColorStop(0, 'rgba(255,170,80,0.55)'); glow.addColorStop(1, 'rgba(255,80,20,0)');
  g.fillStyle = glow; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,190,110,0.8)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 53.7 + Math.sin(t * 0.4 + i) * 14) % w;
    const y = h - ((t * (10 + (i % 5) * 4) + i * 37) % (h * 1.1));
    g.beginPath(); g.arc(x, y, 0.8 + (i % 3) * 0.5, 0, 6.283); g.fill();
  }
}
function drawLiveFrame(t) {
  if (glState) { drawGLFrame(t); return; }
  if (!liveCtx) return;
  const w = 320, h = 180;
  if (liveScene === 'aurora') liveAurora(liveCtx, w, h, t);
  else if (liveScene === 'silk') liveSilk(liveCtx, w, h, t);
  else if (liveScene === 'dune') liveDune(liveCtx, w, h, t);
  else if (liveScene === 'nebula') liveNebula(liveCtx, w, h, t);
  else if (liveScene === 'ember') liveEmber(liveCtx, w, h, t);
  else liveTide(liveCtx, w, h, t);
}
function liveTick(now) {
  if (!liveScene || !HAS_DOM) { liveRaf = 0; return; }
  if (document.hidden || !layerEl || layerEl.getAttribute('data-kind') !== 'scene') { liveRaf = 0; return; }
  if (now - (liveTick.last || 0) >= LIVE_FRAME_MS) {
    liveTick.last = now;
    drawLiveFrame((now - liveT0) / 1000);
  }
  liveRaf = window.requestAnimationFrame(liveTick);
}
function startLiveLoop() {
  if (liveRaf) return;
  if (prefersReducedMotion()) { drawLiveFrame(0); return; }
  if (!glState && !liveCtx) return;
  liveT0 = performance.now();
  liveTick.last = 0;
  liveRaf = window.requestAnimationFrame(liveTick);
}
function stopLiveLoop() {
  if (liveRaf) { window.cancelAnimationFrame(liveRaf); liveRaf = 0; }
  liveScene = '';
}
function startLiveScene(sceneId) {
  liveScene = sceneId;
  disposeGL();
  glState = null;
  if (liveCanvas && liveCanvas.parentNode) {
    const fresh = createLiveCanvas();
    liveCanvas.parentNode.replaceChild(fresh, liveCanvas);
    liveCanvas = fresh;
  }
  liveCtx = null;
  if (liveCanvas) {
    if (!prefersReducedMotion() && !document.hidden) glState = initGL(liveCanvas, sceneId);
    if (glState) { startLiveLoop(); return; }
    if (liveCanvas.getContext) liveCtx = liveCanvas.getContext('2d');
    if (liveCtx) { liveCtx.setTransform(1, 0, 0, 1, 0, 0); liveCtx.clearRect(0, 0, 320, 180); }
    if (prefersReducedMotion() || document.hidden) { drawLiveFrame(0); return; }
  }
  startLiveLoop();
}
function setImage(url, seq) {
  if (!stageEl) return;
  const div = document.createElement('div');
  div.className = 'dws-media';
  div.style.backgroundImage = 'url("' + escapeUrl(url) + '")';
  stageEl.appendChild(div);
  mediaEls.push(div);
  const activate = function () {
    if (seq !== mediaSeq) { try { div.remove(); } catch (err) {} return; }
    div.classList.add('is-in');
    setTimeout(function () {
      for (let i = mediaEls.length - 1; i >= 0; i--) {
        if (mediaEls[i] !== div) { try { mediaEls[i].remove(); } catch (err) {} mediaEls.splice(i, 1); }
      }
    }, 820);
  };
  if (window.requestAnimationFrame) window.requestAnimationFrame(activate); else activate();
}

function syncMedia(settings) {
  if (!HAS_DOM) return;
  const layer = ensureLayer();
  if (!layer) return;
  const seq = (mediaSeq += 1);
  let kind = 'image', url = null, sceneId = '';
  if (settings.source === 'scene') {
    kind = 'scene'; sceneId = settings.sceneId || DEFAULT_SETTINGS.sceneId;
  } else if (settings.source === 'url' && settings.url) {
    kind = settings.urlMediaType === 'video' ? 'video' : 'image'; url = settings.url;
  } else if (settings.source === 'library' && settings.mediaId) {
    const item = settings.library.filter(function (x) { return x.id === settings.mediaId; })[0];
    if (item) {
      kind = item.mediaType;
      mediaUrlFor(item, settings).then(function (resolved) {
        if (seq !== mediaSeq) return;
        settle(resolved, kind, settings, seq);
      });
      return;
    }
  }
  settle(url, kind, settings, seq, sceneId);
}
function settle(url, kind, settings, seq, sceneId) {
  if (seq !== mediaSeq || !layerEl) return;
  if (kind === 'scene') {
    stopVideo();
    clearMediaEls();
    layerEl.setAttribute('data-kind', 'scene');
    startLiveScene(sceneId || settings.sceneId || DEFAULT_SETTINGS.sceneId);
    applyWallpaperVars(settings, { luminance: 0.3, accent: LIVE_ACCENTS[liveScene] || '120,150,255' });
    return;
  }
  stopLiveLoop();
  if (!url) {
    layerEl.setAttribute('data-kind', 'image');
    clearMediaEls();
    applyWallpaperVars(settings, null);
    return;
  }
  if (kind === 'video') {
    clearMediaEls();
    layerEl.setAttribute('data-kind', 'video');
    if (videoEl.getAttribute('src') !== url) {
      videoEl.setAttribute('src', url);
      if (document.hidden || prefersReducedMotion()) videoEl.pause();
      else { const p = videoEl.play(); if (p && p.catch) p.catch(function () {}); }
    }
    ensureVisibilityHandler();
    applyWallpaperVars(settings, null);
    return;
  }
  stopVideo();
  layerEl.setAttribute('data-kind', 'image');
  setImage(url, seq);
  applyWallpaperVars(settings, null);
  sampleImage(url).then(function (sample) {
    if (seq === mediaSeq) applyWallpaperVars(settings, sample);
  });
}
function stopTimers() {
  if (slideTimer) { clearInterval(slideTimer); slideTimer = 0; }
  if (tintTimer) { clearInterval(tintTimer); tintTimer = 0; }
}
function scheduleDynamic(settings) {
  stopTimers();
  if (!settings.enabled) return;
  if (settings.slideshow.enabled && settings.library.length > 1) {
    slideTimer = setInterval(function () {
      const ctrl = controllerRef;
      if (!ctrl || document.hidden) return;
      const cur = ctrl.getSnapshot();
      if (!cur.library.length) return;
      ctrl.nextWallpaper();
    }, clamp(settings.slideshow.intervalMin, 1, 60) * 60000);
  }
  if (settings.timeTint) {
    const tick = function () {
      const ctrl = controllerRef;
      if (!ctrl) return;
      const cur = ctrl.getSnapshot();
      if (cur.timeTint && HAS_DOM && document.body) document.body.style.setProperty('--dws-tint', TINTS[timePhase()] || 'transparent');
    };
    tick();
    tintTimer = setInterval(tick, 60000);
  }
}
function applyAll(settings, themeService, controller) {
  if (!HAS_DOM) return;
  controllerRef = controller || controllerRef;
  ensureBaseStyle();
  const root = document.documentElement;
  if (!settings.enabled) { teardown(); return; }
  ensureLayer();
  root.setAttribute('data-dws-active', '');
  applyThemeLayer(settings, themeService);
  startForegroundCompat();
  applyFit(settings);
  syncMedia(settings);
  scheduleLayerMount();
  scheduleDynamic(settings);
}
function applyPatch(settings, themeService, controller) {
  if (!HAS_DOM) return;
  controllerRef = controller || controllerRef;
  ensureBaseStyle();
  if (!settings.enabled) { teardown(); return; }
  const root = document.documentElement;
  if (!layerEl || !root.hasAttribute('data-dws-active')) { applyAll(settings, themeService, controllerRef); return; }
  applyThemeLayer(settings, themeService);
  scheduleForegroundScan();
  applyFit(settings);
  syncMedia(settings);
  scheduleLayerMount();
  scheduleDynamic(settings);
}
function teardown() {
  if (!HAS_DOM) return;
  for (let i = 0; i < mountTimers.length; i++) clearTimeout(mountTimers[i]);
  mountTimers = [];
  stopForegroundCompat();
  disposeThemeLayer();
  stopTimers();
  stopVideo();
  stopLiveLoop();
  disposeGL();
  if (visibilityHandler && document.removeEventListener) document.removeEventListener('visibilitychange', visibilityHandler);
  visibilityHandler = null;
  if (parallaxHandler && typeof window !== 'undefined') window.removeEventListener('pointermove', parallaxHandler);
  parallaxHandler = null;
  clearMediaEls();
  revokeAll();
  mediaSeq += 1;
  if (layerEl && layerEl.parentNode) layerEl.parentNode.removeChild(layerEl);
  purgeLayers(null);
  layerEl = null; stageEl = null; videoEl = null; liveCanvas = null; liveCtx = null;
  document.documentElement.removeAttribute('data-dws-active');
  document.documentElement.removeAttribute('data-dws-glass');
  const body = document.body;
  if (body) {
    ['--dws-wall-opacity', '--dws-blur', '--dws-scrim', '--dws-base-color', '--dws-glow', '--dws-vignette', '--dws-grain', '--dws-accent', '--dws-tint', '--dws-glass-blur', '--dws-grade'].forEach(function (k) { body.style.removeProperty(k); });
  }
}