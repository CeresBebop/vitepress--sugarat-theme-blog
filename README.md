# Ceres's Notes

基于 [VitePress](https://vitepress.dev/) 1.x 与 [@sugarat/theme](https://theme.sugarat.top/) 0.5.x 的中文个人技术博客。

## 本地开发

```bash
pnpm install
pnpm docs:dev      # http://localhost:5173
pnpm docs:build    # 构建到 docs/.vitepress/dist
pnpm docs:preview  # 本地预览构建产物
```

## 技术栈

- Node.js 20 / 22 LTS
- pnpm（依赖锁定见 `pnpm-lock.yaml`）
- VitePress `1.6.4`（稳定版）
- `@sugarat/theme` `0.5.33`
- `pagefind` `1.6.0`（主题的 Pagefind 插件构建时会调用 `npx pagefind`，需显式安装）
- 主题内置：博客首页、文章元数据、Pagefind 搜索、RSS、Giscus 评论、回到顶部、推荐文章

## 目录结构

```
docs/
├── .vitepress/
│   ├── blog-theme.ts        # 主题配置（getThemeConfig）
│   ├── config.mts           # 站点配置（extends blogTheme）
│   ├── theme/
│   │   ├── index.ts         # 主题入口
│   │   └── custom.css       # 中文阅读体验微调
│   └── dist/                # 构建输出（gitignore）
├── index.md                 # 博客首页
├── about/                   # 关于页
├── archives/                # 归档索引
├── tags/                    # 分类 / 标签索引
├── posts/                   # 博文
└── public/                  # 静态资源（favicon.svg 等）
```

## 部署到 Cloudflare Pages

| 项目 | 值 |
| --- | --- |
| 构建命令 | `pnpm docs:build` |
| 输出目录 | `docs/.vitepress/dist` |
| Node.js 版本 | `20` 或 `22`（LTS） |
| 根目录 | `/` |

站点域名：`https://blog.example.com`。部署到 GitHub Pages 项目页时，把 `docs/.vitepress/config.mts` 中的 `base` 改为 `/<repo-name>/`。

> 若部署到 Cloudflare Pages 且不使用自定义域名，`https://<project>.pages.dev` 也能正常访问；`base` 保持 `/` 即可。

## 统计（可选）

主题预留统计位置。需要时可在 `config.mts` 的 `head` 中加入 Cloudflare Web Analytics 或 Umami 的脚本标签，本模板默认不引入。

## 静态资源

不要引用未创建的本地图片路径。头像、封面图等请放入 `docs/public/`，然后在 frontmatter 中使用 `/xxx.png` 形式的绝对路径。
