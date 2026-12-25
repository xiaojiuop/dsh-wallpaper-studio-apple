/* ======================================================================
 * 插件导出（闭包工厂的返回值 = 浏览器 fiber 的插件模块表）
 * ==================================================================== */

exports.name = PLUGIN_ID;
exports.inject = ['slots', 'locale', 'layout'];

exports.apply = function apply(ctx) {
  ensureBaseStyle();

  const store = createStore(loadSettings());
  const controller = createController(store, {
    warn: function () {
      if (ctx && ctx.logger && typeof ctx.logger.warn === 'function') {
        ctx.logger.warn.apply(ctx.logger, arguments);
      }
    },
  });

  /* 文案：左侧栏面板行、面板页与卡片按钮共用同一份词典 */
  var t = typeof ctx.locale.bind === 'function' ? ctx.locale.bind(NS) : function (key) { return key; };

  /* 布局服务负责「主区面板」；旧宿主没有它时只保留设置卡片，退化不报错。 */
  function layoutService() {
    try {
      return typeof ctx.get === 'function' ? ctx.get('layout') : null;
    } catch (err) {
      return null;
    }
  }

  /* 合成后的设置页：闭包捕获 t / controller，组件不依赖宿主注入。 */
  var SettingsPage = makeSettingsPage({
    t: t,
    controller: controller,
  });

  /* 底部「面板」入口：左侧栏那个独立图标已经收掉，改由卡头这个按钮打开整页面板。 */
  function openPanel() {
    try {
      var layout = layoutService();
      if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(PANEL_ID);
    } catch (err) {
      /* 主区面板还没注册时保持原状 */
    }
  }

  function closePanel() {
    try {
      var layout = layoutService();
      if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(null);
    } catch (err) {
      /* 无布局服务时保持面板打开 */
    }
  }

  /* 首次投影 + 卸载时还原原生外观 */
  ctx.effect(
    function () {
      applyAll(store.get());
      return function () {
        teardown();
      };
    },
    'dsh-wallpaper-studio:apply'
  );

  /* 词典：设置卡片靠它拿文案（locale 必需） */
  ctx.effect(
    function () {
      return ctx.locale.register(NS, { zh: zh, en: en });
    },
    'dsh-wallpaper-studio:locale'
  );

  /* 主卡片：插件 → 已安装插件 → 本插件
   *
   * 槽位名要跟着宿主版本走（0.2.x 换过一次名，写死任意一代都会静默不显示）：
   *  - 有 `dsh-client-ui-plugin-manager` 的宿主：走 `plugins.item`，它是插件详情页里
   *    每个包自己的配置页（宿主按 `only: 包 id` 过滤，所以 options.id 必须等于包名）；
   *  - 更早的宿主（前端指南里的写法）：走 `settings.plugin.item`（keyed，key=命名空间）；
   *  - 读不到 boot graph 时两个都注册 —— `slots.inject` 对未声明的槽位只是静默等待，
   *    没被声明的那个永远不会渲染，不会出现两张卡片。
   */
  function hostHasPluginManager() {
    try {
      var boot = typeof window !== 'undefined' && window.__DSH_BOOT__;
      if (!boot || !boot.entries || typeof boot.entries.some !== 'function') return null;
      return boot.entries.some(function (e) {
        return e && e.id === '@deepseek-ai/dsh-client-ui-plugin-manager';
      });
    } catch (err) {
      return null;
    }
  }

  function registerCardSlot(name, identity, order) {
    ctx.slots.inject(name, function () {
      var options = {
        name: name,
        locale: NS,
        label: 'wallpaperStudio', /* locale 键：插件页标签文案 */
        order: order,
        inject: function () {
          var layout = layoutService();
          return {
            controller: controller,
            /* 只有宿主提供布局服务时才显示「在左侧栏打开」按钮 */
            canOpenPanel: !!(layout && typeof layout.selectPanel === 'function'),
            openPanel: openPanel,
          };
        },
      };
      options[identity] = NS;
      return ctx.slots.register(options, SettingsCard);
    });
  }

  var HAS_PLUGIN_MANAGER = hostHasPluginManager();
  /* 0.2.x：`plugins.bundle.config` 是「已安装插件 → 本包详情页」里该包自己的配置区，
     按包名 keyed（宿主用 entryKey: pkg.name 取）。注意别用 plugins.item —— 那是
     「内置插件」卡片列表的槽位，会把整张卡片塞进列表里。 */
  if (HAS_PLUGIN_MANAGER !== false) registerCardSlot('plugins.bundle.config', 'key', 0);
  if (HAS_PLUGIN_MANAGER !== true) registerCardSlot('settings.plugin.item', 'key', 100);

  /* 设置侧栏唯一入口：壁纸设置页。
   *
   * label 传函数而不是字符串：宿主用 `resolveSlotLabel` 取值（是函数就调用），
   * 传字符串会原样显示成键名；宿主 rows 的 getSnapshot 依赖 locale.revision，
   * 切语言时这个函数会被重新求值。
   *
   * 不用 `inject`：宿主渲染 section 时只透传 `{ close }`，而这条链路任何一环
   * 拿不到值时组件里的 `props.t(...)` 就会 TypeError，React 会把整块内容区卸载
   * 成空白（曾经就是这么白屏的）。SettingsPage 由 makeSettingsPage 闭包捕获
   * t / controller，不依赖任何注入值。 */
  ctx.slots.inject('settings.section', function () {
    return ctx.slots.register(
      {
        name: 'settings.section',
        id: NS,
        order: 30,
        label: function () {
          return t('nav');
        },
        locale: NS,
      },
      SettingsPage
    );
  });
  ctx.slots.inject('settings.section.icon', function () {
    return ctx.slots.register({ name: 'settings.section.icon', id: NS }, function SectionIcon(props) {
      return h(StudioGlyph, { size: (props && props.size) || 16 });
    });
  });

  /* 主区面板页面：左侧栏不再有独立入口，只由设置卡片的「面板」按钮打开。
     仍注册 main 槽位（key 固定），这样打开时布局服务能把它渲染到主区。 */
  ctx.slots.inject('main', function () {
    return ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        locale: NS,
        inject: function () {
          return {
            controller: controller,
            close: closePanel,
          };
        },
      },
      StudioPanel
    );
  });
};