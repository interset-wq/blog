# interset-wq 的博客

基于 [Astro](https://astro.build) 官方 blog 模板构建，部署于 GitHub Pages。

- 线上地址：https://interset-wq.github.io/blog/
- RSS：https://interset-wq.github.io/blog/rss.xml
- 旧站（迁移期保留）：https://d111kc.top/legacy/

## 写文章

在 `src/content/blog/` 下新建 `.md` 或 `.mdx` 文件：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-08
tags: ["tag1"]
---

正文……
```

## 本地开发

```bash
pnpm install
pnpm dev      # http://localhost:4321/blog/
pnpm build    # 输出到 dist/
```

推送 main 分支后 GitHub Actions 自动构建部署（`.github/workflows/deploy.yml`）。
