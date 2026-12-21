# dsh-wallpaper-studio-apple 发布计划

## 决策

- 目标：把动态壁纸插件的 Apple HIG  redesign 固化为可分发 DSH bundle-client 插件。
- 形态：`bundle-client`，Host 半区仅提供 bundle 入口，浏览器半区承担全部功能。
- 分发：GitHub 源仓库 `github:xiaojiuop/dsh-wallpaper-studio-apple#main`，构建产物 `lib/` 入库。
- 包管理：pnpm；构建脚本零依赖，可由 DSH 运行时 Node 执行。

## 已完成

- [x] Apple HIG 设置卡片：分组列表、胶囊按钮、51×31 系统开关、16:9 预览、容器自适应。
- [x] 删除 6 套内置渐变与内置壁纸入口。
- [x] 填充方式 `cover / contain / tile` 分段控件。
- [x] 关闭壁纸后仍可配置。
- [x] 场景预设：阅读、沉浸、玻璃、柔和。
- [x] JSON 配置导入导出。
- [x] 上传校验：图片 50 MB、视频 200 MB；格式、空文件、配额、并发上传状态。
- [x] http(s) 直链校验与预览错误状态。
- [x] 视频后台标签页与 Reduce Motion 暂停。
- [x] 增量 apply：壁纸变量、令牌、媒体、填充分别更新。
- [x] 按钮透明扫描改为 MutationObserver + requestAnimationFrame。
- [x] 源码拆分为 `src/parts/*.js`，构建时聚合。
- [x] 本地校验：`check-client-bundle`、`selfcheck`、`smoke`、`progress-check` 全部通过。
- [x] npm 发布 dry-run 通过。

## 验证

- `check-client-bundle`：通过
- `selfcheck`：37 项
- `smoke`：28 项
- `progress-check`：25 项
- `pnpm publish --dry-run`：exit 0

## 发布

- GitHub：`https://github.com/xiaojiuop/dsh-wallpaper-studio-apple`
- 安装：`dsh plugin --profile desktop add github:xiaojiuop/dsh-wallpaper-studio-apple#main`
