---
title: 你好，VitePress
date: 2026-12-19
categories:
  - 前端
tags:
  - VitePress
  - 静态站点
description: 一篇关于 VitePress 的示例文章，演示代码块、表格、容器与文章元数据。
top: true
---

# 你好，VitePress

这是博客的第一篇文章，用来演示 VitePress 与 `@sugarat/theme` 的原生写作能力。

## 代码块

VitePress 原生支持代码行高亮与一键复制：

```js{1,3-4}
// 高亮第 1、3、4 行
const site = {
  title: "Ceres's Notes",
  engine: 'VitePress',
}
console.log(site)
```

## 表格

| 能力 | 来源 | 是否需要手写 |
| --- | --- | --- |
| 博客首页 | `@sugarat/theme` | 否 |
| 阅读时间 / 字数 | `@sugarat/theme` | 否 |
| Pagefind 搜索 | `@sugarat/theme` | 否 |
| RSS | `@sugarat/theme` | 否 |

## 容器

::: tip
主题内置容器样式，写文章时直接使用 `::: tip` 即可。
:::

::: warning
示例封面图与头像请放到 `docs/public/`，不要在文章里引用不存在的本地路径，避免 404。
:::

## 任务列表

- [x] 搭建博客骨架
- [x] 配置主题
- [ ] 写更多文章

## 小结

把配置交给主题，把精力留给内容。
