---
title: 用 @sugarat/theme 搭建博客
date: 2026-12-18
categories:
  - 工具链
tags:
  - 博客
  - VitePress
  - sugarat
description: 记录使用 VitePress 1.x 与 @sugarat/theme 0.5.x 搭建中文博客的关键配置。
---

# 用 @sugarat/theme 搭建博客

本文记录搭建本站时的关键决策，完整配置见仓库中的 `docs/.vitepress/`。

## 依赖锁定

统一使用 `pnpm`，锁定 VitePress 1.x 稳定版与 `@sugarat/theme` 0.5.x：

```bash
pnpm add -D vitepress@1.6.4 @sugarat/theme@0.5.33
```

::: tip
pnpm 12 默认拦截原生构建脚本，需要在 `pnpm-workspace.yaml` 中写入：
```yaml
allowBuilds:
  esbuild: true
  sharp: true
```
否则 `vite` 的 esbuild 与 `sharp` 会因未编译而失败。
:::

## 配置分层

- `blog-theme.ts`：通过 `getThemeConfig` 管理主题专属配置（首页、搜索、RSS、评论等）
- `config.mts`：通过 `extends: blogTheme` 继承主题配置，再补充站点信息与导航
- `theme/index.ts`：`import BlogTheme from '@sugarat/theme'` 并引入自定义样式

## 关于独立页面

主题原生提供博客首页与文章列表，但没有独立的归档 / 分类 / 标签页。本站用普通 Markdown 页面做静态索引，不重复手写 Vue 组件。

## 部署

Cloudflare Pages 构建命令 `pnpm docs:build`，输出目录 `docs/.vitepress/dist`，Node.js 选择 20 或 22 LTS。
