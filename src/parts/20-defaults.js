/* ======================================================================
 * 默认值 / 场景预设
 * ==================================================================== */

const DEFAULT_SETTINGS = {
  enabled: true,
  wallOpacity: 100,
  blurPx: 0,
  uiBlurPx: 18,
  scrim: 18,
  baseAlpha: 0,
  surfaceAlpha: 78,
  inputAlpha: 88,
  menuAlpha: 92,
  fit: 'cover',
  media: { kind: 'none' },
};

/* 场景预设：只改视觉参数，保留当前壁纸与启用状态。 */
const SCENES = [
  {
    id: 'read',
    label: 'sceneRead',
    values: { wallOpacity: 88, blurPx: 8, uiBlurPx: 20, scrim: 34, baseAlpha: 6, surfaceAlpha: 82, inputAlpha: 90, menuAlpha: 94 },
  },
  {
    id: 'immersive',
    label: 'sceneImmersive',
    values: { wallOpacity: 100, blurPx: 0, uiBlurPx: 10, scrim: 8, baseAlpha: 0, surfaceAlpha: 68, inputAlpha: 78, menuAlpha: 84 },
  },
  {
    id: 'glass',
    label: 'sceneGlass',
    values: { wallOpacity: 96, blurPx: 4, uiBlurPx: 28, scrim: 16, baseAlpha: 0, surfaceAlpha: 74, inputAlpha: 84, menuAlpha: 88 },
  },
  {
    id: 'calm',
    label: 'sceneCalm',
    values: { wallOpacity: 70, blurPx: 14, uiBlurPx: 12, scrim: 22, baseAlpha: 10, surfaceAlpha: 86, inputAlpha: 92, menuAlpha: 94 },
  },
];

