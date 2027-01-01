# Miles 聚合页

## 产品目标

为 Miles 的项目提供英文海外版和简体中文中国区版。访客可手动切换，并从当前版本直接进入适用的产品入口。

## 地区版本与目录

- 默认入口为英文海外版 `index.html`，使用美国 App Store。依次展示 Mendshot、CaffCurve、One Stroke 和 ai-dev-team-kit。
- 简体中文中国区版 `cn.html` 使用中国区 App Store。依次展示一笔勾销和 ai-dev-team-kit。
- 两版顶部都提供明确的地区切换入口，标记当前版本。直接打开任一页面即可浏览。
- 每款 App 依次提供对应 storefront 的 App Store 产品链接和官方支持页。Apple 对应区目录没有记录的 App 从该版移除。两版保留 GitHub 源码入口。
- 用 Apple Lookup 的产品 ID 和 storefront 核验目录，另行记录访问产品网页时的实际落点。详见 [架构与核验记录](ARCHITECTURE.md)。

## 人物介绍与视觉

Miles 是 45 岁的数学老师，和 AI 团队一起做 App，闲暇开 LC120 自驾。页面采用暖白背景、深墨绿文字和少量土黄点缀。手机单列、桌面双列，链接可换行并显示键盘焦点。

## MIL-221 验收范围

- 运行 `npm run build` 和 `npm test`，覆盖双版构建、语言切换、分区目录与顺序、支持及仓库链接，以及响应式和焦点样式。
- 本地浏览器核验两版的桌面及移动端布局，并用键盘双向切换。交付两版静态审核稿、截图和测试证据给 CEO-PM。
- 本次仅本地审核预览。发布 GitHub Pages 改版、更新 X 资料及 App Store 提审均等待老板审核。
