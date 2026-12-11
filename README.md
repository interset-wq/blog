<p align="center">
  <img src="./public/favicon.svg" width="88" height="88" alt="交点 · Intersect logo" />
</p>

<h1 align="center">交点 · Intersect</h1>

<p align="center">在工程与代码的交点上，记录学习、构建与折腾。</p>

<p align="center">
  <a href="https://interset-wq.github.io/blog/">线上博客</a> ·
  <a href="https://interset-wq.github.io/blog/rss.xml">RSS</a> ·
  <a href="https://github.com/interset-wq">GitHub</a>
</p>

---

## 关于

这是 **interset-wq** 的个人博客，基于 [Astro](https://astro.build) 构建，部署在 GitHub Pages。

「交点」取自 engineering × code 的交汇：土木工程的训练、写代码的实践，以及折腾服务器和工具时留下的记录。

## 特性

- 自定义品牌与 Logo（暖纸色 / 墨色 / 珊瑚橙，支持深色模式）
- 响应式布局，桌面端三栏文章网格与移动端菜单
- 客户端全文搜索（`⌘K` / `Ctrl K` / `/` 唤起）
- 文章阅读进度、目录高亮、代码复制按钮
- 标签自动聚合与标签详情页
- 每篇文章自动生成配色封面
- RSS、sitemap、OG 分享图
- Markdown / MDX 写作

## 写文章

在 `src/content/blog/` 下新建 `.md` 或 `.mdx` 文件：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-08
tags: ['Python', '后端']
---

正文……
```

标签会自动出现在标签索引中。标签链接使用 slug 形式（例如 `HTML/CSS` → `/tags/html-css/`），显示时仍保留原始名称。

## 本地开发

```bash
pnpm install
pnpm dev      # http://localhost:4321/blog/
pnpm build    # 输出到 dist/
pnpm preview  # 本地预览构建结果
```

## 目录

```text
src/
├── components/   # Header、Footer、搜索、封面等组件
├── content/blog/ # 文章
├── layouts/      # BaseLayout / BlogPost
├── pages/        # 首页、文章、标签、关于、404、RSS、搜索索引
├── styles/       # 全局设计系统
└── utils/        # 文章与标签工具函数
```

推送 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages（`.github/workflows/deploy.yml`）。
