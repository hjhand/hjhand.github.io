# AGENTS.md

Instructions for coding agents working in this Valaxy blog. This is a user site, not the Valaxy framework repository.

## Commands

Use Node.js `>=22.12.0` and the pnpm version pinned in `package.json`'s `packageManager` field. The deployment workflow uses Node.js LTS. Keep `pnpm-workspace.yaml`; it records dependency build permissions.

```bash
pnpm install
pnpm dev
pnpm build
pnpm serve
pnpm exec valaxy new your-post-slug
```

`pnpm dev` serves the site at the `Preview` address, usually `http://localhost:4859/`. `pnpm build` writes a static site to `dist/`. `pnpm serve` previews that output and does not rebuild it.

## Where to edit

- `pages/posts/` — Markdown posts. Frontmatter between `---` sets title, date, tags, and other metadata.
- `site.config.ts` — site title, author, description, and the production `url` (`defineSiteConfig`).
- `valaxy.config.ts` — theme and framework options (`defineValaxyConfig`). Yun's large home-page text is `themeConfig.banner.title`.
- `styles/`, `components/`, `layouts/`, and `locales/` — optional overrides. A file here replaces the theme file with the same name.

Replace `https://example.com/` in `site.config.ts` before publishing. The sitemap, RSS, and `llms.txt` use that address.

## AI-readable output

This project sets `llms.enable: true`. `pnpm build` writes `dist/llms.txt`, `dist/llms-full.txt`, and raw post Markdown under `dist/`. Those files publish post Markdown with the site. Turn that off with `llms.enable: false` in `site.config.ts`.

MCP is off. The commented example in `valaxy.config.ts` points at https://valaxy.site/guide/work-with-ai#mcp. Leave it commented unless you want the local read-only dev server.

## Conventions

- Install and add packages with pnpm.
- Use the `defineSiteConfig` and `defineValaxyConfig` helpers from `valaxy`.
- Check unfamiliar APIs against the installed package or https://valaxy.site/guide/getting-started.
- Keep edits inside this site. Do not change `node_modules` or assume framework defaults from an older scaffold.

## 会话交接（Handoff）

任何 AI 在本项目开始工作前，必须先读取本文件的「当前状态」和「更新日志」最后一节。完成任务后，必须把本次结果以**追加**方式写入「更新日志」，不要覆盖旧内容。下面的「当前状态」优先于上文通用说明中的过时默认值。

追加格式：

```md
### YYYY-MM-DD HH:mm — 简短主题
- 目标：
- 做了什么：
- 关键结论 / 决策：
- 改动文件：
- 待办 / 遗留问题：
```

## 当前状态（2026-12-12）

- 仓库：`hjhand/hjhand.github.io`，线上地址 `https://hjhand.github.io/`（用户站点，根目录，无需 `base`）。
- 账号：GitHub 用户名 `hjhand`；站点名 `花锵鱼的博客`；作者 `花锵鱼`。
- 环境：cmd 中 Node `v24.13.1` / npm `11.8.0`；全局 pnpm `12.29.0`；项目 `packageManager` 锁定 pnpm `12.5.1`；npm 源已换成 `https://registry.npmmirror.com`。
- `site.config.ts`：`url`、`author.link` 均为 `https://hjhand.github.io/`；`subtitle: ''`（移除默认英文副标题）；`description: '让我们摆脱大数据'`；`llms.enable: false`；GitHub 社交链接为 `https://github.com/hjhand`。
- `valaxy.config.ts`：`theme: 'yun'`；`themeConfig.say` 使用本地 `api: '/say.json'` 并关闭 hitokoto；页脚 `icon.url` 为线上地址，`title` 为 `花锵鱼的博客`；`beian.enable: false`。
- 文章：`pages/posts/hello-valaxy.md`（《我的第一篇文章》，`top: 1`）、`pages/posts/markdown-syntax-demo.md`（《Markdown 语法完整示例[AI出品教程]》）。测试文章 `hello.md` 已删除。
- 资源：头像 `public/images/avatar.jpg`；首页语录 `public/say.json`（三条，含 `\n` 换行）；`styles/index.scss` 有 `.say-content { white-space: pre-line; }`。
- 部署：GitHub Actions 工作流 `.github/workflows/gh-pages.yml` 已启用，Source 为 GitHub Actions，Enforce HTTPS 已开。最近提交 `ec8302c 移除首页默认英文副标题`。
- 已忽略：`.valaxy/`、`.gitignore` 中已加入；`dist/`、`node_modules/` 不提交。

### 踩过的坑（不要重复）

- 文章第一行必须是 `---`，漏掉会导致 frontmatter 失效，RSS 构建时报 `Cannot read properties of undefined (reading 'replace')`，Actions 失败、线上不更新。
- Valaxy 构建会检查站内死链；删除文章前先清理指向它的链接。
- `pnpm dev` 启动后新增的 `public/` 文件可能不被识别，需重启 dev server；但 `pnpm build` 产物正常。
- push 前本地跑 `pnpm build` 可提前发现绝大多数发布问题。
- Windows 的 `LF will be replaced by CRLF` 警告无害。
- 每次提交都要写说明；曾出现空提交导致定位困难。

## 更新日志

### 2026-12-12 15:20 — 建立会话交接机制
- 目标：让每个新 AI 窗口都能接续上下文，不重复踩坑。
- 做了什么：在 `AGENTS.md` 中新增「会话交接 / 当前状态 / 更新日志」；配置本地语录 `public/say.json`；移除默认英文副标题；完善两篇文章 description；删除测试文章；修复过 frontmatter 构建失败；完成首次 GitHub Pages 部署并验证线上可访问。
- 关键结论 / 决策：采用 Valaxy + GitHub Pages 零成本免备案路线；仓库名用 `用户名.github.io` 免去 `base` 配置；用 `AGENTS.md` 作为跨窗口交接文档。
- 改动文件：`AGENTS.md`、`site.config.ts`、`valaxy.config.ts`、`styles/index.scss`、`public/say.json`、`pages/posts/*.md`、`.gitignore`。
- 待办 / 遗留问题：等 Actions 跑完确认线上副标题消失；本地 `pnpm dev` 需重启以加载新语录；后续可考虑自定义域名、分享图 `ogImage`、轻量统计。
