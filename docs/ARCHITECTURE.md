# Miles 聚合页架构

`index.html` 按 PRD 顺序维护四项名称、简介及链接。`styles.css` 提供移动端单列、宽屏双列和键盘焦点样式。页面仅使用 HTML/CSS，无框架、客户端脚本或后端。

在项目目录运行 `npm run build` 生成 `dist/index.html` 和 `dist/styles.css`。可直接打开构建后的 HTML 预览。样式表使用相对路径，适配 GitHub Pages 项目子路径。`npm test` 使用 Node.js 内置测试运行器，在临时目录构建并检查产物、项目顺序、简介及链接。安装 Node.js 22 或更高版本即可运行，无需安装 npm 依赖。

## 公开入口核验

| 项目 | 入口 | 匿名 GET 和归属依据 |
| --- | --- | --- |
| Mendshot | [产品支持](https://spiritgs2002.github.io/mendshot-site/) | HTTP 200，标题为 Mendshot Support，与项目商店文案登记的支持站点同源 |
| CaffCurve | [产品支持](https://spiritgs2002.github.io/app-legal/caffcurve/support.html) | HTTP 200，标题为 CaffCurve Support，URL 与上架文案一致 |
| 一笔勾销 | [中国区 App Store](https://apps.apple.com/cn/app/id6827077429) | HTTP 200，标题为一笔勾销·极简待办，Apple 查询返回敏 龚，Bundle ID 为 `com.andy.stickynotes` |
| ai-dev-team-kit | [GitHub 仓库](https://github.com/spiritgs2002/ai-dev-team-kit) | HTTP 200，公开仓库属 `spiritgs2002`，与本地 Git origin 一致 |

Apple 查询返回 Mendshot 的 `app.mendshot.ios` 和 CaffCurve 的 `com.caffcurve.app`，开发者均为敏 龚。两项的美国区商店链接从当前网络访问会转到中国区商店首页，因此此版使用官方支持页。

部署、X 简介更新及独立 QA 由 MIL-210 后续步骤执行。App Store 提审等待老板确认。
