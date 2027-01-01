# Miles 聚合页架构

英文版 `index.html` 和简体中文版 `cn.html` 各自声明文档语言，以相对链接手动切换，并用 `aria-current="page"` 标记当前版。两版共用 `styles.css`，支持手机单列、桌面双列、链接换行和键盘焦点。站点仅使用 HTML/CSS。

使用 Node.js 22 或更高版本，无需安装 npm 依赖。运行 `npm run build` 生成 `dist/index.html`、`dist/cn.html` 和 `dist/styles.css`，浏览器可直接打开。运行 `npm test` 在临时目录构建并检查文件、切换链接、地区目录和样式。

## MIL-221 公开入口核验

本地核验于 2026-12-31（纽约时间）。Apple Lookup 使用 `id=6851710357,6852664353,6827077429` 分别查询 [美国区](https://itunes.apple.com/lookup?id=6851710357,6852664353,6827077429&country=us) 和 [中国区](https://itunes.apple.com/lookup?id=6851710357,6852664353,6827077429&country=cn)。美区返回三款，中国区返回一款。三款的 Apple Lookup 开发者均为敏 龚。

| 项目 | 美国区 | 中国区 | 支持或源码（访问返回 HTTP 200） |
| --- | --- | --- | --- |
| Mendshot | [6851710357](https://apps.apple.com/us/app/mendshot-site-photo-reports/id6851710357) | 无记录 | [官方支持](https://spiritgs2002.github.io/mendshot-site/support.html) |
| CaffCurve | [6852664353](https://apps.apple.com/us/app/caffcurve-caffeine-cutoff/id6852664353) | 无记录 | [官方支持](https://spiritgs2002.github.io/app-legal/caffcurve/support.html) |
| One Stroke / 一笔勾销 | [6827077429](https://apps.apple.com/us/app/one-stroke-minimal-to-do/id6827077429) | [6827077429](https://apps.apple.com/cn/app/id6827077429) | [中英文官方支持与反馈](https://spiritgs2002.github.io/sticky-notes-site/privacy-policy.html)，与隐私政策同页 |
| ai-dev-team-kit | 源码入口 | 源码入口 | [GitHub 仓库](https://github.com/spiritgs2002/ai-dev-team-kit) |

当前网络以 `curl -L` 访问三个美区入口，最终均落到中国区商店首页 `https://apps.apple.com/cn/iphone/today`（HTTP 200）。美区目录已核验，美区产品页的实际可达性待在对应 storefront 复验。中国区一笔勾销短链接跳转至含原应用 ID 的中国区产品页，返回 HTTP 200。
